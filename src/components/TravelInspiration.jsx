
import {
  ArrowRight,
  Compass,
  Sparkles,
  MapPin,
  Landmark,
  Mountain,
  BedDouble,
  CalendarDays,
} from "lucide-react";

const TravelInspiration = () => {
  const guides = [
    {
      id: 1,
      image: "/inspiration1.png",
      imageAlt: "Travel inspiration for visiting Haridwar during Kumbh 2027",
      label: "KUMBH 2027",
      title: "Haridwar Kumbh 2027 Travel Guide",
      description:
        "Plan your Kumbh visit with useful travel information, accommodation tips and things to consider before travelling to Haridwar.",
      icon: Sparkles,
      featured: true,
    },
    {
      id: 2,
      image: "/inspiration2.png",
      imageAlt: "Popular temples and sightseeing attractions in Haridwar",
      label: "SIGHTSEEING",
      title: "Places to Visit in Haridwar",
      description:
        "Explore Har Ki Pauri, Mansa Devi Temple, Chandi Devi Temple and other popular attractions in Haridwar.",
      icon: Landmark,
    },
    {
      id: 3,
      image: "/inspiration3.png",
      imageAlt: "Scenic travel destinations around Rishikesh Uttarakhand",
      label: "NEARBY DESTINATIONS",
      title: "Explore Rishikesh & Nearby Places",
      description:
        "Discover Rishikesh, Tapovan, Ram Jhula, Laxman Jhula and scenic destinations around Uttarakhand.",
      icon: Mountain,
    },
    {
      id: 4,
      image: "/inspiration4.png",
      imageAlt: "Hotel and accommodation planning for a Haridwar trip",
      label: "STAY PLANNING",
      title: "Where to Stay in Haridwar?",
      description:
        "Understand different stay options, including hotels, budget rooms, dharamshalas and other accommodation types.",
      icon: BedDouble,
    },
    {
      id: 5,
      image: "/inspiration5.png",
      imageAlt: "Travel destinations for weekend trips from Delhi and North India",
      label: "TRAVEL IDEAS",
      title: "Weekend Getaways from Delhi",
      description:
        "Get inspired by destinations such as Haridwar, Rishikesh, Mussoorie and other places for your next trip.",
      icon: CalendarDays,
    },
  ];

  return (
    <section
      id="travel-inspiration"
      aria-labelledby="travel-inspiration-heading"
      className="relative isolate w-full overflow-hidden bg-[#FFFCF8] py-12 sm:py-14 lg:py-20"
    >
      {/* Background Image */}
      <img
        src="/t.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Background Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[#FFFCF8]/85" />

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-orange-200/30 blur-[100px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1550px] px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">

          <div className="max-w-2xl">

            <div className="mb-3 flex items-center gap-2">
              <span className="h-[3px] w-8 rounded-full bg-[#F97316]" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#EA580C] sm:text-xs">
                EXPLORE • PLAN • TRAVEL
              </span>
            </div>

            <h2
              id="travel-inspiration-heading"
              className="text-2xl font-extrabold leading-tight tracking-tight text-[#10243E] sm:text-3xl lg:text-[40px]"
            >
              Travel Guides & Inspiration
              <span className="text-[#F97316]">.</span>
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Planning a trip to Haridwar for Kumbh 2027? Explore
              destination ideas, popular attractions, nearby places and
              accommodation tips to make your journey easier with RaahiTrip.
            </p>

          </div>

          {/* DESKTOP CTA */}
          <a
            href="#accommodation-options"
            className="group hidden w-fit shrink-0 items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-5 py-3 text-xs font-bold text-[#10243E] shadow-sm transition-all duration-300 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white sm:inline-flex"
          >
            Explore Stay Options

            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

        </div>

        {/* TRAVEL GUIDE CARDS */}
        <div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6 lg:gap-5"
        >

          {guides.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className={`
                  group relative isolate
                  min-h-[245px] overflow-hidden
                  rounded-[20px] bg-[#10243E]
                  shadow-[0_8px_25px_-12px_rgba(15,35,60,0.3)]
                  transition-all duration-500
                  hover:-translate-y-1.5
                  hover:shadow-[0_18px_35px_-12px_rgba(15,35,60,0.35)]
                  sm:min-h-[260px]
                  lg:col-span-2
                  ${item.featured ? "sm:col-span-2 lg:col-span-3 lg:min-h-[290px]" : "lg:min-h-[290px]"}
                `}
              >

                {/* CARD IMAGE */}
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="
                    absolute inset-0 h-full w-full
                    object-cover object-center
                    transition-transform duration-700
                    ease-out group-hover:scale-110
                  "
                />

                {/* DARK GRADIENT */}
                <div
                  className={`
                    absolute inset-0
                    bg-gradient-to-t
                    ${
                      item.featured
                        ? "from-[#071B35]/95 via-[#10243E]/50 to-[#10243E]/10"
                        : "from-[#071B35]/95 via-[#10243E]/35 to-transparent"
                    }
                  `}
                />

                {/* HOVER OVERLAY */}
                <div className="absolute inset-0 bg-orange-500/0 transition-colors duration-500 group-hover:bg-orange-500/10" />

                {/* CATEGORY BADGE */}
                <div className="absolute left-3 top-3 z-10 sm:left-4 sm:top-4">
                  <span className="
                    inline-flex items-center gap-1.5
                    rounded-full border border-white/30
                    bg-white/95 px-3 py-1.5
                    text-[8px] font-extrabold
                    tracking-[0.12em] text-[#10243E]
                    shadow-sm backdrop-blur-md
                    sm:text-[9px]
                  ">
                    <Sparkles size={11} className="text-[#F97316]" />
                    {item.label}
                  </span>
                </div>

                {/* ICON */}
                <div className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md sm:right-4 sm:top-4">
                  <Icon size={17} />
                </div>

                {/* CARD CONTENT */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-4 sm:p-5">

                  <div className="mb-2 flex items-center gap-1.5 text-orange-300">
                    <MapPin size={12} />

                    <span className="text-[8px] font-bold uppercase tracking-wider sm:text-[9px]">
                      {item.featured
                        ? "Plan Your Haridwar Visit"
                        : "Travel with RaahiTrip"}
                    </span>
                  </div>

                  <h3
                    className={`
                      max-w-[360px] font-extrabold leading-tight text-white
                      ${
                        item.featured
                          ? "text-lg sm:text-xl lg:text-2xl"
                          : "text-base sm:text-lg"
                      }
                    `}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-2 max-w-[420px] text-[10px] leading-[1.7] text-white/80 sm:text-xs sm:leading-5">
                    {item.description}
                  </p>

                  {/* BOTTOM ACCENT */}
                  <div className="mt-3 flex items-center gap-2">
                    <span className="h-[3px] w-7 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-12" />

                    <span className="text-[9px] font-bold uppercase tracking-wider text-orange-200 sm:text-[10px]">
                      Travel Inspiration
                    </span>
                  </div>

                </div>

                {/* BOTTOM HOVER ACCENT */}
                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#F97316] transition-all duration-500 group-hover:w-full" />

              </article>
            );
          })}

        </div>

        {/* MOBILE CTA */}
        <a
          href="#accommodation-options"
          className="
            group mt-7 flex w-full
            items-center justify-center gap-2
            rounded-full border border-[#E2E8F0]
            bg-white py-3.5
            text-xs font-bold text-[#10243E]
            shadow-sm transition-all duration-300
            hover:border-[#F97316]
            hover:bg-[#F97316] hover:text-white
            sm:hidden
          "
        >
          Explore Stay Options

          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>

      </div>
    </section>
  );
};

export default TravelInspiration;
