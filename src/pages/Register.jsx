
import { GoogleLogin } from "@react-oauth/google";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import {
  ArrowRight,
  CheckCircle2,
  Compass,
  KeyRound,
  LockKeyhole,
  Mail,
  Sparkles,
  UserRound,
} from "lucide-react";

import {
  AccountType,
  useCompleteRegistrationMutation,
  useStartEmailRegistrationMutation,
  useStartExternalRegistrationMutation,
  useVerifyOtpMutation,
} from "../features/auth/authApi";

import { setCredentials } from "../features/auth/authSlice";
import "./style/auth-animations.css";

const Register = () => {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [otp, setOtp] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [regToken, setRegToken] = useState("");

  const [socialRegistration, setSocialRegistration] = useState(false);

  const [socialForm, setSocialForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    acceptTerms: false,
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [startEmail, { isLoading: isSendingOtp }] =
    useStartEmailRegistrationMutation();

  const [verifyOtp, { isLoading: isVerifying }] =
    useVerifyOtpMutation();

  const [completeRegistration, { isLoading: isCompleting }] =
    useCompleteRegistrationMutation();

  const [
    startExternalRegistration,
    { isLoading: isGoogleRegistering },
  ] = useStartExternalRegistrationMutation();

  // COMMON ERROR HANDLER

  const getErrorMessage = (error, fallback) => {
    return (
      error?.data?.detail ||
      error?.data?.message ||
      error?.data?.title ||
      error?.message ||
      fallback
    );
  };

  // COMMON SUCCESSFUL REGISTRATION HANDLER
  // Both Email and Google registration use this function.

  const handleSuccessfulRegistration = (response) => {
    const result = response?.data ?? response;

    const accessToken = result?.accessToken || result?.token;

    const registeredUser = result?.user || result?.userDetails;

    if (!accessToken || !registeredUser) {
      console.error("Registration response:", result);

      throw new Error(
        "Account created, but authentication token or user details were not received."
      );
    }

    // Save user and token using existing Redux auth pattern.
    dispatch(
      setCredentials({
        user: registeredUser,
        token: accessToken,
      })
    );

    localStorage.removeItem("regToken");

    setSuccessMsg("Your Customer account has been created successfully!");

    // This registration process is exclusively for Customers.
    navigate("/customer/dashboard", {
      replace: true,
    });
  };

  // COMMON INPUT HANDLERS

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrorMsg("");
  };

  const handleSocialChange = (e) => {
    const { name, value, checked, type } = e.target;

    setSocialForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrorMsg("");
  };

  // GOOGLE REGISTRATION - STEP 1

  const handleGoogleRegister = async (credentialResponse) => {
    setErrorMsg("");
    setSuccessMsg("");

    try {
      if (!credentialResponse?.credential) {
        throw new Error("Google authentication token not received.");
      }

      const result = await startExternalRegistration({
        provider: 1,
        token: credentialResponse.credential,

        // Registration through this page is Customer only.
        accountType: AccountType.Customer,
      }).unwrap();

      if (!result?.registrationToken) {
        throw new Error(
          "Registration token was not received from server."
        );
      }

      setRegToken(result.registrationToken);

      setSocialForm({
        firstName: result.firstName || "",
        lastName: result.lastName || "",
        email: result.email || "",
        acceptTerms: false,
      });

      setSocialRegistration(true);

      setSuccessMsg(
        "Google verified successfully! Please complete your Customer profile."
      );
    } catch (error) {
      console.error("Google Registration Error:", error);

      if (error?.status === 409) {
        setErrorMsg(
          "This Google account is already registered. Please login instead."
        );
      } else {
        setErrorMsg(
          getErrorMessage(error, "Google registration failed.")
        );
      }
    }
  };

  // GOOGLE REGISTRATION - STEP 2

  const handleCompleteGoogleRegistration = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setSuccessMsg("");

    if (!socialForm.firstName.trim()) {
      return setErrorMsg("Please enter your first name.");
    }

    // Last name is optional.

    if (!socialForm.acceptTerms) {
      return setErrorMsg(
        "Please accept the Terms and Privacy Policy."
      );
    }

    try {
      const payload = {
        registrationToken: regToken,
        firstName: socialForm.firstName.trim(),
        lastName: socialForm.lastName.trim(),

        // Customer only.
        accountType: AccountType.Customer,

        acceptTerms: true,
      };

      const result = await completeRegistration(payload).unwrap();

      handleSuccessfulRegistration(result);
    } catch (error) {
      console.error("Google Complete Registration Error:", error);

      setErrorMsg(
        getErrorMessage(
          error,
          "Google registration could not be completed."
        )
      );
    }
  };

  // EMAIL REGISTRATION - STEP 1

  const handleSendOtp = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setSuccessMsg("");

    const normalizedEmail = formData.email.trim().toLowerCase();

    if (!normalizedEmail || !/^\S+@\S+\.\S+$/.test(normalizedEmail)) {
      return setErrorMsg("Please enter a valid email address.");
    }

    try {
      await startEmail({
        email: normalizedEmail,

        // Customer only.
        accountType: AccountType.Customer,
      }).unwrap();

      setFormData((prev) => ({
        ...prev,
        email: normalizedEmail,
      }));

      setStep(2);

      setSuccessMsg(
        "OTP sent to your email! Please check your inbox."
      );
    } catch (error) {
      setErrorMsg(
        getErrorMessage(error, "Failed to send OTP.")
      );
    }
  };

  // EMAIL REGISTRATION - STEP 2

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setSuccessMsg("");

    if (otp.length < 4) {
      return setErrorMsg("Please enter a valid OTP.");
    }

    try {
      const result = await verifyOtp({
        email: formData.email.trim().toLowerCase(),
        otp,
      }).unwrap();

      if (!result?.registrationToken) {
        throw new Error(
          "Registration token was not received after OTP verification."
        );
      }

      setRegToken(result.registrationToken);

      localStorage.setItem(
        "regToken",
        result.registrationToken
      );

      setStep(3);

      setSuccessMsg(
        "Email verified! Please set your password."
      );
    } catch (error) {
      setErrorMsg(
        getErrorMessage(error, "Invalid OTP. Please check.")
      );
    }
  };

  // EMAIL REGISTRATION - STEP 3

  const handleComplete = async (e) => {
    e.preventDefault();

    setErrorMsg("");
    setSuccessMsg("");

    if (formData.password.length < 8) {
      return setErrorMsg(
        "Password must be at least 8 characters."
      );
    }

    if (formData.password !== formData.confirmPassword) {
      return setErrorMsg("Passwords do not match.");
    }

    // Generate a default first and last name from email.
    // Last name is optional.

    let emailPrefix = formData.email.split("@")[0];

    emailPrefix = emailPrefix.replace(/[^a-zA-Z.\- ]/g, "");

    if (!emailPrefix || emailPrefix.trim() === "") {
      emailPrefix = "user.account";
    }

    const nameParts = emailPrefix
      .split(/[._-]/)
      .filter(Boolean);

    let autoFirstName = nameParts[0] || "User";

    let autoLastName =
      nameParts.length > 1
        ? nameParts.slice(1).join(" ")
        : "";

    autoFirstName =
      autoFirstName.charAt(0).toUpperCase() +
      autoFirstName.slice(1).toLowerCase();

    autoLastName = autoLastName
      ? autoLastName.charAt(0).toUpperCase() +
        autoLastName.slice(1).toLowerCase()
      : "";

    autoFirstName = autoFirstName.substring(0, 50);
    autoLastName = autoLastName.substring(0, 50);

    const payload = {
      registrationToken:
        regToken || localStorage.getItem("regToken"),

      firstName: autoFirstName,
      lastName: autoLastName,

      password: formData.password,
      confirmPassword: formData.confirmPassword,

      // Customer only.
      accountType: AccountType.Customer,

      acceptTerms: true,
      phoneNumber: null,
      dateOfBirth: null,
      gender: null,
    };

    try {
      const result = await completeRegistration(payload).unwrap();

      // Automatically authenticate Customer after registration.
      handleSuccessfulRegistration(result);
    } catch (error) {
      console.error("Complete Registration Error:", error);

      setErrorMsg(
        getErrorMessage(
          error,
          "Registration failed. Please check your details."
        )
      );
    }
  };

  return (
    <main className="raahi-register-page raahi-auth-page relative flex h-[100dvh] min-h-[100dvh] items-center justify-center overflow-hidden px-3 py-3 font-[Poppins] sm:px-5 sm:py-4 lg:px-8 lg:py-5">
      <div className="raahi-register-card raahi-auth-shell relative z-10 w-full max-w-[560px] overflow-y-auto rounded-[28px] border border-white/70 bg-white/95 shadow-[0_28px_90px_-35px_rgba(10,30,25,0.55)] backdrop-blur-xl sm:rounded-[30px]">

        <section className="raahi-auth-form flex items-center justify-center px-5 py-6 sm:px-9 sm:py-7 lg:px-10 lg:py-7">
          <div className="w-full max-w-[490px]">

            {/* HEADER */}

            <header className="mb-8 flex items-center justify-between gap-4">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#143d35] text-[#f4b46d] shadow-lg shadow-emerald-950/10">
                  <Compass size={23} strokeWidth={1.8} />
                </span>

                <span className="text-[19px] font-extrabold tracking-[-0.06em] text-[#173d35]">
                  raahi<span className="text-[#d77c43]">trip</span>
                </span>
              </Link>

              <p className="text-xs text-[#87948c] sm:text-sm">
                Already a member?{" "}
                <Link
                  to="/login"
                  className="font-bold text-[#bd7042] hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </header>

            {/* TITLE */}

            <div className="mb-6">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#f5f1e9] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#b66b3c]">
                <Sparkles size={13} />
                Your next chapter starts here
              </div>

              <h1 className="text-[32px] font-semibold leading-[1.12] tracking-[-0.055em] text-[#183b34] sm:text-[39px]">
                {socialRegistration
                  ? "A few more details"
                  : step === 1
                  ? "Create your account"
                  : step === 2
                  ? "Check your inbox"
                  : "Make it yours"}
                <span className="text-[#d77c43]">.</span>
              </h1>

              <p className="mt-3 max-w-sm text-sm leading-6 text-[#7b8982]">
                {socialRegistration
                  ? "Your Google account is verified. Complete your Customer profile to get going."
                  : step === 1
                  ? "Join RaahiTrip and make every stay part of a great story."
                  : step === 2
                  ? "Enter the secure code we sent to your email address."
                  : "Set a password to keep your account safe."}
              </p>
            </div>

            {/* PROGRESS INDICATOR */}

            {!socialRegistration && (
              <div className="mb-6 flex items-center gap-3">
                {[
                  { n: 1, label: "Email" },
                  { n: 2, label: "Verify" },
                  { n: 3, label: "Password" },
                ].map((item) => (
                  <div
                    key={item.n}
                    className="flex flex-1 items-center gap-2"
                  >
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                        step >= item.n
                          ? "bg-[#173d35] text-white"
                          : "bg-[#edf1ec] text-[#9aa69e]"
                      }`}
                    >
                      {step > item.n ? (
                        <CheckCircle2 size={15} />
                      ) : (
                        item.n
                      )}
                    </div>

                    <span
                      className={`hidden text-[10px] font-bold uppercase tracking-[0.1em] sm:block ${
                        step >= item.n
                          ? "text-[#365b50]"
                          : "text-[#a3ada6]"
                      }`}
                    >
                      {item.label}
                    </span>

                    <span
                      className={`h-px flex-1 ${
                        item.n < 3
                          ? step > item.n
                            ? "bg-[#7a9c89]"
                            : "bg-[#e8ede8]"
                          : "hidden"
                      }`}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* ERROR MESSAGE */}

            {errorMsg && (
              <div
                role="alert"
                className="mb-4 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm leading-5 text-red-600"
              >
                {errorMsg}
              </div>
            )}

            {/* SUCCESS MESSAGE */}

            {successMsg && (
              <div
                role="status"
                className="mb-4 rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm leading-5 text-emerald-700"
              >
                {successMsg}
              </div>
            )}

            {/* GOOGLE REGISTRATION FORM */}

            {socialRegistration && (
              <form
                onSubmit={handleCompleteGoogleRegistration}
                className="space-y-4"
              >
                <div>
                  <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[#49645b]">
                    Google account
                  </label>

                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91a098]"
                    />

                    <input
                      type="email"
                      value={socialForm.email}
                      disabled
                      className="h-[52px] w-full rounded-2xl border border-[#e5eae5] bg-[#f1f4f0] pl-11 pr-4 text-sm text-[#7f8d84]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[#49645b]">
                      First name
                    </label>

                    <div className="relative">
                      <UserRound
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91a098]"
                      />

                      <input
                        type="text"
                        name="firstName"
                        value={socialForm.firstName}
                        onChange={handleSocialChange}
                        placeholder="First name"
                        required
                        maxLength={100}
                        className="h-[52px] w-full rounded-2xl border border-[#e5eae5] bg-[#f9faf7] pl-11 pr-3 text-sm outline-none transition focus:border-[#d99a6b] focus:bg-white focus:ring-4 focus:ring-[#d77c43]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[#49645b]">
                      Last name (optional)
                    </label>

                    <div className="relative">
                      <UserRound
                        size={17}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91a098]"
                      />

                      <input
                        type="text"
                        name="lastName"
                        value={socialForm.lastName}
                        onChange={handleSocialChange}
                        placeholder="Last name (optional)"
                        maxLength={100}
                        className="h-[52px] w-full rounded-2xl border border-[#e5eae5] bg-[#f9faf7] pl-11 pr-3 text-sm outline-none transition focus:border-[#d99a6b] focus:bg-white focus:ring-4 focus:ring-[#d77c43]/10"
                      />
                    </div>
                  </div>
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-5 text-[#77867d]">
                  <input
                    type="checkbox"
                    name="acceptTerms"
                    checked={socialForm.acceptTerms}
                    onChange={handleSocialChange}
                    className="mt-1 h-4 w-4 shrink-0 rounded accent-[#173d35]"
                  />

                  <span>
                    I agree to the{" "}
                    <a
                      href="#"
                      className="font-semibold text-[#bd7042] hover:underline"
                    >
                      Terms
                    </a>{" "}
                    and{" "}
                    <a
                      href="#"
                      className="font-semibold text-[#bd7042] hover:underline"
                    >
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={isCompleting}
                  className="group flex h-[54px] w-full items-center justify-center gap-3 rounded-2xl bg-[#173d35] px-5 text-sm font-bold text-white shadow-[0_12px_25px_-12px_rgba(23,61,53,0.7)] transition hover:-translate-y-0.5 hover:bg-[#204f44] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isCompleting
                    ? "Creating account..."
                    : "Complete registration"}

                  <ArrowRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSocialRegistration(false);
                    setRegToken("");
                    setErrorMsg("");
                    setSuccessMsg("");
                  }}
                  className="w-full py-2 text-xs font-semibold text-[#87948c] transition hover:text-[#bd7042]"
                >
                  ← Back to sign up options
                </button>
              </form>
            )}

            {!socialRegistration && (
              <>
                {/* STEP 1: EMAIL */}

                {step === 1 && (
                  <form
                    onSubmit={handleSendOtp}
                    className="space-y-5"
                  >
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[#49645b]">
                        Email address
                      </label>

                      <div className="group relative">
                        <Mail
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91a098] transition group-focus-within:text-[#d77c43]"
                        />

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@example.com"
                          required
                          className="h-[54px] w-full rounded-2xl border border-[#e5eae5] bg-[#f9faf7] pl-12 pr-4 text-sm text-[#183b34] outline-none transition placeholder:text-[#aab4ae] focus:border-[#d99a6b] focus:bg-white focus:ring-4 focus:ring-[#d77c43]/10"
                        />
                      </div>

                      <p className="mt-2 text-[11px] text-[#9aa59e]">
                        We’ll send a one-time verification code to this
                        address.
                      </p>
                    </div>

                    <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-5 text-[#77867d]">
                      <input
                        type="checkbox"
                        defaultChecked
                        required
                        className="mt-1 h-4 w-4 shrink-0 rounded accent-[#173d35]"
                      />

                      <span>
                        I agree to the{" "}
                        <a
                          href="#"
                          className="font-semibold text-[#bd7042] hover:underline"
                        >
                          Terms
                        </a>{" "}
                        and{" "}
                        <a
                          href="#"
                          className="font-semibold text-[#bd7042] hover:underline"
                        >
                          Privacy Policy
                        </a>
                        .
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={isSendingOtp}
                      className="group flex h-[54px] w-full items-center justify-center gap-3 rounded-2xl bg-[#173d35] px-5 text-sm font-bold text-white shadow-[0_12px_25px_-12px_rgba(23,61,53,0.7)] transition hover:-translate-y-0.5 hover:bg-[#204f44] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSendingOtp
                        ? "Sending verification code..."
                        : "Continue with email"}

                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>
                  </form>
                )}

                {/* STEP 2: VERIFY OTP */}

                {step === 2 && (
                  <form
                    onSubmit={handleVerifyOtp}
                    className="space-y-5"
                  >
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[#49645b]">
                        Sent to
                      </label>

                      <div className="relative">
                        <Mail
                          size={17}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91a098]"
                        />

                        <input
                          type="email"
                          value={formData.email}
                          disabled
                          className="h-[52px] w-full rounded-2xl border border-[#e5eae5] bg-[#f1f4f0] pl-11 pr-4 text-sm text-[#7f8d84]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[#49645b]">
                        Verification code
                      </label>

                      <div className="relative">
                        <KeyRound
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91a098]"
                        />

                        <input
                          type="text"
                          inputMode="numeric"
                          value={otp}
                          onChange={(e) =>
                            setOtp(
                              e.target.value.replace(/\D/g, "").slice(0, 6)
                            )
                          }
                          placeholder="Enter 6-digit code"
                          maxLength={6}
                          required
                          autoFocus
                          className="h-[54px] w-full rounded-2xl border border-[#e5eae5] bg-[#f9faf7] pl-12 pr-4 text-sm tracking-[0.2em] text-[#183b34] outline-none transition placeholder:tracking-normal placeholder:text-[#aab4ae] focus:border-[#d99a6b] focus:bg-white focus:ring-4 focus:ring-[#d77c43]/10"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isVerifying}
                      className="group flex h-[54px] w-full items-center justify-center gap-3 rounded-2xl bg-[#173d35] px-5 text-sm font-bold text-white shadow-[0_12px_25px_-12px_rgba(23,61,53,0.7)] transition hover:-translate-y-0.5 hover:bg-[#204f44] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isVerifying ? "Verifying..." : "Verify email"}

                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setStep(1);
                        setOtp("");
                        setSuccessMsg("");
                        setErrorMsg("");
                      }}
                      className="w-full py-2 text-xs font-semibold text-[#87948c] transition hover:text-[#bd7042]"
                    >
                      ← Change email / resend code
                    </button>
                  </form>
                )}

                {/* STEP 3: PASSWORD */}

                {step === 3 && (
                  <form
                    onSubmit={handleComplete}
                    className="space-y-5"
                  >
                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[#49645b]">
                        Create password
                      </label>

                      <div className="group relative">
                        <LockKeyhole
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91a098] transition group-focus-within:text-[#d77c43]"
                        />

                        <input
                          type="password"
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          placeholder="At least 8 characters"
                          required
                          minLength={8}
                          className="h-[54px] w-full rounded-2xl border border-[#e5eae5] bg-[#f9faf7] pl-12 pr-4 text-sm text-[#183b34] outline-none transition placeholder:text-[#aab4ae] focus:border-[#d99a6b] focus:bg-white focus:ring-4 focus:ring-[#d77c43]/10"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-bold uppercase tracking-[0.12em] text-[#49645b]">
                        Confirm password
                      </label>

                      <div className="group relative">
                        <LockKeyhole
                          size={18}
                          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91a098] transition group-focus-within:text-[#d77c43]"
                        />

                        <input
                          type="password"
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          placeholder="Re-enter your password"
                          required
                          minLength={8}
                          className="h-[54px] w-full rounded-2xl border border-[#e5eae5] bg-[#f9faf7] pl-12 pr-4 text-sm text-[#183b34] outline-none transition placeholder:text-[#aab4ae] focus:border-[#d99a6b] focus:bg-white focus:ring-4 focus:ring-[#d77c43]/10"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isCompleting}
                      className="group flex h-[54px] w-full items-center justify-center gap-3 rounded-2xl bg-[#173d35] px-5 text-sm font-bold text-white shadow-[0_12px_25px_-12px_rgba(23,61,53,0.7)] transition hover:-translate-y-0.5 hover:bg-[#204f44] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isCompleting
                        ? "Creating account..."
                        : "Complete registration"}

                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>
                  </form>
                )}

                {/* SOCIAL REGISTRATION */}

                {step === 1 && (
                  <>
                    <div className="my-6 flex items-center gap-3">
                      <span className="h-px flex-1 bg-[#edf0ec]" />

                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#a1aaa4]">
                        Or sign up with
                      </span>

                      <span className="h-px flex-1 bg-[#edf0ec]" />
                    </div>

                    <div className="flex flex-col gap-3">
                      <div className="flex min-h-[48px] items-center justify-center overflow-hidden rounded-2xl border border-[#e5eae5] bg-white px-2 transition hover:border-[#cbd6ce] [&>div]:w-full [&_iframe]:max-w-full">
                        <GoogleLogin
                          onSuccess={handleGoogleRegister}
                          onError={() =>
                            setErrorMsg(
                              "Google authentication failed. Please try again."
                            )
                          }
                          theme="outline"
                          size="large"
                          text="signup_with"
                          shape="rectangular"
                          width="100%"
                          useOneTap={false}
                          logo_alignment="left"
                        />
                      </div>

                      {isGoogleRegistering && (
                        <p className="text-center text-xs text-[#87968d]">
                          Verifying your Google account...
                        </p>
                      )}

                      <button
                        type="button"
                        disabled
                        title="Facebook registration is not enabled yet."
                        className="flex min-h-[48px] cursor-not-allowed items-center justify-center gap-2 rounded-2xl border border-[#e5eae5] bg-white px-4 text-sm font-semibold text-[#9aa69e] opacity-70"
                      >
                        <svg
                          className="h-5 w-5"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                            fill="#1877F2"
                          />
                        </svg>
                        Facebook
                      </button>
                    </div>
                  </>
                )}
              </>
            )}

            {/* FOOTER */}

            <p className="mt-8 text-center text-xs text-[#89968f]">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-[#bd7042] hover:underline"
              >
                Sign in
              </Link>
            </p>

            <p className="mt-5 text-center text-[10px] leading-5 text-[#aab3ad]">
              Your information stays protected with RaahiTrip.
            </p>

          </div>
        </section>
      </div>
    </main>
  );
};

export default Register;
