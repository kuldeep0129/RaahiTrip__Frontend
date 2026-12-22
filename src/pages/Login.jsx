
import { GoogleLogin } from "@react-oauth/google";

import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  EyeOff,
  Globe2,
  Headphones,
  LoaderCircle,
  LockKeyhole,
  Mail,
  Plane,
  ShieldCheck,
  Sparkles,
  Wallet
} from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  useLoginExternalMutation,
  useLoginMutation,
  useStartExternalRegistrationMutation,
  AccountType
} from "../features/auth/authApi";

import { setCredentials } from "../features/auth/authSlice";

/* =========================================
   ERROR HANDLING
========================================= */

const getErrorMessage = (error) => {
  if (!error) {
    return "Something went wrong. Please try again.";
  }

  const data = error?.data;

  if (typeof data?.detail === "string") return data.detail;
  if (typeof data?.message === "string") return data.message;
  if (typeof data?.title === "string") return data.title;

  if (data?.errors) {
    const firstError = Object.values(data.errors).flat()?.[0];

    if (firstError) return firstError;
  }

  if (error?.status === 401) {
    return "Invalid email or password.";
  }

  if (error?.status === 403) {
    return "Your account does not have permission to login.";
  }

  if (error?.status === 423) {
    return "Your account is temporarily locked. Please try again later.";
  }

  if (error?.status === "FETCH_ERROR") {
    return "Unable to connect to server. Please check your internet connection.";
  }

  return data?.message || "Login failed. Please try again.";
};

/* =========================================
   GOOGLE REGISTRATION ERROR CHECK
========================================= */

const isRegistrationRequired = (error) => {
  const data = error?.data;

  return (
    data?.code === "REGISTRATION_REQUIRED" ||
    data?.requiresRegistration === true
  );
};

/* =========================================
   USER ROLE HELPERS
========================================= */

const getUserRoles = (user) => {
  if (Array.isArray(user?.roles)) {
    return user.roles;
  }

  if (user?.role) {
    return [user.role];
  }

  return [];
};

const getDashboardPath = (user) => {
  const roles = getUserRoles(user).map((role) =>
    String(role).trim().toLowerCase()
  );

  // SuperAdmin dashboard
  if (roles.includes("superadmin") || roles.includes("admin")) {
    return "/admin";
  }

  // PropertyOwner dashboard (backend may call this role Vendor)
  if (
    roles.includes("propertyowner") ||
    roles.includes("property_owner") ||
    roles.includes("vendor")
  ) {
    return "/vendor/dashboard";
  }

  // Customer dashboard; AccountType.Customer = 1
  if (
    roles.includes("customer") ||
    Number(user?.accountType) === AccountType.Customer
  ) {
    return "/customer/dashboard";
  }

  return "/";
};

