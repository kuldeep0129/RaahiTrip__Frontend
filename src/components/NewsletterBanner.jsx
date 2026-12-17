
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Mail,
  Plane,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useState } from "react";

const NewsletterBanner = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      return;
    }

    // Demo success state.
    // Connect your newsletter API here for actual subscriptions.
    setStatus("success");
    setEmail("");
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#F8FAFC] px-4 py-8 sm:px-6 md:py-10 lg:px-8">

      <div className="relative isolate mx-auto max-w-[1450px] overflow-hidden rounded-[26px] bg-[#0B1F3A] shadow-[0_20px_60px_-20px_rgba(15,35,60,0.35)]">

        {/* Background Decorations */}
        <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full bg-blue-500/20 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-orange-500/15 blur-[100px]" />
        <div className="pointer-events-none absolute right-[20%] top-0 h-full w-px bg-white/[0.06]" />

        {/* Decorative Circles */}
        <div className="pointer-events-none absolute -right-12 top-1/2 hidden h-[380px] w-[380px] -translate-y-1/2 rounded-full border border-white/[0.07] md:block" />
        <div className="pointer-events-none absolute -right-2 top-1/2 hidden h-[290px] w-[290px] -translate-y-1/2 rounded-full border border-white/[0.07] md:block" />

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 p-6 sm:p-8 md:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-14 lg:py-12">

          {/* LEFT CONTENT */}
          <div className="animate-[fadeUp_0.7s_ease-out_both]">

            {/* Badge */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-3 py-1.5">
              <Sparkles size={13} className="text-orange-400" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.17em] text-orange-300">
                RaahiTrip Travel Club
              </span>
            </div>

            {/* Heading */}
            <h2 className="max-w-xl text-2xl font-extrabold leading-[1.2] tracking-tight text-white sm:text-3xl lg:text-[40px]">
              Your Next Adventure
              <span className="block text-orange-400">
                Starts in Your Inbox.
              </span>
            </h2>

            <p className="mt-4 max-w-lg text-xs leading-6 text-blue-100/75 sm:text-sm">
              Be the first to discover exciting destinations, exclusive
              travel offers, holiday inspiration and expert travel tips
              from RaahiTrip.
            </p>

            {/* Features */}
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3">

              <div className="flex items-center gap-2 text-[11px] font-medium text-white/85">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
                  <Globe2 size={13} />
                </span>
                Travel Inspiration
              </div>

              <div className="flex items-center gap-2 text-[11px] font-medium text-white/85">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
                  <Sparkles size={13} />
                </span>
                Exclusive Offers
              </div>

              <div className="flex items-center gap-2 text-[11px] font-medium text-white/85">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500/15 text-orange-400">
                  <Plane size={13} />
                </span>
                Holiday Updates
              </div>

            </div>
          </div>

          {/* RIGHT SUBSCRIPTION CARD */}
          <div className="relative animate-[fadeUp_0.9s_ease-out_both]">

            <div className="rounded-[22px] border border-white/15 bg-white/[0.09] p-5 shadow-2xl backdrop-blur-xl sm:p-7">

              {/* Card Header */}
              <div className="mb-5 flex items-center gap-3">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-lg shadow-orange-500/20">
                  <Mail size={22} />
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-white sm:text-lg">
                    Join Our Travel Community
                  </h3>

                  <p className="mt-1 text-[11px] text-blue-100/65">
                    Get travel updates delivered to you.
                  </p>
                </div>

              </div>

              {/* Subscription Form */}
              <form onSubmit={handleSubscribe}>

                <label
                  htmlFor="newsletter-email"
                  className="mb-2 block text-xs font-semibold text-white/90"
                >
                  Your Email Address
                </label>

                <div className="flex flex-col gap-3 sm:flex-row">

                  <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-white/15 bg-white px-4 py-3 transition-all duration-300 focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-400/20">

                    <Mail size={16} className="shrink-0 text-slate-400" />

                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setStatus("idle");
                      }}
                      placeholder="Enter your email address"
                      required
                      className="w-full min-w-0 bg-transparent text-xs font-medium text-slate-800 outline-none placeholder:text-slate-400"
                    />

                  </div>

                  <button
                    type="submit"
                    className="group flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 text-xs font-extrabold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-orange-600 hover:to-orange-700 hover:shadow-orange-500/30 active:scale-95"
                  >
                    Subscribe

                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>

                </div>

                {/* Status Message */}
                {status === "success" && (
                  <div role="status" className="mt-3 flex items-center gap-2 text-xs font-semibold text-green-300">
                    <CheckCircle2 size={15} />
                    Thanks! Your email passed validation.
                  </div>
                )}

                {status === "error" && (
                  <p role="alert" className="mt-3 text-xs font-semibold text-red-300">
                    Please enter a valid email address.
                  </p>
                )}

              </form>

              {/* Privacy */}
              <div className="mt-5 flex items-start gap-2 border-t border-white/10 pt-4">

                <ShieldCheck size={15} className="mt-0.5 shrink-0 text-orange-400" />

                <p className="text-[10px] leading-5 text-blue-100/60">
                  Your inbox deserves respect. No spam, just travel
                  inspiration and useful updates. Unsubscribe anytime.
                </p>

              </div>

            </div>

            {/* Floating Decorative Icon */}
            <div className="absolute -right-3 -top-4 flex h-11 w-11 animate-[float_3s_ease-in-out_infinite] items-center justify-center rounded-2xl border border-white/20 bg-orange-500 text-white shadow-xl sm:-right-4 sm:-top-5">
              <Send size={19} />
            </div>

          </div>

        </div>

        {/* Bottom Decorative Line */}
        <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

      </div>

      {/* Animations */}
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

    </section>
  );
};

export default NewsletterBanner;
