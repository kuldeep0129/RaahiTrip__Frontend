import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Mail,
  KeyRound,
  ArrowRight,
  Plane,
  Car,
  Bike,
  Lock,
} from "lucide-react";
import {
  useStartEmailRegistrationMutation,
  useVerifyOtpMutation,
  useCompleteRegistrationMutation,
} from "../features/auth/authApi";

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

  const navigate = useNavigate();

  const [startEmail, { isLoading: isSendingOtp }] =
    useStartEmailRegistrationMutation();
  const [verifyOtp, { isLoading: isVerifying }] = useVerifyOtpMutation();
  const [completeRegistration, { isLoading: isCompleting }] =
    useCompleteRegistrationMutation();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg("");
  };

  // 🔥 STEP 1: SEND OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      return setErrorMsg("Please enter a valid email address.");
    }

    try {
      await startEmail({ email: formData.email }).unwrap();
      setStep(2);
      setSuccessMsg("OTP sent to your email! Please check your inbox.");
    } catch (err) {
      setErrorMsg(
        err?.data?.detail || err?.data?.title || "Failed to send OTP.",
      );
    }
  };

  // 🔥 STEP 2: VERIFY OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (otp.length < 4) return setErrorMsg("Please enter a valid OTP.");

    try {
      const res = await verifyOtp({ email: formData.email, otp }).unwrap();

      if (res.registrationToken) {
        setRegToken(res.registrationToken);
        localStorage.setItem("regToken", res.registrationToken);
      }

      setStep(3);
      setSuccessMsg("Email verified! Please set your password.");
    } catch (err) {
      setErrorMsg(
        err?.data?.detail || err?.data?.title || "Invalid OTP. Please check.",
      );
    }
  };

  // 🔥 STEP 3: COMPLETE REGISTRATION
  const handleComplete = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (formData.password.length < 8)
      return setErrorMsg("Password must be at least 8 characters.");
    if (formData.password !== formData.confirmPassword)
      return setErrorMsg("Passwords do not match.");

    // 🔥 Email se First Name aur Last Name nikalo (Safe & Valid)
    let emailPrefix = formData.email.split("@")[0]; // e.g., "john123.doe"

    // Sirf valid characters rakho (letters, spaces, dots, hyphens).
    // Numbers aur baki special chars hata do.
    emailPrefix = emailPrefix.replace(/[^a-zA-Z.\- ]/g, "");

    // Agar saaf karne ke baad kuch bacha hi nahi (jaise email "12345@x.com" tha)
    if (!emailPrefix || emailPrefix.trim() === "") {
      emailPrefix = "user.account";
    }

    // Dot, underscore, ya hyphen se split karo
    const nameParts = emailPrefix.split(/[._-]/).filter(Boolean);

    let autoFirstName = nameParts[0] || "User";
    let autoLastName =
      nameParts.length > 1 ? nameParts.slice(1).join(" ") : "Account";

    // Capitalize karo
    autoFirstName =
      autoFirstName.charAt(0).toUpperCase() +
      autoFirstName.slice(1).toLowerCase();
    autoLastName =
      autoLastName.charAt(0).toUpperCase() +
      autoLastName.slice(1).toLowerCase();

    // Limit to 50 chars (backend allows 100, par safe rehne ke liye 50 kar do)
    autoFirstName = autoFirstName.substring(0, 50);
    autoLastName = autoLastName.substring(0, 50);

    const payload = {
      registrationToken: regToken || localStorage.getItem("regToken"),
      firstName: autoFirstName,
      lastName: autoLastName,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
      acceptTerms: true,
      phoneNumber: null,
      dateOfBirth: null,
      gender: null,
    };

    try {
      await completeRegistration(payload).unwrap();
      alert("Account created successfully! Please login.");
      navigate("/login");
    } catch (err) {
      console.error("Complete Registration Error:", err);
      setErrorMsg(
        err?.data?.detail ||
          err?.data?.title ||
          "Registration failed. Please check your details.",
      );
    }
  };

  return (
    <div className="flex min-h-screen w-full font-[Poppins] bg-white">
      {/* ================= CINEMATIC ANIMATIONS CSS ================= */}
      <style>{`
        @keyframes flyPlane { 0% { transform: translateX(-80px) translateY(20px) rotate(15deg) scale(0.8); opacity: 0; } 15% { opacity: 1; transform: translateX(20px) translateY(0px) rotate(5deg) scale(1); } 45% { transform: translateX(100px) translateY(-30px) rotate(-10deg) scale(1.1); opacity: 1; } 80% { transform: translateX(250px) translateY(-80px) rotate(-30deg) scale(1); opacity: 1; } 100% { transform: translateX(350px) translateY(-130px) rotate(-45deg) scale(0.8); opacity: 0; } }
        @keyframes flyCar { 0% { transform: translateX(-80px) translateY(20px) rotate(10deg) scale(0.8); opacity: 0; } 15% { opacity: 1; transform: translateX(20px) translateY(0px) rotate(0deg) scale(1); } 45% { transform: translateX(100px) translateY(-30px) rotate(-15deg) scale(1.1); opacity: 1; } 80% { transform: translateX(250px) translateY(-80px) rotate(-25deg) scale(1); opacity: 1; } 100% { transform: translateX(350px) translateY(-130px) rotate(-35deg) scale(0.8); opacity: 0; } }
        @keyframes flyBike { 0% { transform: translateX(-80px) translateY(20px) rotate(15deg) scale(0.8); opacity: 0; } 15% { opacity: 1; transform: translateX(20px) translateY(0px) rotate(5deg) scale(1); } 45% { transform: translateX(100px) translateY(-30px) rotate(-15deg) scale(1.1); opacity: 1; } 80% { transform: translateX(250px) translateY(-80px) rotate(-30deg) scale(1); opacity: 1; } 100% { transform: translateX(350px) translateY(-130px) rotate(-45deg) scale(0.8); opacity: 0; } }
        @keyframes logoZoom { 0%, 10% { transform: scale(1); } 15% { transform: scale(1.12); } 20%, 35% { transform: scale(1); } 40% { transform: scale(1.12); } 45%, 75% { transform: scale(1); } 80% { transform: scale(1.12); } 85%, 100% { transform: scale(1); } }
        @keyframes smokePuff { 0% { transform: scale(0.5) translate(0, 0); opacity: 0; } 15% { opacity: 0.6; } 100% { transform: scale(2.5) translate(40px, -40px); opacity: 0; } }
        .animate-plane { animation: flyPlane 12s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .animate-car { animation: flyCar 12s cubic-bezier(0.4, 0, 0.2, 1) 4s infinite; }
        .animate-bike { animation: flyBike 12s cubic-bezier(0.4, 0, 0.2, 1) 8s infinite; }
        .animate-logo { animation: logoZoom 12s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .animate-smoke-1 { animation: smokePuff 3s ease-out 0.5s infinite; }
        .animate-smoke-2 { animation: smokePuff 3.5s ease-out 4.5s infinite; }
        .animate-smoke-3 { animation: smokePuff 4s ease-out 8.5s infinite; }
      `}</style>

      {/* ================= LEFT SIDE ================= */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden lg:flex">
        <img
          src="/login.gif"
          alt="Travel Background"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative z-10 p-10">
          <Link to="/" className="group relative flex shrink-0 items-center">
            <div className="absolute top-1/2 left-1/2 z-0 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40 blur-xl animate-smoke-1 pointer-events-none"></div>
            <div className="absolute top-1/3 left-1/3 z-0 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-300/40 blur-lg animate-smoke-2 pointer-events-none"></div>
            <div className="absolute bottom-1/3 right-1/3 z-0 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-200/40 blur-xl animate-smoke-3 pointer-events-none"></div>

            <div className="absolute inset-0 z-20 pointer-events-none flex items-center">
              <div className="animate-plane relative text-[#ff922d] drop-shadow-[0_0_8px_rgba(255,146,45,0.8)]">
                <Plane size={32} strokeWidth={2} fill="currentColor" />
              </div>
            </div>
            <div className="absolute inset-0 z-20 pointer-events-none flex items-center">
              <div className="animate-car relative text-blue-500 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]">
                <Car size={32} strokeWidth={2} fill="currentColor" />
              </div>
            </div>
            <div className="absolute inset-0 z-20 pointer-events-none flex items-center">
              <div className="animate-bike relative text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.8)]">
                <Bike size={32} strokeWidth={2.5} />
              </div>
            </div>

            <img
              src="/logo.png"
              alt="RaahiTrip"
              className="animate-logo relative z-10 h-40 w-auto object-contain drop-shadow-2xl"
            />
          </Link>
        </div>
      </div>

      {/* ================= RIGHT SIDE: REGISTER FORM ================= */}
      <div className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2 bg-[#faf9f6]">
        <div className="w-full max-w-md">
          <div className="mb-8 text-right text-xs font-semibold text-gray-500">
            Already have an account?{" "}
            <Link to="/login" className="text-[#ff5f18] hover:underline">
              Login
            </Link>
          </div>

          <div className="mb-8 flex rounded-full bg-gray-200/50 p-1">
            <Link
              to="/login"
              className="flex-1 rounded-full py-2.5 text-center text-sm font-bold text-gray-500 hover:text-[#073b82] transition"
            >
              Login
            </Link>
            <button className="flex-1 rounded-full bg-[#ff7a3d] py-2.5 text-sm font-bold text-white shadow-md">
              Create Account
            </button>
          </div>

          <div className="mb-6">
            <h1 className="text-3xl font-extrabold text-[#073b82]">
              {step === 1 && "Create an Account"}
              {step === 2 && "Verify Email"}
              {step === 3 && "Set Password"}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              {step === 1 && "Join us to explore amazing destinations."}
              {step === 2 && "Enter the OTP sent to your email."}
              {step === 3 && "Almost there! Set your password to finish."}
            </p>
          </div>

          {errorMsg && (
            <div className="mb-4 rounded-lg bg-red-100 border border-red-400 text-red-700 px-4 py-3 text-sm">
              {errorMsg}
            </div>
          )}
          {successMsg && (
            <div className="mb-4 rounded-lg bg-green-100 border border-green-400 text-green-700 px-4 py-3 text-sm">
              {successMsg}
            </div>
          )}

          {/* ============ STEP 1: EMAIL ============ */}
          {step === 1 && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-bold text-[#073b82]">
                  Email Address
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <Mail size={18} className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. travel@raahitrip.com"
                    required
                    className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-11 pr-4 text-sm text-[#073b82] outline-none transition-all focus:border-[#ff5f18] focus:ring-1 focus:ring-[#ff5f18]"
                  />
                </div>
              </div>

              <div className="flex items-start pt-1">
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-1 h-4 w-4 rounded border-gray-300 text-[#ff5f18] focus:ring-[#ff5f18]"
                  required
                />
                <label className="ml-2 block text-xs font-medium text-gray-600">
                  I agree to the{" "}
                  <a href="#" className="text-[#ff5f18] hover:underline">
                    Terms
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-[#ff5f18] hover:underline">
                    Privacy Policy
                  </a>
                  .
                </label>
              </div>

              <button
                type="submit"
                disabled={isSendingOtp}
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#ff8a00] to-[#ff5e00] px-4 py-3.5 text-sm font-bold text-white shadow-[0_5px_15px_-5px_rgba(255,95,24,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-5px_rgba(255,95,24,0.7)] active:scale-95 disabled:opacity-70"
              >
                {isSendingOtp ? "Sending OTP..." : "Send OTP"}
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>
          )}

          {/* ============ STEP 2: OTP ============ */}
          {step === 2 && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-bold text-[#073b82]">
                  Email Address
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <Mail size={18} className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    value={formData.email}
                    disabled
                    className="w-full rounded-lg border border-gray-300 bg-gray-100 py-3 pl-11 pr-4 text-sm text-[#073b82] outline-none opacity-70"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-bold text-[#073b82]">
                  Enter OTP
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <KeyRound size={18} className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) =>
                      setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    placeholder="••••••"
                    maxLength="6"
                    required
                    autoFocus
                    className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-11 pr-4 text-sm text-[#073b82] outline-none transition-all focus:border-[#ff5f18] focus:ring-1 focus:ring-[#ff5f18]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isVerifying}
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#ff8a00] to-[#ff5e00] px-4 py-3.5 text-sm font-bold text-white shadow-[0_5px_15px_-5px_rgba(255,95,24,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-5px_rgba(255,95,24,0.7)] active:scale-95 disabled:opacity-70"
              >
                {isVerifying ? "Verifying..." : "Verify OTP"}
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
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
                className="w-full text-center text-xs font-semibold text-gray-500 hover:text-[#ff5f18] hover:underline"
              >
                ← Change Email / Resend OTP
              </button>
            </form>
          )}

          {/* ============ STEP 3: PASSWORD ONLY ============ */}
          {step === 3 && (
            <form onSubmit={handleComplete} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-bold text-[#073b82]">
                  Password
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <Lock size={18} className="text-gray-400" />
                  </div>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    minLength={8}
                    className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-11 pr-4 text-sm text-[#073b82] outline-none transition-all focus:border-[#ff5f18] focus:ring-1 focus:ring-[#ff5f18]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-bold text-[#073b82]">
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                    <Lock size={18} className="text-gray-400" />
                  </div>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    minLength={8}
                    className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-11 pr-4 text-sm text-[#073b82] outline-none transition-all focus:border-[#ff5f18] focus:ring-1 focus:ring-[#ff5f18]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isCompleting}
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#ff8a00] to-[#ff5e00] px-4 py-3.5 text-sm font-bold text-white shadow-[0_5px_15px_-5px_rgba(255,95,24,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-5px_rgba(255,95,24,0.7)] active:scale-95 disabled:opacity-70 mt-2"
              >
                {isCompleting ? "Creating Account..." : "Complete Registration"}
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>
          )}

          {/* Divider & Social Logins (Only on Step 1) */}
          {step === 1 && (
            <>
              <div className="my-5 flex items-center">
                <div className="h-px flex-1 bg-gray-200"></div>
                <span className="px-4 text-xs font-semibold text-gray-400">
                  or continue with
                </span>
                <div className="h-px flex-1 bg-gray-200"></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white py-3 text-sm font-bold text-[#073b82] transition hover:bg-gray-50 hover:shadow-sm">
                  <svg className="h-5 w-5" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      fill="#EA4335"
                    />
                  </svg>
                  Google
                </button>
                <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white py-3 text-sm font-bold text-[#073b82] transition hover:bg-gray-50 hover:shadow-sm">
                  <svg
                    className="h-5 w-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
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
        </div>
      </div>
    </div>
  );
};

export default Register;
