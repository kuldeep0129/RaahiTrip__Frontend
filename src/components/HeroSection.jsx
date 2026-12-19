import {
  ArrowRight,
  Bike,
  Car,
  ChevronDown,
  Menu,
  Plane,
  Play,
  Search,
  UserPlus,
  UserRound,
  X,
} from "lucide-react";
import { useState } from "react";

const RaahiTripHero = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Destinations", href: "#destinations", hasDropdown: true },
    { label: "Packages", href: "#packages", hasDropdown: true },
    { label: "Hotels", href: "#hotels", hasDropdown: false },
    { label: "About", href: "/about", hasDropdown: false },
    { label: "Contact", href: "#contact", hasDropdown: false },
  ];

  const scrollToSearch = () => {
    document.getElementById("trip-search")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setMobileOpen(false);
  };

  return (
  <div className="relative z-auto w-full overflow-visible bg-white font-[Poppins]">
      <style>{`
        @keyframes flyPlane {
          0% { transform: translateX(-60px) translateY(20px) rotate(15deg) scale(.8); opacity: 0; }
          15% { opacity: 1; transform: translateX(20px) translateY(0) rotate(5deg) scale(1); }
          45% { transform: translateX(100px) translateY(-30px) rotate(-10deg) scale(1.1); opacity: 1; }
          80% { transform: translateX(250px) translateY(-80px) rotate(-30deg) scale(1); opacity: 1; }
          100% { transform: translateX(350px) translateY(-130px) rotate(-45deg) scale(.8); opacity: 0; }
        }
        @keyframes flyCar {
          0% { transform: translateX(-60px) translateY(20px) rotate(10deg) scale(.8); opacity: 0; }
          15% { opacity: 1; transform: translateX(20px) translateY(0) rotate(0) scale(1); }
          45% { transform: translateX(100px) translateY(-30px) rotate(-15deg) scale(1.1); opacity: 1; }
          80% { transform: translateX(250px) translateY(-80px) rotate(-25deg) scale(1); opacity: 1; }
          100% { transform: translateX(350px) translateY(-130px) rotate(-35deg) scale(.8); opacity: 0; }
        }
        @keyframes flyBike {
          0% { transform: translateX(-60px) translateY(20px) rotate(15deg) scale(.8); opacity: 0; }
          15% { opacity: 1; transform: translateX(20px) translateY(0) rotate(5deg) scale(1); }
          45% { transform: translateX(100px) translateY(-30px) rotate(-15deg) scale(1.1); opacity: 1; }
          80% { transform: translateX(250px) translateY(-80px) rotate(-30deg) scale(1); opacity: 1; }
          100% { transform: translateX(350px) translateY(-130px) rotate(-45deg) scale(.8); opacity: 0; }
        }
        @keyframes logoZoom {
          0%,10%,20%,35%,45%,75%,85%,100% { transform: scale(1); }
          15%,40%,80% { transform: scale(1.12); }
        }
        @keyframes smokePuff {
          0% { transform: scale(.5) translate(0,0); opacity: 0; }
          15% { opacity: .6; }
          100% { transform: scale(2.5) translate(40px,-40px); opacity: 0; }
        }
        .animate-plane { animation: flyPlane 12s cubic-bezier(.4,0,.2,1) infinite; }
        .animate-car { animation: flyCar 12s cubic-bezier(.4,0,.2,1) 4s infinite; }
        .animate-bike { animation: flyBike 12s cubic-bezier(.4,0,.2,1) 8s infinite; }
        .animate-logo { animation: logoZoom 12s cubic-bezier(.4,0,.2,1) infinite; }
        .animate-smoke-1 { animation: smokePuff 3s ease-out .5s infinite; }
        .animate-smoke-2 { animation: smokePuff 3.5s ease-out 4.5s infinite; }
        .animate-smoke-3 { animation: smokePuff 4s ease-out 8.5s infinite; }

        @media (prefers-reduced-motion: reduce) {
          .animate-plane,.animate-car,.animate-bike,.animate-logo,
          .animate-smoke-1,.animate-smoke-2,.animate-smoke-3 {
            animation: none;
          }
        }
      `}</style>

      {/* ================= HERO SECTION ================= */}
      <section className="relative h-[580px] w-full overflow-visible sm:h-[540px] md:h-[520px] lg:h-[560px] xl:h-[600px]">
        {/* Background Image - Full Cover */}
        <img
          src="/navbanner.jpeg"
          alt="Scenic travel destination"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-white/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-white/5" />

        {/* ================= NAVBAR ================= */}
<header className="absolute left-0 right-0 top-0 z-[99999] w-full">
          <div className="mx-auto flex h-[70px] w-full max-w-[1600px] items-center justify-between px-4 sm:h-[78px] sm:px-6 lg:h-[88px] lg:px-12">
            {/* Logo */}
            <a href="/" className="group relative flex shrink-0 items-center">
              <div className="animate-smoke-1 pointer-events-none absolute left-1/2 top-1/2 z-0 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/40 blur-xl" />
              <div className="animate-smoke-2 pointer-events-none absolute left-1/3 top-1/3 z-0 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-300/40 blur-lg" />
              <div className="animate-smoke-3 pointer-events-none absolute bottom-1/3 right-1/3 z-0 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-200/40 blur-xl" />

              <div className="pointer-events-none absolute inset-0 z-20 flex items-center">
                <div className="animate-plane relative text-[#ff922d] drop-shadow-[0_0_8px_rgba(255,146,45,.8)]">
                  <Plane size={25} strokeWidth={2} fill="currentColor" />
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center">
                <div className="animate-car relative text-blue-500 drop-shadow-[0_0_8px_rgba(59,130,246,.8)]">
                  <Car size={25} strokeWidth={2} fill="currentColor" />
                </div>
              </div>
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center">
                <div className="animate-bike relative text-green-400 drop-shadow-[0_0_8px_rgba(74,222,128,.8)]">
                  <Bike size={25} strokeWidth={2.5} />
                </div>
              </div>

              <img
                src="/logo.png"
                alt="RaahiTrip"
                className="animate-logo relative z-10 h-[52px] w-auto object-contain drop-shadow-md sm:h-[62px] lg:h-[72px]"
              />
            </a>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-1 rounded-full border border-gray-200 bg-white/80 px-2 py-1.5 shadow-lg backdrop-blur-md lg:flex">
              <a
                href="/"
                className="flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ffca62] to-[#ffad2d] px-4 py-2 text-sm font-bold text-[#073b82] shadow-sm"
              >
                <Plane size={15} /> Home
              </a>
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="group flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold text-[#073b82] transition hover:bg-gray-100"
                >
                  {link.label}
                  {link.hasDropdown && (
                    <ChevronDown size={14} className="transition group-hover:rotate-180" />
                  )}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={scrollToSearch}
                aria-label="Search trips"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white/85 text-[#073b82] shadow-md backdrop-blur-md transition hover:scale-105 sm:h-10 sm:w-10"
              >
                <Search size={18} strokeWidth={2.5} />
              </button>

              <a
                href="/login"
                className="hidden h-10 items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-4 text-sm font-bold text-[#073b82] shadow-md backdrop-blur-md transition hover:scale-105 sm:flex"
              >
                <UserRound size={16} /> Login
              </a>

              <a
                href="/register"
                className="hidden h-10 items-center gap-2 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-4 text-sm font-bold text-white shadow-md shadow-orange-500/25 transition hover:scale-105 md:flex"
              >
                <UserPlus size={16} /> Register
              </a>

              <button
                type="button"
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((v) => !v)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white/85 text-[#073b82] shadow-md backdrop-blur-md lg:hidden sm:h-10 sm:w-10"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`overflow-hidden transition-all duration-300 lg:hidden ${
              mobileOpen ? "max-h-[550px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="mx-3 mt-2 rounded-2xl border border-gray-200 bg-white/95 shadow-xl backdrop-blur-md sm:mx-4">
              <nav className="flex flex-col gap-1 p-3 sm:p-4">
                <a
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ffca62] to-[#ffad2d] px-4 py-3 text-sm font-bold text-[#073b82]"
                >
                  <Plane size={16} /> Home
                </a>
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold text-[#073b82] transition hover:bg-gray-100"
                  >
                    {link.label}
                    {link.hasDropdown && <ChevronDown size={15} />}
                  </a>
                ))}
                <div className="mt-2 flex flex-col gap-2 border-t border-gray-100 pt-3 sm:flex-row">
                  <a
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#073b82]/5 py-3 text-sm font-bold text-[#073b82]"
                  >
                    <UserRound size={17} /> Login
                  </a>
                  <a
                    href="/register"
                    onClick={() => setMobileOpen(false)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff922d] to-[#ff5f18] py-3 text-sm font-bold text-white"
                  >
                    <UserPlus size={17} /> Register
                  </a>
                </div>
              </nav>
            </div>
          </div>
        </header>

        {/* ================= HERO CONTENT ================= */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1600px] flex-col justify-center px-5 pt-[80px] pb-24 sm:px-6 sm:pt-[90px] sm:pb-28 lg:px-12 lg:pb-32">
          <div className="max-w-[620px]">
            <div className="mb-3 flex items-center gap-2 text-[12px] font-bold italic tracking-wider text-[#073b82] sm:text-sm">
           HARIDWAR KUMBH 2027 <span className="text-orange-500">•</span>  Travel <span className="text-orange-500">•</span> Stay{" "}
              <span className="text-orange-500">•</span> Explore
            </div>

            <h1 className="text-[30px] font-extrabold leading-[1.12] tracking-tight text-[#073b82] sm:text-[46px] md:text-[30px] lg:text-[46px]">
               Find Your Stay in{" "}
  <span className="text-[#ff5f18]">Haridwar</span>{" "}
  for Kumbh 2027
            </h1>

            <p className="mt-4 max-w-[460px] text-[13px] font-semibold leading-relaxed text-[#073b82]/80 sm:text-base lg:text-[17px]">
           Discover hotels, budget stays, dharamshalas and tents
for a comfortable Kumbh 2027 journey in Haridwar
with RaahiTrip.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
              <button
                type="button"
                onClick={scrollToSearch}
                className="group flex items-center gap-2 rounded-full bg-[#ff5f18] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_20px_rgba(255,95,24,.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff7a3d]"
              >
                   Explore Accommodation
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                className="group flex items-center gap-2.5 rounded-full px-3 py-2 text-sm font-bold text-[#073b82] transition hover:bg-black/5"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#073b82]/20 bg-white transition group-hover:border-[#ff5f18] group-hover:text-[#ff5f18]">
                  <Play size={15} className="ml-0.5 fill-current" />
                </span>
                   Explore Haridwar
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Curve */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 w-full overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 110"
            preserveAspectRatio="none"
            className="h-[36px] w-full sm:h-[50px] lg:h-[60px]"
          >
            <path
              fill="#ffffff"
              d="M0,40 C320,110 720,110 1440,20 L1440,120 L0,120 Z"
            />
          </svg>
        </div>
      </section>
    </div>
  );
};

export default RaahiTripHero;