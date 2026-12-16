import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Mail,
  ArrowRight,
  Plane,
  KeyRound,
  ArrowLeft,
  Car,
  Bike,
} from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [showOtpInput, setShowOtpInput] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!email) return alert("Please enter a valid email.");
    console.log("Sending OTP to email:", email);
    setShowOtpInput(true);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (otp.length < 4) return alert("Please enter a valid OTP.");
    console.log("Verifying OTP:", otp);
    alert("Login Successful!");
    // navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen w-full font-[Poppins] bg-white">
      {/* ================= CINEMATIC ANIMATIONS CSS ================= */}
      <style>{`
        /* Total Cycle: 12 Seconds */
        @keyframes flyPlane {
          0% { transform: translateX(-80px) translateY(20px) rotate(15deg) scale(0.8); opacity: 0; }
          15% { opacity: 1; transform: translateX(20px) translateY(0px) rotate(5deg) scale(1); }
          45% { transform: translateX(100px) translateY(-30px) rotate(-10deg) scale(1.1); opacity: 1; }
          80% { transform: translateX(250px) translateY(-80px) rotate(-30deg) scale(1); opacity: 1; }
          100% { transform: translateX(350px) translateY(-130px) rotate(-45deg) scale(0.8); opacity: 0; }
        }
        @keyframes flyCar {
          0% { transform: translateX(-80px) translateY(20px) rotate(10deg) scale(0.8); opacity: 0; }
          15% { opacity: 1; transform: translateX(20px) translateY(0px) rotate(0deg) scale(1); }
          45% { transform: translateX(100px) translateY(-30px) rotate(-15deg) scale(1.1); opacity: 1; }
          80% { transform: translateX(250px) translateY(-80px) rotate(-25deg) scale(1); opacity: 1; }
          100% { transform: translateX(350px) translateY(-130px) rotate(-35deg) scale(0.8); opacity: 0; }
        }
        @keyframes flyBike {
          0% { transform: translateX(-80px) translateY(20px) rotate(15deg) scale(0.8); opacity: 0; }
          15% { opacity: 1; transform: translateX(20px) translateY(0px) rotate(5deg) scale(1); }
          45% { transform: translateX(100px) translateY(-30px) rotate(-15deg) scale(1.1); opacity: 1; }
          80% { transform: translateX(250px) translateY(-80px) rotate(-30deg) scale(1); opacity: 1; }
          100% { transform: translateX(350px) translateY(-130px) rotate(-45deg) scale(0.8); opacity: 0; }
        }
        @keyframes logoZoom {
          0%, 10% { transform: scale(1); }
          15% { transform: scale(1.12); }
          20%, 35% { transform: scale(1); }
          40% { transform: scale(1.12); }
          45%, 75% { transform: scale(1); }
          80% { transform: scale(1.12); }
          85%, 100% { transform: scale(1); }
        }
        @keyframes smokePuff {
          0% { transform: scale(0.5) translate(0, 0); opacity: 0; }
          15% { opacity: 0.6; }
          100% { transform: scale(2.5) translate(40px, -40px); opacity: 0; }
        }
        .animate-plane { animation: flyPlane 12s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .animate-car { animation: flyCar 12s cubic-bezier(0.4, 0, 0.2, 1) 4s infinite; }
        .animate-bike { animation: flyBike 12s cubic-bezier(0.4, 0, 0.2, 1) 8s infinite; }
        .animate-logo { animation: logoZoom 12s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .animate-smoke-1 { animation: smokePuff 3s ease-out 0.5s infinite; }
        .animate-smoke-2 { animation: smokePuff 3.5s ease-out 4.5s infinite; }
        .animate-smoke-3 { animation: smokePuff 4s ease-out 8.5s infinite; }
      `}</style>
      {/* ================================================== */}

      {/* ================= LEFT SIDE: IMAGE & BRANDING ================= */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden lg:flex">
        <img
          src="/login.gif" // Yahan aapki GIF ya image
          alt="Travel Background"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Halka dark overlay taaki animations chamak kar dikhein */}
        <div className="absolute inset-0 bg-black/20"></div>

        {/* Logo with Cinematic Animations */}
        <div className="relative z-10 p-10">
          <Link to="/" className="group relative flex shrink-0 items-center">
            {/* SMOKE EFFECTS (Peeche se nikalta hua) */}
            <div className="absolute top-1/2 left-1/2 z-0 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40 blur-xl animate-smoke-1 pointer-events-none"></div>
            <div className="absolute top-1/3 left-1/3 z-0 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-300/40 blur-lg animate-smoke-2 pointer-events-none"></div>
            <div className="absolute bottom-1/3 right-1/3 z-0 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-200/40 blur-xl animate-smoke-3 pointer-events-none"></div>

            {/* ✈️ 1. AIRPLANE */}
            <div className="absolute inset-0 z-20 pointer-events-none flex items-center">
              <div className="animate-plane relative text-[#ff922d] drop-shadow-[0_0_8px_rgba(255,146,45,0.8)]">
                <Plane size={32} strokeWidth={2} fill="currentColor" />
              </div>
            </div>

            {/* 🚗 2. CAR */}
            <div className="absolute inset-0 z-20 pointer-events-none flex items-center">
              <div className="animate-car relative text-blue-500 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]">
                <Car size={32} strokeWidth={2} fill="currentColor" />
              </div>
            </div>

            {/* 🚲 3. BIKE */}
            <div className="absolute inset-0 z-20 pointer-events-none flex items-center">
              <div className="animate-bike relative text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.8)]">
                <Bike size={32} strokeWidth={2.5} />
              </div>
            </div>

            {/* Actual Logo */}
            <img
              src="/logo.png"
              alt="RaahiTrip"
              className="animate-logo relative z-10 h-40 w-auto object-contain drop-shadow-2xl"
            />
          </Link>
        </div>
      </div>

      {/* ================= RIGHT SIDE: LOGIN FORM ================= */}
      <div className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2 bg-[#faf9f6]">
        <div className="w-full max-w-md">
          <div className="mb-8 text-right text-xs font-semibold text-gray-500">
            Need help?{" "}
            <a href="#" className="text-[#ff5f18] hover:underline">
              Contact Support
            </a>
          </div>

          {/* Tabs */}
          <div className="mb-8 flex rounded-full bg-gray-200/50 p-1">
            <button className="flex-1 rounded-full bg-[#ff7a3d] py-2.5 text-sm font-bold text-white shadow-md">
              Login
            </button>
            <Link
              to="/register"
              className="flex-1 rounded-full py-2.5 text-center text-sm font-bold text-gray-500 hover:text-[#073b82] transition"
            >
              Create Account
            </Link>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-extrabold text-[#073b82]">
              Welcome Back!
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Sign in to access your trips, bookings & deals.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={showOtpInput ? handleLogin : handleSendOtp}
            className="space-y-5"
          >
            {/* Email Input */}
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. travel@raahitrip.com"
                  required
                  disabled={showOtpInput}
                  className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-11 pr-4 text-sm text-[#073b82] outline-none transition-all focus:border-[#ff5f18] focus:ring-1 focus:ring-[#ff5f18] disabled:bg-gray-100 disabled:opacity-70"
                />
              </div>
            </div>

            {/* OTP Input */}
            <div>
              <label className="mb-1.5 block text-sm font-bold text-[#073b82]">
                Enter OTP
              </label>
              <div className="flex items-center gap-3">
                <div className="relative flex-1">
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
                    disabled={!showOtpInput}
                    className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-11 pr-4 text-sm text-[#073b82] outline-none transition-all focus:border-[#ff5f18] focus:ring-1 focus:ring-[#ff5f18] disabled:bg-gray-100 disabled:opacity-70"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleSendOtp}
                  disabled={!email || showOtpInput}
                  className="shrink-0 rounded-lg border border-gray-300 bg-white px-4 py-3 text-xs font-bold text-gray-600 shadow-sm transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Send OTP
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember"
                className="h-4 w-4 rounded border-gray-300 text-[#ff5f18] focus:ring-[#ff5f18]"
              />
              <label
                htmlFor="remember"
                className="ml-2 block text-sm font-medium text-gray-600"
              >
                Remember me
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#ff8a00] to-[#ff5e00] px-4 py-3.5 text-sm font-bold text-white shadow-[0_5px_15px_-5px_rgba(255,95,24,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-5px_rgba(255,95,24,0.7)] active:scale-95"
            >
              {showOtpInput ? "Verify & Login" : "Login to Your Account"}
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="h-px flex-1 bg-gray-200"></div>
            <span className="px-4 text-xs font-semibold text-gray-400">
              or continue with
            </span>
            <div className="h-px flex-1 bg-gray-200"></div>
          </div>

          {/* Social Login Buttons (Only Google & Facebook) */}
          <div className="grid grid-cols-2 gap-4">
            {/* Google Button */}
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

            {/* Facebook Button */}
            <button className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white py-3 text-sm font-bold text-[#073b82] transition hover:bg-gray-50 hover:shadow-sm">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path
                  d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                  fill="#1877F2"
                />
              </svg>
              Facebook
            </button>
          </div>

          {/* Register Link */}
          <p className="mt-8 text-center text-sm font-medium text-gray-500">
            New to RaahiTrip?{" "}
            <Link
              to="/register"
              className="font-bold text-[#ff5f18] hover:underline"
            >
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
