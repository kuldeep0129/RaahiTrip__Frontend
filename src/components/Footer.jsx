import { Plane, MapPin, Phone, Mail, ArrowRight } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-[#03295c] text-white">
      <div className="pointer-events-none absolute bottom-0 right-0 h-52 w-80 opacity-10">
        <img
          src="/footer-bg.png"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>

      <div className="relative mx-auto max-w-[1450px] px-5 py-8 md:px-8 md:py-9">
        <div className="grid grid-cols-2 gap-7 md:grid-cols-4 lg:grid-cols-[1.5fr_1fr_1.2fr_1.1fr]">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500">
                <Plane
                  size={19}
                  strokeWidth={2.5}
                  className="-rotate-[25deg]"
                />
              </div>

              <div>
                <h2 className="text-lg font-extrabold leading-none">
                  Raahi<span className="text-orange-400">Trip</span>
                </h2>

                <p className="mt-1 text-[8px] text-blue-200">
                  Travel Beyond Limits
                </p>
              </div>
            </div>

            <p className="max-w-[280px] text-[10px] leading-4 text-blue-100">
              Discover amazing destinations, plan unforgettable journeys, and
              create memories that last a lifetime with RaahiTrip.
            </p>

            <div className="mt-4 flex gap-2">
              <a
                href="#"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs font-bold transition hover:bg-orange-500"
              >
                f
              </a>

              <a
                href="#"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-sm font-bold transition hover:bg-orange-500"
              >
                ◎
              </a>

              <a
                href="#"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs font-bold transition hover:bg-orange-500"
              >
                𝕏
              </a>

              <a
                href="#"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-xs font-bold transition hover:bg-orange-500"
              >
                ▶
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold text-white">QUICK LINKS</h3>

            <ul className="space-y-2 text-[10px] text-blue-200">
              <li>
                <a href="/" className="transition hover:text-orange-400">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-orange-400">
                  Destinations
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-orange-400">
                  Travel Packages
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-orange-400">
                  Hotels
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-orange-400">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-orange-400">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold text-white">
              POPULAR DESTINATIONS
            </h3>

            <ul className="space-y-2 text-[10px] text-blue-200">
              <li>
                <a href="#" className="transition hover:text-orange-400">
                  Goa
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-orange-400">
                  Manali
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-orange-400">
                  Kashmir
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-orange-400">
                  Rajasthan
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-orange-400">
                  Kerala
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-orange-400">
                  Himachal Pradesh
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold text-white">CONTACT US</h3>

            <div className="space-y-2.5 text-[10px] text-blue-200">
              <div className="flex gap-2">
                <MapPin size={13} className="mt-0.5 shrink-0 text-orange-400" />
                <span>New Delhi, India</span>
              </div>

              <div className="flex gap-2">
                <Phone size={13} className="shrink-0 text-orange-400" />
                <span>+91 98765 43210</span>
              </div>

              <div className="flex gap-2">
                <Mail size={13} className="shrink-0 text-orange-400" />
                <span>hello@raahitrip.com</span>
              </div>
            </div>

            <div className="mt-4 flex h-8 overflow-hidden rounded-full bg-white">
              <input
                type="email"
                placeholder="Your email"
                className="min-w-0 flex-1 bg-transparent px-3 text-[10px] text-gray-700 outline-none placeholder:text-gray-400"
              />

              <button
                type="button"
                className="flex w-9 items-center justify-center bg-orange-500 text-white transition hover:bg-orange-600"
              >
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="my-5 h-px bg-white/10" />

        <div className="flex flex-col items-center justify-between gap-2 text-[9px] text-blue-300 md:flex-row">
          <p>© {new Date().getFullYear()} RaahiTrip. All rights reserved.</p>

          <div className="flex gap-4">
            <a href="#" className="transition hover:text-white">
              Privacy Policy
            </a>

            <a href="#" className="transition hover:text-white">
              Terms & Conditions
            </a>

            <a href="#" className="transition hover:text-white">
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
