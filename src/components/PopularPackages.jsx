
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  MoveUpRight,
  Sparkles,
  Star,
} from "lucide-react";

const PopularPackages = () => {
  const packages = [
    {
      image: "/haridwar_dharamshala_dormitory.jpg",
      title: "Kashmir Paradise",
      location: "Kashmir, India",
      duration: "6 Days / 5 Nights",
      rating: "4.8",
      tag: "Most Popular",
      description: "Experience breathtaking mountains and beautiful valleys.",
    },
    {
      image: "/himalaya_glamping_tents.jpg",
      title: "Goa Beach Escape",
      location: "Goa, India",
      duration: "5 Days / 4 Nights",
      rating: "4.7",
      tag: "Beach Holiday",
      description: "Enjoy beautiful beaches, sunsets and tropical vibes.",
    },
    {
      image: "/haridwar_riverside_hotel.jpg",
      title: "Dubai Explorer",
      location: "Dubai, UAE",
      duration: "6 Days / 5 Nights",
      rating: "4.9",
      tag: "International",
      description: "Discover luxury experiences and iconic attractions.",
    },
    {
      image: "/ayodhya_temple_accommodation.jpg",
      title: "Kerala Backwaters",
      location: "Kerala, India",
      duration: "5 Days / 4 Nights",
      rating: "4.7",
      tag: "Nature Escape",
      description: "Relax among peaceful backwaters and lush greenery.",
    },
  ];

  return (
    <section className="relative isolate w-full overflow-hidden bg-[#FFFCF8] py-10 sm:py-12 lg:py-16">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-orange-100/50 blur-[100px]" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-blue-100/40 blur-[100px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1550px] px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER */}
        <div className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-[3px] w-8 rounded-full bg-[#F97316]" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#EA580C] sm:text-xs">
                Discover Your Next Journey
              </span>
            </div>

            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#10243E] sm:text-3xl lg:text-[38px]">
              Popular Holiday Packages
              <span className="text-[#F97316]">.</span>
            </h2>

            <p className="mt-2 max-w-lg text-xs leading-5 text-slate-600 sm:text-sm">
              Explore our handpicked destinations and discover unforgettable
              experiences for your next holiday.
            </p>
          </div>

          {/* Desktop View All */}
          <a
            href="/packages"
            className="group hidden shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-[#10243E] shadow-sm transition-all duration-300 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white sm:inline-flex"
          >
            View All Packages

            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

        </div>

        {/* PACKAGE GRID */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-5">

          {packages.map((item, index) => (
            <article
              key={item.title}
              className="
                group relative flex min-w-0 flex-col
                overflow-hidden rounded-[20px]
                border border-[#E9EDF2]
                bg-white
                shadow-[0_8px_28px_-16px_rgba(15,35,60,0.25)]
                transition-all duration-500
                hover:-translate-y-1.5
                hover:border-orange-200
                hover:shadow-[0_20px_40px_-18px_rgba(15,35,60,0.28)]
              "
            >

              {/* IMAGE */}
              <div className="relative h-[190px] overflow-hidden sm:h-[200px] lg:h-[185px] xl:h-[205px]">

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="
                    h-full w-full object-cover
                    transition-transform duration-700
                    ease-out group-hover:scale-110
                  "
                />

                {/* Image Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#071B35]/50 via-transparent to-[#071B35]/10" />

                {/* Category Badge */}
                <div className="absolute left-3 top-3">
                  <span className="
                    inline-flex items-center gap-1.5
                    rounded-full border border-white/30
                    bg-white/95 px-3 py-1.5
                    text-[9px] font-extrabold
                    tracking-wide text-[#10243E]
                    shadow-sm backdrop-blur-md
                  ">
                    <Sparkles size={11} className="text-[#F97316]" />
                    {item.tag}
                  </span>
                </div>

                {/* Rating */}
                <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-[#10243E]/85 px-2.5 py-1.5 text-[11px] font-bold text-white shadow-md backdrop-blur-md">
                  <Star
                    size={12}
                    className="fill-yellow-400 text-yellow-400"
                  />
                  {item.rating}
                </div>

                {/* Image Bottom Label */}
                <div className="absolute bottom-3 left-3">
                  <span className="rounded-md bg-white/15 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                    Explore Destination
                  </span>
                </div>

              </div>

              {/* CONTENT */}
              <div className="flex flex-1 flex-col p-4 sm:p-5">

                {/* Title */}
                <h3 className="text-base font-extrabold tracking-tight text-[#10243E] transition-colors duration-300 group-hover:text-[#EA580C] sm:text-lg">
                  {item.title}
                </h3>

                {/* Location */}
                <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin size={14} className="shrink-0 text-[#F97316]" />
                  {item.location}
                </div>

                {/* Description */}
                <p className="mt-3 min-h-[38px] text-xs leading-[1.7] text-slate-500">
                  {item.description}
                </p>

                {/* Duration */}
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">

                  <div className="flex items-center gap-2 text-xs font-semibold text-[#475569]">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-50 text-[#F97316]">
                      <CalendarDays size={15} />
                    </span>

                    <span>
                      {item.duration}
                    </span>
                  </div>

                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-50 text-[#10243E] transition-all duration-300 group-hover:bg-[#F97316] group-hover:text-white">
                    <MoveUpRight size={16} />
                  </div>

                </div>

                {/* CTA */}
                <a
                  href={`/packages`}
                  className="
                    mt-4 flex w-full items-center
                    justify-center gap-2
                    rounded-xl bg-[#10243E]
                    py-3 text-xs font-bold text-white
                    transition-all duration-300
                    hover:bg-[#F97316]
                  "
                >
                  Explore Package

                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>

              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#F97316] transition-all duration-500 group-hover:w-full" />

            </article>
          ))}

        </div>

        {/* MOBILE VIEW ALL */}
        <a
          href="/packages"
          className="
            group mt-6 flex w-full items-center
            justify-center gap-2 rounded-full
            border border-slate-200 bg-white py-3
            text-xs font-bold text-[#10243E]
            shadow-sm transition-all duration-300
            hover:border-[#F97316]
            hover:bg-[#F97316] hover:text-white
            sm:hidden
          "
        >
          View All Packages

          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>

      </div>
    </section>
  );
};

export default PopularPackages;
