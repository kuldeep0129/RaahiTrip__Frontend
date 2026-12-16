import { Link } from "react-router-dom";
import {
  Plane,
  Car,
  Bike,
  MapPin,
  Users,
  ShieldCheck,
  Globe,
  ArrowRight,
  Heart,
} from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-[#faf9f6] font-[Poppins]">
      {/* ================= HERO SECTION ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#073b82] via-[#0a4a9e] to-[#1e6fd9] px-6 py-20 text-white lg:px-20">
        <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#ff922d]/20 blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>

        <div className="relative z-10 mx-auto max-w-6xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#ff922d]">
            <Globe size={14} /> About RaahiTrip
          </span>
          <h1 className="mt-6 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Travel Smarter. <br />
            <span className="text-[#ff922d]">Journey Better.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-white/80 sm:text-lg">
            RaahiTrip is your all-in-one travel companion — book flights, cabs,
            and bikes with confidence, and explore destinations like never
            before.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#ff8a00] to-[#ff5e00] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              Explore Now
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/register"
              className="rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
            >
              Join Us
            </Link>
          </div>
        </div>
      </section>

      {/* ================= OUR STORY ================= */}
      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#ff5f18]">
              Our Story
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#073b82] sm:text-4xl">
              Born from a love for <br /> seamless journeys.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
              RaahiTrip started with a simple idea: travel planning shouldn’t be
              stressful. Whether you’re catching a flight, booking a cab, or
              renting a bike for a weekend getaway, everything should be just a
              few taps away.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
              Today, we connect thousands of travellers with trusted partners
              across the country — making every trip safer, smoother, and more
              affordable.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4">
              <div className="rounded-xl bg-white p-4 text-center shadow-sm">
                <p className="text-2xl font-extrabold text-[#ff5f18]">50K+</p>
                <p className="mt-1 text-xs font-semibold text-gray-500">
                  Happy Travellers
                </p>
              </div>
              <div className="rounded-xl bg-white p-4 text-center shadow-sm">
                <p className="text-2xl font-extrabold text-[#073b82]">100+</p>
                <p className="mt-1 text-xs font-semibold text-gray-500">
                  Destinations
                </p>
              </div>
              <div className="rounded-xl bg-white p-4 text-center shadow-sm">
                <p className="text-2xl font-extrabold text-green-500">24/7</p>
                <p className="mt-1 text-xs font-semibold text-gray-500">
                  Support
                </p>
              </div>
            </div>
          </div>

          {/* Visual Card */}
          <div className="relative">
            <div className="absolute inset-0 -rotate-3 rounded-3xl bg-gradient-to-br from-[#ff922d]/20 to-[#073b82]/20"></div>
            <div className="relative rounded-3xl bg-white p-8 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ff922d]/10 text-[#ff922d]">
                  <Plane size={24} />
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-500">
                  <Car size={24} />
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-500">
                  <Bike size={24} />
                </div>
              </div>
              <h3 className="mt-6 text-xl font-bold text-[#073b82]">
                One Platform. Every Ride.
              </h3>
              <p className="mt-2 text-sm text-gray-600">
                From flights to local rides — RaahiTrip keeps your entire
                journey connected in one place.
              </p>
              <div className="mt-6 space-y-3">
                {[
                  "Verified partners & secure payments",
                  "Real-time tracking & updates",
                  "Flexible cancellations",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <ShieldCheck size={18} className="text-green-500" />
                    <span className="text-sm font-medium text-gray-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="bg-white px-6 py-20 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#ff5f18]">
              Why RaahiTrip
            </span>
            <h2 className="mt-3 text-3xl font-extrabold text-[#073b82] sm:text-4xl">
              What makes us different
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: <ShieldCheck size={24} />,
                title: "Safe & Secure",
                desc: "Bank-grade encryption and verified partners for every booking.",
                color: "text-green-500 bg-green-100",
              },
              {
                icon: <MapPin size={24} />,
                title: "Wide Coverage",
                desc: "Explore 100+ destinations with local expertise and support.",
                color: "text-blue-500 bg-blue-100",
              },
              {
                icon: <Users size={24} />,
                title: "Community First",
                desc: "Trusted by thousands of travellers who share their stories.",
                color: "text-purple-500 bg-purple-100",
              },
              {
                icon: <Heart size={24} />,
                title: "Made with Care",
                desc: "Every feature is designed to make your journey smoother.",
                color: "text-[#ff5f18] bg-orange-100",
              },
            ].map((v) => (
              <div
                key={v.title}
                className="rounded-2xl border border-gray-100 bg-[#faf9f6] p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl ${v.color}`}
                >
                  {v.icon}
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#073b82]">
                  {v.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="px-6 py-20 lg:px-20">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#ff8a00] to-[#ff5e00] p-10 text-center text-white shadow-2xl sm:p-14">
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Ready to start your journey?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/90 sm:text-base">
            Join RaahiTrip today and unlock exclusive deals, seamless bookings,
            and 24/7 support — wherever the road takes you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/register"
              className="rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#ff5f18] shadow-lg transition hover:-translate-y-0.5"
            >
              Create Account
            </Link>
            <Link
              to="/login"
              className="rounded-lg border border-white/50 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
            >
              Login
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
