import { useState } from "react";
import {
  Plane,
  Search,
  UserRound,
  UserPlus,
  ChevronDown,
  Menu,
  X,
  Car,
  Bike,
  ArrowRight,
  Play,
} from "lucide-react";

const RaahiTripHero = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Destinations", href: "#destinations", hasDropdown: true },
    { label: "Packages", href: "#packages", hasDropdown: true },
    { label: "Hotels", href: "#hotels", hasDropdown: false },
    { label: "About", href: "/about", hasDropdown: false },
    { label: "Contact", href: "#contact", hasDropdown: false },
  ];

  return (
    <div className="relative w-full overflow-hidden bg-white font-[Poppins]">
      {/* ================= CINEMATIC ANIMATIONS CSS ================= */}
      <style>{`
        @keyframes flyPlane {
          0% { transform: translateX(-60px) translateY(20px) rotate(15deg) scale(0.8); opacity: 0; }
          15% { opacity: 1; transform: translateX(20px) translateY(0px) rotate(5deg) scale(1); }
          45% { transform: translateX(100px) translateY(-30px) rotate(-10deg) scale(1.1); opacity: 1; }
          80% { transform: translateX(250px) translateY(-80px) rotate(-30deg) scale(1); opacity: 1; }
          100% { transform: translateX(350px) translateY(-130px) rotate(-45deg) scale(0.8); opacity: 0; }
        }
        @keyframes flyCar {
          0% { transform: translateX(-60px) translateY(20px) rotate(10deg) scale(0.8); opacity: 0; }
          15% { opacity: 1; transform: translateX(20px) translateY(0px) rotate(0deg) scale(1); }
          45% { transform: translateX(100px) translateY(-30px) rotate(-15deg) scale(1.1); opacity: 1; }
          80% { transform: translateX(250px) translateY(-80px) rotate(-25deg) scale(1); opacity: 1; }
          100% { transform: translateX(350px) translateY(-130px) rotate(-35deg) scale(0.8); opacity: 0; }
        }
        @keyframes flyBike {
          0% { transform: translateX(-60px) translateY(20px) rotate(15deg) scale(0.8); opacity: 0; }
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

      {/* ================= BACKGROUND IMAGE (Hero Section Only) ================= */}
      <div className="relative h-[88vh] min-h-[620px] w-full">
        <img
          src="/navbanner.jpeg"
          alt="Scenic Travel Background"
          className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        />
        {/* Light Gradient Overlay */}
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-white/95 via-white/75 to-transparent"></div>

        {/* ================= NAVBAR ================= */}
        <header className="absolute left-0 right-0 top-0 z-50 w-full">
          <div className="mx-auto flex h-[100px] w-full max-w-[1600px] items-center justify-between px-6 lg:px-12">
            {/* Logo with Animations */}
            <a href="/" className="group relative flex shrink-0 items-center">
              <div className="animate-smoke-1 pointer-events-none absolute top-1/2 left-1/2 z-0 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40 blur-xl"></div>
              <div className="animate-smoke-2 pointer-events-none absolute top-1/3 left-1/3 z-0 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-300/40 blur-lg"></div>
              <div className="animate-smoke-3 pointer-events-none absolute bottom-1/3 right-1/3 z-0 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-200/40 blur-xl"></div>

              <div className="pointer-events-none absolute inset-0 z-20 flex items-center">
                <div className="animate-plane relative text-[#ff922d] drop-shadow-[0_0_8px_rgba(255,146,45,0.8)]">
                  <Plane size={32} strokeWidth={2} fill="currentColor" />
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center">
                <div className="animate-car relative text-blue-500 drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]">
                  <Car size={32} strokeWidth={2} fill="currentColor" />
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center">
                <div className="animate-bike relative text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,0.8)]">
                  <Bike size={32} strokeWidth={2.5} />
                </div>
              </div>

              <img
                src="/logo.png"
                alt="RaahiTrip"
                className="animate-logo relative z-10 h-[70px] w-auto object-contain drop-shadow-md sm:h-[85px]"
              />
            </a>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-1 rounded-full border border-gray-200 bg-white/80 px-2 py-1.5 shadow-lg backdrop-blur-md lg:flex">
              <a
                href="/"
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ffca62] to-[#ffad2d] px-5 py-2.5 text-sm font-bold text-[#073b82] shadow-sm transition hover:brightness-105"
              >
                <Plane size={16} strokeWidth={2.5} />
                Home
              </a>
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="group flex items-center gap-1 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold text-[#073b82] transition-colors hover:bg-gray-100"
                >
                  {link.label}
                  {link.hasDropdown && (
                    <ChevronDown
                      size={15}
                      className="transition-transform duration-200 group-hover:rotate-180"
                    />
                  )}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-2">
              <button className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/80 text-[#073b82] shadow-md backdrop-blur-md transition hover:scale-105 hover:bg-white">
                <Search size={19} strokeWidth={2.5} />
              </button>
              <a
                href="/login"
                className="hidden h-10 items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-5 text-sm font-bold text-[#073b82] shadow-md backdrop-blur-md transition hover:scale-105 hover:bg-white sm:flex"
              >
                <UserRound size={17} strokeWidth={2.5} />
                Login
              </a>
              <a
                href="/register"
                className="hidden h-10 items-center gap-2 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-5 text-sm font-bold text-white shadow-md shadow-orange-500/25 transition hover:scale-105 hover:brightness-105 md:flex"
              >
                <UserPlus size={17} strokeWidth={2.5} />
                Register
              </a>
              <button
                onClick={() => setMobileOpen((v) => !v)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/80 text-[#073b82] shadow-md backdrop-blur-md transition hover:bg-white lg:hidden"
              >
                {mobileOpen ? <X size={21} /> : <Menu size={21} />}
              </button>
            </div>
          </div>
        </header>

        {/* ================= HERO CONTENT ================= */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] flex-col justify-center px-6 pt-[100px] pb-24 lg:px-12">
          <div className="max-w-[650px]">
            {/* Travel Badge */}
            <div className="mb-4 flex items-center gap-2 text-sm font-bold italic tracking-wider text-[#073b82]">
              Travel <span className="text-orange-500">•</span> Stay{" "}
              <span className="text-orange-500">•</span> Explore
            </div>

            {/* Main Headline */}
            <h1 className="text-[42px] font-extrabold leading-[1.1] tracking-tight text-[#073b82] sm:text-[54px] lg:text-[64px]">
              Explore the World <br />
              with <span className="text-[#ff5f18]">RaahiTrip</span>
            </h1>

            {/* Supporting Description */}
            <p className="mt-5 max-w-[480px] text-base font-semibold leading-relaxed text-[#073b82]/80 sm:text-lg">
              Discover amazing places, plan your trips, and create unforgettable
              memories.
            </p>

            {/* Buttons Section */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button className="group flex items-center gap-2 rounded-full bg-[#ff5f18] px-8 py-3.5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(255,95,24,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff7a3d] sm:text-base">
                Start Your Journey
                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              <button className="group flex items-center gap-3 rounded-full px-4 py-2 text-sm font-bold text-[#073b82] transition-all duration-300 hover:bg-black/5 sm:text-base">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#073b82]/20 bg-white transition group-hover:border-[#ff5f18] group-hover:text-[#ff5f18]">
                  <Play size={16} className="ml-1 fill-current" />
                </div>
                Watch Video
              </button>
            </div>
          </div>
        </div>

        {/* 🔥 WHITE CURVED WAVE AT THE BOTTOM OF HERO 🔥 */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 w-full overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 110"
            preserveAspectRatio="none"
            className="h-[60px] w-full sm:h-[90px]"
          >
            <path
              fill="#ffffff"
              d="M0,40 C320,110 720,110 1440,20 L1440,120 L0,120 Z"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default RaahiTripHero;
