
import { GoogleLogin } from "@react-oauth/google";
import {
  ArrowRight,
  Compass,
  KeyRound,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLoginExternalMutation } from "../features/auth/authApi";
import "./style/auth-animations.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [googleError, setGoogleError] = useState("");

  const navigate = useNavigate();

  const [loginExternal, { isLoading: googleLoading }] =
    useLoginExternalMutation();

  const handleGoogleSuccess = async (response) => {
    try {
      const result = await loginExternal({
        provider: 1,
        token: response.credential,
      }).unwrap();

      localStorage.setItem("token", result.accessToken);
      navigate("/");
    } catch (error) {
      console.error(error);
      setGoogleError(
        error?.data?.detail ||
          error?.data?.message ||
          "Google login failed. Please try again."
      );
    }
  };

  const handleSendOtp = (e) => {
    e.preventDefault();

    if (!email) {
      return alert("Please enter a valid email.");
    }

    console.log("Sending OTP to email:", email);
    setShowOtpInput(true);
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (otp.length < 4) {
      return alert("Please enter a valid OTP.");
    }

    console.log("Verifying OTP:", otp);
    alert("Login Successful!");
  };

  return (
    <main className="raahi-auth-page min-h-screen overflow-hidden bg-[#f3f1eb] px-3 py-3 font-[Poppins] sm:px-5 sm:py-5 lg:px-8 lg:py-7">
      <div className="raahi-auth-shell mx-auto grid min-h-[calc(100vh-24px)] max-w-[1440px] overflow-hidden rounded-[28px] bg-white shadow-[0_28px_90px_-35px_rgba(20,39,34,0.28)] sm:min-h-[calc(100vh-40px)] sm:rounded-[34px] lg:grid-cols-[1.04fr_0.96fr]">

        {/* FORM SIDE */}
        <section className="raahi-auth-form order-2 flex items-center justify-center px-5 py-8 sm:px-10 sm:py-10 lg:order-1 lg:px-12 xl:px-20">
          <div className="w-full max-w-[470px]">

            <header className="mb-9 flex items-center justify-between gap-4">
              <Link to="/" className="inline-flex items-center gap-2.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#143d35] text-[#f4b46d] shadow-lg shadow-emerald-950/10">
                  <Compass size={23} strokeWidth={1.8} />
                </span>

                <span className="text-[19px] font-extrabold tracking-[-0.06em] text-[#173d35]">
                  raahi<span className="text-[#d77c43]">trip</span>
                </span>
              </Link>

              <Link
                to="/register"
                className="rounded-full border border-[#e6e9e4] px-4 py-2.5 text-xs font-semibold text-[#31584f] transition hover:border-[#d77c43] hover:text-[#c66c35] sm:text-sm"
              >
                Create account
              </Link>
            </header>

            <div className="mb-8">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#f5f1e9] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#b66b3c]">
                <Sparkles size={13} />
                Your journey, continued
              </div>

              <h1 className="text-[34px] font-semibold leading-[1.12] tracking-[-0.055em] text-[#183b34] sm:text-[42px]">
                Welcome back<span className="text-[#d77c43]">.</span>
              </h1>

              <p className="mt-3 max-w-sm text-sm leading-6 text-[#7b8982]">
                Sign in to pick up where you left off and make your next stay
                memorable.
              </p>
            </div>

            {googleError && (
              <div
                role="alert"
                className="mb-5 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600"
              >
                {googleError}
                {googleError.includes("not registered") && (
                  <Link
                    to="/register"
                    className="ml-1 font-bold underline"
                  >
                    Create an account
                  </Link>
                )}
              </div>
            )}

            <form
              onSubmit={showOtpInput ? handleLogin : handleSendOtp}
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
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    required
                    disabled={showOtpInput}
                    className="h-[54px] w-full rounded-2xl border border-[#e5eae5] bg-[#f9faf7] pl-12 pr-4 text-sm text-[#183b34] outline-none transition placeholder:text-[#aab4ae] focus:border-[#d99a6b] focus:bg-white focus:ring-4 focus:ring-[#d77c43]/10 disabled:opacity-60"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <label className="text-xs font-bold uppercase tracking-[0.12em] text-[#49645b]">
                    One-time password
                  </label>

                  {showOtpInput && (
                    <span className="text-[11px] font-semibold text-[#43856d]">
                      OTP step active
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="group relative min-w-0 flex-1">
                    <KeyRound
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#91a098] transition group-focus-within:text-[#d77c43]"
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
                      disabled={!showOtpInput}
                      className="h-[54px] w-full rounded-2xl border border-[#e5eae5] bg-[#f9faf7] pl-12 pr-4 text-sm tracking-[0.18em] text-[#183b34] outline-none transition placeholder:tracking-normal placeholder:text-[#aab4ae] focus:border-[#d99a6b] focus:bg-white focus:ring-4 focus:ring-[#d77c43]/10 disabled:opacity-60"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={handleSendOtp}
                    disabled={!email || showOtpInput}
                    className="h-[54px] shrink-0 rounded-2xl border border-[#e6e9e4] bg-white px-5 text-xs font-bold text-[#b66b3c] transition hover:border-[#d77c43] hover:bg-[#fffaf5] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Send code
                  </button>
                </div>

                <p className="mt-2 text-[11px] leading-5 text-[#9aa59e]">
                  We’ll send a secure verification code to your email.
                </p>
              </div>

              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="remember"
                  className="flex cursor-pointer items-center gap-2 text-xs text-[#718078]"
                >
                  <input
                    type="checkbox"
                    id="remember"
                    className="h-4 w-4 rounded border-[#d7dfd8] accent-[#173d35]"
                  />
                  Keep me signed in
                </label>

                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#8c9a92]">
                  <ShieldCheck size={14} />
                  Secure sign in
                </span>
              </div>

              <button
                type="submit"
                className="group flex h-[56px] w-full items-center justify-center gap-3 rounded-2xl bg-[#173d35] px-5 text-sm font-bold text-white shadow-[0_12px_25px_-12px_rgba(23,61,53,0.7)] transition hover:-translate-y-0.5 hover:bg-[#204f44] hover:shadow-lg active:translate-y-0"
              >
                {showOtpInput ? "Verify & sign in" : "Continue with email"}

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-[#edf0ec]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#a1aaa4]">
                Or continue with
              </span>
              <span className="h-px flex-1 bg-[#edf0ec]" />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="flex min-h-[48px] flex-1 items-center justify-center overflow-hidden rounded-2xl border border-[#e5eae5] bg-white px-2 transition hover:border-[#cbd6ce] [&>div]:w-full [&_iframe]:max-w-full">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={() =>
                    setGoogleError(
                      "Google authentication failed. Please try again."
                    )
                  }
                  theme="outline"
                  size="large"
                  text="continue_with"
                  shape="rectangular"
                  width="100%"
                  useOneTap={false}
                  logo_alignment="left"
                />
              </div>

              <button
                type="button"
                className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-2xl border border-[#e5eae5] bg-white px-4 text-sm font-semibold text-[#52685e] transition hover:border-[#cbd6ce] hover:bg-[#fafbf8]"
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

            {googleLoading && (
              <p className="mt-3 text-center text-xs text-[#87968d]">
                Signing in with Google...
              </p>
            )}

            <p className="mt-8 text-center text-xs text-[#89968f]">
              New to RaahiTrip?{" "}
              <Link
                to="/register"
                className="font-bold text-[#bd7042] hover:underline"
              >
                Create your account
              </Link>
            </p>

            <p className="mt-5 text-center text-[10px] leading-5 text-[#aab3ad]">
              By continuing, you agree to our Terms of Service and Privacy
              Policy.
            </p>
          </div>
        </section>

        {/* VISUAL STORY SIDE */}
        <aside className="raahi-auth-visual relative order-1 min-h-[260px] overflow-hidden bg-[#173d35] sm:min-h-[320px] lg:order-2 lg:min-h-full">

          <picture className="absolute inset-0">
            <source
              media="(max-width: 767px)"
              srcSet="/Login_Background_mobile.png"
            />

            <img
              src="/Login_Background_desktop.png"
              alt="Explore beautiful travel destinations with RaahiTrip"
              className="h-full w-full object-cover opacity-75"
            />
          </picture>

          <div className="absolute inset-0 bg-gradient-to-t from-[#102b25]/90 via-[#173d35]/35 to-[#173d35]/20" />
          <div className="absolute inset-0 bg-[#173d35]/10" />

          <div className="absolute left-5 top-5 z-10 rounded-full border border-white/25 bg-black/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md sm:left-9 sm:top-9">
            Your journey, continued
          </div>

          <div className="absolute bottom-7 left-6 right-6 z-10 text-white sm:bottom-10 sm:left-9 sm:right-9 lg:bottom-14 lg:left-12 lg:right-12">

            <div className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-wider text-[#f6c18d]">
              <span className="h-px w-8 bg-[#f6c18d]" />
              THE ART OF GETTING AWAY
            </div>

            <h2 className="max-w-[520px] text-[28px] font-semibold leading-[1.12] tracking-[-0.045em] sm:text-4xl lg:text-[clamp(2.5rem,4vw,4.2rem)]">
              Find your place in the world
              <span className="text-[#f2b77f]">.</span>
            </h2>

            <p className="mt-4 max-w-md text-xs leading-6 text-white/85 sm:text-sm">
              Thoughtful stays, beautiful places and journeys that stay with you
              long after you return.
            </p>

            <div className="mt-7 hidden items-center gap-3 border-t border-white/20 pt-5 sm:flex">
              <div className="flex -space-x-2">
                <span className="h-8 w-8 rounded-full border-2 border-[#24483f] bg-[#d9a17b]" />
                <span className="h-8 w-8 rounded-full border-2 border-[#24483f] bg-[#e8c8a4]" />
                <span className="h-8 w-8 rounded-full border-2 border-[#24483f] bg-[#9aa98c]" />
              </div>

              <p className="text-[11px] leading-5 text-white/80">
                Made for curious minds
                <br />
                <strong className="text-white">
                  and meaningful getaways.
                </strong>
              </p>
            </div>
          </div>

          <div className="absolute right-7 top-1/2 hidden h-44 w-44 -translate-y-1/2 rounded-full border border-white/20 lg:block" />
          <div className="absolute right-16 top-1/2 hidden h-28 w-28 -translate-y-1/2 rounded-full border border-white/20 lg:block" />

        </aside>
      </div>
    </main>
  );
};

export default Login;