/* =========================================
   LOGIN COMPONENT
========================================= */

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Redux auth state: state.auth = { isAuthenticated, user, token }
  const { isAuthenticated, user: currentUser, token: currentToken } =
    useSelector((state) => state.auth);

  /* =========================================
     LOCAL STATES
  ========================================= */

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  /* =========================================
     API MUTATIONS

     IMPORTANT:
     All React Hooks must be inside Login component.
  ========================================= */

  const [login, { isLoading: emailLoading }] =
    useLoginMutation();

  const [loginExternal, { isLoading: googleLoading }] =
    useLoginExternalMutation();

  const [
    startExternalRegistration,
    { isLoading: googleRegistrationLoading }
  ] = useStartExternalRegistrationMutation();

  const isLoading =
    emailLoading ||
    googleLoading ||
    googleRegistrationLoading;

  /* =========================================
     ALREADY AUTHENTICATED USER REDIRECT
  ========================================= */

  useEffect(() => {
    if (isAuthenticated && currentToken) {
      navigate(getDashboardPath(currentUser), { replace: true });
    }
  }, [isAuthenticated, currentToken, currentUser, navigate]);

  /* =========================================
     SUCCESSFUL LOGIN
  ========================================= */

 const handleSuccessfulLogin = async (response) => {
  const result = response?.data ?? response;

  const accessToken =
    result?.accessToken ||
    result?.token;

  const loggedInUser =
    result?.user ||
    result?.userDetails;

  if (!accessToken || !loggedInUser) {
    console.error("Invalid login response:", response);
    setError("Invalid login response received from server.");
    return;
  }

  // Save token
  localStorage.setItem("token", accessToken);

  // Update Redux
  dispatch(
    setCredentials({
      user: loggedInUser,
      token: accessToken
    })
  );

  setError("");
  setSuccess("Login successful! Redirecting...");

  // Redirect to requested page, otherwise role dashboard
  const requestedPath = location.state?.from?.pathname;

  const redirectPath =
    requestedPath &&
    requestedPath !== "/login" &&
    requestedPath !== "/register"
      ? requestedPath
      : getDashboardPath(loggedInUser);

  navigate(redirectPath, { replace: true });
};
  /* =========================================
     EMAIL LOGIN
  ========================================= */

  const handleEmailLogin = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      const result = await login({
        email: normalizedEmail,
        password
      }).unwrap();

      await handleSuccessfulLogin(result);

    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  /* =========================================
     GOOGLE REGISTRATION
  ========================================= */

  const handleGoogleRegistration = async (
    googlePayload,
    loginResult = null
  ) => {
    try {
      const registrationResult =
        await startExternalRegistration(googlePayload).unwrap();

      const registrationToken =
        registrationResult?.registrationToken;

      if (!registrationToken) {
        setError(
          "Unable to start registration. Invalid server response."
        );
        return;
      }

      navigate("/register", {
        replace: true,

        state: {
          step: "complete",
          provider: 1,

          email:
            registrationResult?.email ||
            loginResult?.email ||
            "",

          registrationToken,

          firstName:
            registrationResult?.firstName || "",

          lastName:
            registrationResult?.lastName || "",

          profileImageUrl:
            registrationResult?.profileImageUrl || ""
        }
      });

    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  /* =========================================
     GOOGLE LOGIN
  ========================================= */

  const handleGoogleSuccess = async (response) => {
    setError("");
    setSuccess("");

    if (!response?.credential) {
      setError("Google authentication failed. Please try again.");
      return;
    }

    const googlePayload = {
      provider: 1, // Google provider enum
      token: response.credential,
      accountType: AccountType.Customer // Customer = 1
    };

    try {
      // STEP 1: Check existing Google account
      const result = await loginExternal(googlePayload).unwrap();

      // STEP 2: Registration required
      if (result?.requiresRegistration === true) {
        await handleGoogleRegistration(
          googlePayload,
          result
        );

        return;
      }

      // STEP 3: Existing account login
      await handleSuccessfulLogin(result);

    } catch (err) {

      // Only explicit registration-required response
      if (isRegistrationRequired(err)) {
        await handleGoogleRegistration(googlePayload);
        return;
      }

      setError(getErrorMessage(err));
    }
  };

  /* =========================================
     LOGIN UI
  ========================================= */

  return (
    <main className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-[#F4F6FA] p-2 sm:p-3 lg:p-4">

      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#FD8502]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#061F48]/10 blur-[100px]" />

      {/* MAIN CARD */}

      <section className="relative z-10 mx-auto grid h-[90dvh] w-full max-w-[1250px] grid-cols-1 overflow-hidden rounded-[22px] border border-white bg-white shadow-[0_25px_90px_-25px_rgba(6,31,72,0.20)] sm:rounded-[28px] lg:grid-cols-[1.05fr_0.95fr]">

        {/* LEFT SIDE - LOGIN FORM */}

        <div className="flex h-full min-h-0 flex-col justify-between overflow-hidden bg-white px-5 py-4 sm:px-8 sm:py-5 lg:px-9 lg:py-5 xl:px-12">

          {/* TOP NAVIGATION */}

          <div className="flex shrink-0 items-center justify-between gap-2">

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#7F8DA2] transition hover:text-[#FD8502]"
            >
              <ArrowRight size={15} className="rotate-180" />
              Back to Home
            </Link>

            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#8995A8]">
              <ShieldCheck size={15} className="text-[#FD8502]" />
              Secure Login
            </div>

          </div>

          {/* LOGIN CONTENT */}

          <div className="flex min-h-0 flex-1 flex-col justify-center py-2">

            {/* LOGO */}

            <div className="mb-3 shrink-0">

              <Link to="/" className="inline-flex">

                <img
                  src="/RaahiTrip_Full_logo.png"
                  alt="RaahiTrip"
                  className="w-[190px] object-contain sm:w-[210px]"
                />

              </Link>

            </div>

            {/* HEADING */}

            <div className="mb-4 shrink-0">

              <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF1E2] text-[#FD8502]">
                <LockKeyhole size={19} />
              </div>

              <h1 className="text-2xl font-extrabold tracking-tight text-[#061F48] sm:text-[30px]">
                Welcome Back
                <span className="text-[#FD8502]">.</span>
              </h1>

              <p className="mt-1 text-xs leading-5 text-[#8995A8] sm:text-sm">
                Sign in to continue your journey with RaahiTrip.
              </p>

            </div>

            {/* ERROR MESSAGE */}

            {error && (
              <div
                role="alert"
                className="mb-3 flex items-start gap-2 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs text-red-600"
              >
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* SUCCESS MESSAGE */}

            {success && (
              <div
                role="status"
                className="mb-3 flex items-start gap-2 rounded-lg border border-emerald-100 bg-emerald-50 px-3 py-2 text-xs text-emerald-700"
              >
                <CheckCircle2 size={17} className="mt-0.5 shrink-0" />

                <div>
                  <p className="font-bold">Login Successful!</p>
                  <p className="mt-0.5">{success}</p>
                </div>
              </div>
            )}

            {/* LOGIN FORM */}

            <form
              onSubmit={handleEmailLogin}
              className="shrink-0 space-y-3"
            >

              {/* EMAIL */}

              <div>

                <label
                  htmlFor="signin-email"
                  className="mb-1.5 block text-xs font-bold text-[#243C60] sm:text-sm"
                >
                  Email Address
                </label>

                <div className="group relative">

                  <Mail
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9AA7BA] transition-colors group-focus-within:text-[#FD8502]"
                  />

                  <input
                    id="signin-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your email"
                    autoComplete="email"
                    required
                    disabled={isLoading || !!success}
                    className="h-[45px] w-full rounded-xl border border-[#E1E7EF] bg-[#F8FAFD] pl-11 pr-4 text-sm text-[#061F48] outline-none transition-all placeholder:text-[#A7B1C1] focus:border-[#FD8502] focus:bg-white focus:ring-4 focus:ring-[#FD8502]/10 disabled:opacity-60"
                  />

                </div>

              </div>

              {/* PASSWORD */}

              <div>

                <div className="mb-1.5 flex items-center justify-between gap-2">

                  <label
                    htmlFor="signin-password"
                    className="text-xs font-bold text-[#243C60] sm:text-sm"
                  >
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-[11px] font-bold text-[#FD8502] transition-colors hover:text-[#061F48] hover:underline sm:text-xs"
                  >
                    Forgot Password?
                  </Link>

                </div>

                <div className="group relative">

                  <LockKeyhole
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9AA7BA] transition-colors group-focus-within:text-[#FD8502]"
                  />

                  <input
                    id="signin-password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    disabled={isLoading || !!success}
                    className="h-[45px] w-full rounded-xl border border-[#E1E7EF] bg-[#F8FAFD] pl-11 pr-11 text-sm text-[#061F48] outline-none transition-all placeholder:text-[#A7B1C1] focus:border-[#FD8502] focus:bg-white focus:ring-4 focus:ring-[#FD8502]/10 disabled:opacity-60"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={isLoading}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9AA7BA] transition hover:text-[#FD8502]"
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

              </div>

              {/* REMEMBER ME */}

              <div className="flex items-center justify-between gap-2 pt-0.5">

                <label
                  htmlFor="remember"
                  className="flex cursor-pointer items-center gap-2 text-[11px] font-medium text-[#75839A] sm:text-xs"
                >

                  <input
                    type="checkbox"
                    id="remember"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-3.5 w-3.5 rounded border-[#D7DFE9] accent-[#FD8502]"
                  />

                  Remember me

                </label>

                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#75839A] sm:text-xs">
                  <ShieldCheck size={14} className="text-[#FD8502]" />
                  Secure Access
                </span>

              </div>

              {/* SIGN IN BUTTON */}

              <button
                type="submit"
                disabled={isLoading || !!success}
                className="group relative flex h-[47px] w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-[#FD8502] px-5 text-sm font-bold text-white shadow-lg shadow-[#FD8502]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E87500] hover:shadow-xl active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
              >

                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                <span className="relative flex items-center gap-2">

                  {emailLoading ? (
                    <>
                      <LoaderCircle size={18} className="animate-spin" />
                      Verifying Details...
                    </>
                  ) : success ? (
                    <>
                      <CheckCircle2 size={18} />
                      Login Successful
                    </>
                  ) : (
                    <>
                      Sign In
                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </>
                  )}

                </span>

              </button>

            </form>

            {/* DIVIDER */}

            <div className="my-3 flex shrink-0 items-center gap-3">

              <span className="h-px flex-1 bg-[#E9EDF3]" />

              <span className="whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.16em] text-[#A0AABC]">
                Or continue with
              </span>

              <span className="h-px flex-1 bg-[#E9EDF3]" />

            </div>

            {/* GOOGLE LOGIN */}

       
{/* GOOGLE LOGIN - PREMIUM ANIMATED BUTTON */}

<div className="relative mt-1 w-full">

  {/* Animated gradient border */}
  <div className="absolute -inset-[1.5px] rounded-2xl bg-[length:300%_300%] bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC05] to-[#34A853] opacity-80 blur-[1px] transition duration-500 group-hover:opacity-100 animate-[googleBorder_5s_ease_infinite]" />

  <div
    className={`group relative flex min-h-[56px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/80 bg-white px-4 shadow-[0_8px_25px_rgba(6,31,72,0.07)] transition-all duration-300 ${
      isLoading
        ? "pointer-events-none cursor-not-allowed opacity-60"
        : "cursor-pointer hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(66,133,244,0.16)] active:translate-y-0"
    }`}
  >

    {googleLoading || googleRegistrationLoading ? (
      <div className="flex items-center gap-3">
        <LoaderCircle
          size={21}
          className="animate-spin text-[#4285F4]"
        />
        <span className="text-sm font-bold text-[#061F48]">
          {googleRegistrationLoading
            ? "Preparing your account..."
            : "Connecting to Google..."}
        </span>
      </div>
    ) : (
      <>
        {/* Shine animation */}
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#4285F4]/[0.06] to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

        {/* Google icon */}
        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8FAFF] shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
          <svg
            viewBox="0 0 48 48"
            className="h-[22px] w-[22px]"
            aria-hidden="true"
          >
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
            />
            <path
              fill="#4285F4"
              d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.27 5.48-4.78 7.18l7.73 6C44.4 37.85 46.98 31.65 46.98 24.55Z"
            />
            <path
              fill="#FBBC05"
              d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"
            />
            <path
              fill="#34A853"
              d="M24 48c6.48 0 11.93-2.13 15.89-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.97 6.19C6.51 42.62 14.62 48 24 48Z"
            />
          </svg>
        </span>

        {/* Google login button */}
        <div className="relative flex flex-1 items-center justify-center gap-2">
          <span className="text-sm font-extrabold tracking-wide text-[#243C60] transition-colors group-hover:text-[#061F48] sm:text-[15px]">
            Continue with Google
          </span>

          <ArrowRight
            size={17}
            className="text-[#4285F4] transition-transform duration-300 group-hover:translate-x-1.5"
          />
        </div>

        {/* Hidden Google OAuth button - real authentication */}
        <div className="absolute inset-0 z-20 overflow-hidden opacity-[0.001]">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() =>
              setError("Google authentication failed. Please try again.")
            }
            theme="outline"
            size="large"
            text="continue_with"
            shape="rectangular"
            width="100%"
            useOneTap={false}
            logo_alignment="center"
          />
        </div>
      </>
    )}

  </div>
</div>

<style>
{`@keyframes googleBorder {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}`}
</style>

            {/* REGISTER */}

            <div className="mt-3 shrink-0 border-t border-[#EDF0F5] pt-3 text-center">

              <p className="text-xs text-[#8290A5] sm:text-sm">

                Don't have an account?{" "}

                <Link
                  to="/register"
                  className="font-extrabold text-[#FD8502] transition-colors hover:text-[#061F48] hover:underline"
                >
                  Create Account
                </Link>

              </p>

            </div>

          </div>

          {/* LEFT FOOTER */}

          <div className="shrink-0 pt-1 text-center">

            <p className="text-[9px] font-medium text-[#98A3B4] sm:text-[10px]">
              © {new Date().getFullYear()} RaahiTrip. All rights reserved.
            </p>

          </div>

        </div>

        {/* RIGHT SIDE - RAHAITRIP BENEFITS */}

        <div className="relative hidden h-full min-h-0 flex-col justify-between overflow-hidden bg-[#061F48] px-7 py-6 text-white lg:flex xl:px-10 xl:py-7">

          {/* BACKGROUND DECORATION */}

          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(253,133,2,0.22),transparent_35%),radial-gradient(circle_at_0%_100%,rgba(255,255,255,0.08),transparent_35%)]" />

          <div className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -right-12 top-1/4 h-52 w-52 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute right-10 top-1/4 h-32 w-32 rounded-full border border-white/10" />

          {/* BRAND TOP */}

          <div className="relative z-10 flex shrink-0 items-center justify-between gap-3">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[10px] font-bold tracking-wider text-white/85">
              <Sparkles size={14} className="text-[#FD8502]" />
            </div>

            <Globe2 size={23} className="text-[#FFB45F]" />

          </div>

          {/* MAIN BENEFITS CONTENT */}

          <div className="relative z-10 my-3 flex min-h-0 flex-1 flex-col justify-center">

            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#FFB45F]" />

            <h2 className="max-w-[460px] text-3xl font-extrabold leading-[1.15] tracking-tight xl:text-[42px]">
              Travel More.
              <br />
              Discover
              <span className="ml-2 text-[#FD8502]">
                Better.
              </span>
            </h2>

            <p className="mt-3 max-w-[400px] text-xs leading-6 text-blue-100/75 xl:text-sm">
              Discover amazing destinations, find beautiful stays and
              make every trip memorable with RaahiTrip.
            </p>

            {/* BENEFITS */}

            <div className="mt-5">

              <h3 className="mb-3 text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
                Why choose RaahiTrip?
              </h3>

              <div className="space-y-2.5">

                {/* BENEFIT 1 */}

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] p-3 transition duration-300 hover:border-[#FD8502]/50 hover:bg-white/[0.11]">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FD8502] text-white">
                    <Compass size={18} />
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-white xl:text-sm">
                      Discover Amazing Destinations
                    </h4>
                    <p className="mt-0.5 text-[10px] text-blue-100/65 xl:text-xs">
                      Explore beautiful places and new experiences.
                    </p>
                  </div>

                </div>

                {/* BENEFIT 2 */}

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] p-3 transition duration-300 hover:border-[#FD8502]/50 hover:bg-white/[0.11]">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#FFB45F]">
                    <Wallet size={18} />
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-white xl:text-sm">
                      Easy & Smart Booking
                    </h4>
                    <p className="mt-0.5 text-[10px] text-blue-100/65 xl:text-xs">
                      Find travel options in one convenient place.
                    </p>
                  </div>

                </div>

                {/* BENEFIT 3 */}

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] p-3 transition duration-300 hover:border-[#FD8502]/50 hover:bg-white/[0.11]">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#FFB45F]">
                    <ShieldCheck size={18} />
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-white xl:text-sm">
                      Safe & Secure Experience
                    </h4>
                    <p className="mt-0.5 text-[10px] text-blue-100/65 xl:text-xs">
                      Enjoy a secure and reliable travel experience.
                    </p>
                  </div>

                </div>

                {/* BENEFIT 4 */}

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] p-3 transition duration-300 hover:border-[#FD8502]/50 hover:bg-white/[0.11]">

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[#FFB45F]">
                    <Headphones size={18} />
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-white xl:text-sm">
                      Hassle-Free Travel Planning
                    </h4>
                    <p className="mt-0.5 text-[10px] text-blue-100/65 xl:text-xs">
                      Enjoy a simple and convenient travel experience.
                    </p>
                  </div>

                </div>

              </div>

            </div>

            {/* TRAVEL HIGHLIGHT */}

            <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#FD8502]/25 bg-[#FD8502]/10 p-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FD8502] text-white">
                <Plane size={19} />
              </div>

              <div>
                <p className="text-xs font-bold text-white xl:text-sm">
                  Make memories, not just plans.
                </p>
                <p className="mt-0.5 text-[10px] text-blue-100/65 xl:text-xs">
                  Explore. Experience. Enjoy.
                </p>
              </div>

            </div>

          </div>

          {/* RIGHT FOOTER */}

          <div className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-t border-white/10 pt-3 text-[10px] text-blue-100/50 sm:text-xs" />

        </div>

      </section>

      {/* LOADING OVERLAY */}

      {isLoading && (

        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061F48]/25 px-5 py-6 backdrop-blur-md">

          <div className="w-full max-w-[300px] rounded-[25px] border border-white bg-white p-7 text-center shadow-2xl">

            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#061F48] text-[#FD8502]">
              <LoaderCircle size={30} className="animate-spin" />
            </div>

            <h3 className="text-lg font-extrabold text-[#061F48]">
              {googleRegistrationLoading
                ? "Starting Google Registration"
                : googleLoading
                  ? "Connecting to Google"
                  : "Verifying Login"}
            </h3>

            <p className="mt-2 text-xs leading-6 text-[#8491A5]">
              Please wait while we securely verify your account.
            </p>

            <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-[#E9EDF3]">
              <div className="h-full w-1/3 animate-[loadingProgress_1.5s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-[#061F48] via-[#17477F] to-[#FD8502]" />
            </div>

          </div>

        </div>

      )}

    </main>
  );
};

export default Login;
