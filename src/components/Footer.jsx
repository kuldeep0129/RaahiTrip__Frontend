
import {
  Compass,
  Globe2,
  Headphones,
  Hotel,
  Mail,
  MapPin,
  Mountain,
  MoveUpRight,
  Phone,
  Plane,
  Tent,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";

const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "Destinations", href: "#destinations" },
    { name: "Travel Packages", href: "#packages" },
    { name: "Hotels & Stays", href: "#hotels" },
    { name: "About Us", href: "#about" },
    { name: "Contact Us", href: "#contact" },
  ];

  const destinations = [
    "Haridwar",
    "Manali",
    "Kashmir",
    "Ayodhya",
    "Kerala",
    "Himachal Pradesh",
  ];

  const experiences = [
    { name: "Adventure Trips", icon: Mountain },
    { name: "Camping & Tents", icon: Tent },
    { name: "Hotels & Resorts", icon: Hotel },
    { name: "Weekend Getaways", icon: Compass },
  ];

  const socialLinks = [
    {
      icon: FaInstagram,
      href: "https://www.instagram.com/nexvaratechnologies?cnvx=ejkzbDk4bXE3NzUz",
      label: "Instagram",
      color: "text-[#E4405F]",
      border: "border-[#E4405F]/40 hover:border-[#E4405F]",
      bg: "hover:bg-[#E4405F]/10",
    },
    {
      icon: FaFacebookF,
      href: "https://www.facebook.com/profile.php?id=61592583205709&_rdr",
      label: "Facebook",
      color: "text-[#1877F2]",
      border: "border-[#1877F2]/40 hover:border-[#1877F2]",
      bg: "hover:bg-[#1877F2]/10",
    },
    {
      icon: FaWhatsapp,
      href: "https://wa.me/918840757589",
      label: "WhatsApp",
      color: "text-[#25D366]",
      border: "border-[#25D366]/40 hover:border-[#25D366]",
      bg: "hover:bg-[#25D366]/10",
    },
    {
      icon: FaYoutube,
      href: "https://www.youtube.com/@NexvaraTechnologies",
      label: "YouTube",
      color: "text-[#FF0000]",
      border: "border-[#FF0000]/40 hover:border-[#FF0000]",
      bg: "hover:bg-[#FF0000]/10",
    },
  ];

  return (
    <footer className="relative isolate overflow-hidden bg-[#031d42] text-white">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-24 -top-28 h-64 w-64 rounded-full bg-blue-500/[0.08] blur-[80px]" />
        <div className="absolute -bottom-28 -left-24 h-64 w-64 rounded-full bg-orange-500/[0.07] blur-[80px]" />

        <img
          src="/RaahiTrip_Full_logo.png"
          alt=""
          className="absolute bottom-0 right-0 h-44 w-64 object-cover opacity-[0.05]"
        />

        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-400/60 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-[1450px] px-4 py-7 sm:px-8 sm:py-8 lg:py-9">
        {/* Footer Grid */}
        <div className="grid grid-cols-2 gap-x-5 gap-y-7 sm:gap-x-8 md:grid-cols-4 md:gap-7 lg:grid-cols-[1.35fr_0.8fr_1fr_1.1fr] lg:gap-10">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="group inline-flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500 shadow-lg shadow-orange-500/20 transition duration-300 group-hover:-rotate-6 group-hover:scale-105">
                <Plane
                  size={23}
                  strokeWidth={2.3}
                  className="-rotate-[25deg]"
                />
              </div>

              <div>
                <h2 className="text-2xl font-black tracking-tight">
                  Raahi<span className="text-orange-400">Trip</span>
                </h2>

                <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[2px] text-blue-200">
                  Travel Beyond Limits
                </p>
              </div>
            </a>

            <p className="mt-3 max-w-[290px] text-[14px] leading-[1.65] text-blue-100/75 md:mt-4 md:text-[13px]">
              Discover extraordinary destinations, meaningful experiences
              and unforgettable journeys with RaahiTrip.
            </p>

            {/* Social Links */}
            <div className="mt-4 flex items-center gap-3 md:mt-5 md:gap-2.5">
              {socialLinks.map(
                ({ icon: Icon, href, label, color, border, bg }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("https://") ? "_blank" : undefined}
                    rel={href.startsWith("https://") ? "noreferrer" : undefined}
                    aria-label={label}
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border bg-white/[0.04] transition-all duration-300 hover:-translate-y-1 md:h-9 md:w-9 ${color} ${border} ${bg}`}
                  >
                    <Icon size={20} className="md:hidden" />
                    <Icon size={17} className="hidden md:block" />
                  </a>
                )
              )}
            </div>

            <div className="mt-3 flex items-center gap-2 text-[12px] font-medium text-blue-200/70 md:mt-4 md:text-[11px]">
              <Globe2 size={17} className="text-orange-400" />
              Explore more. Experience more.
            </div>
          </div>

          {/* Quick Links - Desktop Only */}
          <div className="hidden md:block">
            <h3 className="mb-5 flex items-center gap-2 text-[13px] font-extrabold tracking-[1.2px]">
              <span className="h-5 w-1 rounded-full bg-orange-500" />
              QUICK LINKS
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2.5 text-[13px] text-blue-100/75 transition-colors duration-300 hover:text-orange-400"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-400/70 transition-all group-hover:scale-150" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore India + Experiences */}
          <div className="col-span-2 grid grid-cols-2 items-stretch gap-3 md:col-span-1 md:block">

            {/* Explore India */}
            <div>
              <h3 className="mb-4 flex min-h-[30px] items-center gap-2 text-[12px] font-extrabold tracking-[0.7px] md:mb-5 md:min-h-0 md:text-[13px] md:tracking-[1.2px]">
                <span className="h-5 w-1 shrink-0 rounded-full bg-orange-500" />
                EXPLORE INDIA
              </h3>

              {/* Mobile: Only 4 destinations */}
              <ul className="space-y-4 md:hidden">
                {destinations.slice(0, 4).map((destination) => (
                  <li key={destination}>
                    <a
                      href="#destinations"
                      className="flex min-h-[22px] items-center text-[14px] font-medium text-blue-100/85 transition-colors duration-300 hover:text-orange-400"
                    >
                      {destination}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Desktop: All destinations */}
              <ul className="hidden grid-cols-2 gap-x-3 gap-y-3 md:grid">
                {destinations.map((destination) => (
                  <li key={destination}>
                    <a
                      href="#destinations"
                      className="text-[13px] text-blue-100/75 transition-colors duration-300 hover:text-orange-400"
                    >
                      {destination}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Experiences - Mobile */}
            <div className="md:hidden">
              <h4 className="mb-4 flex min-h-[30px] items-center gap-2 text-[12px] font-extrabold tracking-[0.7px]">
                <span className="h-5 w-1 shrink-0 rounded-full bg-orange-500" />
                EXPERIENCES
              </h4>

              <ul className="space-y-4">
                {experiences.map(({ name, icon: Icon }) => (
                  <li key={name}>
                    <a
                      href="#packages"
                      className="flex min-h-[22px] items-center gap-2 text-[12px] font-medium leading-5 text-blue-100/85 transition-colors duration-300 hover:text-orange-400"
                    >
                      <Icon
                        size={19}
                        strokeWidth={2}
                        className="shrink-0 text-orange-400"
                      />
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Experiences - Desktop */}
            <div className="mt-4 hidden md:block">
              <div className="my-4 h-px bg-white/10" />

              <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[1.3px] text-orange-300">
                Travel Experiences
              </h4>

              <ul className="space-y-3">
                {experiences.map(({ name, icon: Icon }) => (
                  <li key={name}>
                    <a
                      href="#packages"
                      className="group flex items-center gap-2.5 text-[12px] text-blue-100/75 transition-colors duration-300 hover:text-orange-400"
                    >
                      <Icon
                        size={16}
                        strokeWidth={1.8}
                        className="shrink-0 text-orange-400"
                      />
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="mb-3 flex items-center gap-2 text-[13px] font-extrabold tracking-[1.2px] md:mb-5">
              <span className="h-5 w-1 rounded-full bg-orange-500" />
              LET'S CONNECT
            </h3>

            <p className="mb-4 max-w-[290px] text-[13px] leading-[1.6] text-blue-100/75 md:text-[12px]">
              Have a destination in mind? Let's plan your next adventure.
            </p>

            {/* Contact Details */}
            <div className="grid grid-cols-2 gap-x-3 gap-y-4 md:block md:space-y-3.5">
              <a
                href="https://maps.google.com/?q=New+Delhi+India"
                target="_blank"
                rel="noreferrer"
                className="group flex min-w-0 items-center gap-2.5 md:gap-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400 transition duration-300 group-hover:bg-orange-500 group-hover:text-white md:h-9 md:w-9">
                  <MapPin size={19} />
                </span>

                <span className="text-[12px] leading-5 text-blue-100/80 transition group-hover:text-orange-300 md:text-[13px]">
                  New Delhi, India
                </span>
              </a>

              <a
                href="tel:+919876543210"
                className="group flex min-w-0 items-center gap-2.5 md:gap-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400 transition duration-300 group-hover:bg-orange-500 group-hover:text-white md:h-9 md:w-9">
                  <Phone size={19} />
                </span>

                <span className="text-[12px] leading-5 text-blue-100/80 transition group-hover:text-orange-300 md:text-[13px]">
                  +91 88407 57589
                </span>
              </a>

              <a
                href="mailto:info@raahitrip.com"
                className="group col-span-2 flex min-w-0 items-center gap-2.5 md:gap-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-400 transition duration-300 group-hover:bg-orange-500 group-hover:text-white md:h-9 md:w-9">
                  <Mail size={19} />
                </span>

                <span className="break-all text-[13px] text-blue-100/80 transition group-hover:text-orange-300">
                  info@raahitrip.com
                </span>
              </a>
            </div>

            <a
              href="#contact"
              className="group mt-4 inline-flex items-center gap-2 border-t border-white/10 pt-3 text-[13px] font-bold text-orange-400 transition hover:text-orange-300 md:text-[12px]"
            >
              Talk to our travel experts
              <MoveUpRight
                size={16}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <div className="mt-3 flex items-center gap-2.5 rounded-lg bg-white/[0.045] px-3 py-2.5">
              <Headphones size={19} className="shrink-0 text-green-400" />

              <span className="text-[12px] text-blue-100/75">
                Need travel assistance? We're here to help.
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-6 border-t border-white/10 pt-4 md:mt-7 md:pt-5">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <p className="text-[12px] text-blue-200/60 md:text-[11px]">
              © {new Date().getFullYear()}{" "}
              <span className="font-bold text-white">RaahiTrip</span>.
              All rights reserved.
            </p>

            <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 md:gap-x-5">
              <a
                href="#privacy"
                className="text-[12px] text-blue-200/60 transition hover:text-orange-400 md:text-[11px]"
              >
                Privacy Policy
              </a>

              <a
                href="#terms"
                className="text-[12px] text-blue-200/60 transition hover:text-orange-400 md:text-[11px]"
              >
                Terms & Conditions
              </a>

              <a
                href="#refund"
                className="text-[12px] text-blue-200/60 transition hover:text-orange-400 md:text-[11px]"
              >
                Refund Policy
              </a>
            </div>

            <p className="text-[12px] text-blue-200/60 md:text-[11px]">
              Crafted for travellers,{" "}
              <span className="text-orange-400">with passion.</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
