
import {
  ArrowRight,
  Heart,
  MapPin,
  MoveUpRight,
} from "lucide-react";
import { useState } from "react";

const DestinationsSection = () => {
  const [favorites, setFavorites] = useState([]);

  const destinations = [
    {
      image: "/haridwar_ganga_ghat_view.png",
      alt: "Ganga Ghat view at Har Ki Pauri in Haridwar Uttarakhand",
      location: "Haridwar, Uttarakhand",
      title: "Haridwar",
      subtitle: "Spiritual Journeys Along the Ganga",
      tag: "KUMBH 2027 DESTINATION",
    },
    {
      image: "/ayodhya_temple_view_stay.png",
      alt: "Temple architecture and accommodation surroundings in Ayodhya Uttar Pradesh",
      location: "Ayodhya, Uttar Pradesh",
      title: "Ayodhya",
      subtitle: "Explore India's Sacred Heritage",
      tag: "SPIRITUAL GETAWAY",
    },
    {
      image: "/manali_mountain_hotel.png",
      alt: "Mountain hotel surrounded by scenic Himalayan landscapes in Manali",
      location: "Manali, Himachal Pradesh",
      title: "Manali",
      subtitle: "Escape to the Himalayan Mountains",
      tag: "MOUNTAIN RETREAT",
    },
    {
      image: "/pexels-pixabay-219998.jpg",
      alt: "Tropical beach with palm trees during a beautiful coastal sunset",
      location: "Goa, India",
      title: "Goa",
      subtitle: "Discover Beaches and Coastal Escapes",
      tag: "BEACH GETAWAY",
    },
  ];

  const toggleFavorite = (title) => {
    setFavorites((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  };

  return (
    <section
      id="destinations"
      aria-labelledby="destinations-heading"
      className="relative isolate w-full overflow-hidden bg-[#F8FAFC] py-12 sm:py-14 lg:py-20"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-orange-100/50 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-blue-100/60 blur-[100px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1450px] px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER */}
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">

          <div className="max-w-2xl">

            <div className="mb-3 flex items-center gap-2">
              <span className="h-[3px] w-8 rounded-full bg-orange-500" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-orange-600 sm:text-xs">
                EXPLORE POPULAR PLACES IN INDIA
              </span>
            </div>

            <h2
              id="destinations-heading"
              className="text-2xl font-extrabold leading-tight tracking-tight text-[#10243E] sm:text-3xl lg:text-[40px]"
            >
              Explore Popular
              <span className="text-orange-500"> Destinations.</span>
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
    Explore India's top destinations, from sacred cities
like Haridwar and Ayodhya to scenic Manali and Goa.
Discover your next journey with RaahiTrip.
            </p>

          </div>

          {/* DESKTOP CTA */}
          <a
            href="#travel-inspiration"
            className="group hidden shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-[#10243E] shadow-sm transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white sm:inline-flex"
          >
            Explore Travel Guides

            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

        </div>

        {/* DESTINATION GRID */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">

          {destinations.map((item, index) => {
            const isFavorite = favorites.includes(item.title);

            return (
              <article
                key={item.title}
                className="
                  destination-card group relative isolate
                  h-[290px] overflow-hidden rounded-[22px]
                  border border-white/70 bg-[#10243E]
                  shadow-[0_10px_35px_-15px_rgba(15,35,60,0.35)]
                  transition-[transform,box-shadow,border-color]
                  duration-500 ease-out
                  hover:-translate-y-2
                  hover:border-orange-200
                  hover:shadow-[0_24px_50px_-18px_rgba(15,35,60,0.4)]
                  sm:h-[320px]
                  lg:h-[340px]
                  xl:h-[360px]
                "
                style={{
                  animationDelay: `${index * 120}ms`,
                }}
              >

                {/* DESTINATION IMAGE */}
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="
                    destination-image absolute inset-0
                    h-full w-full object-cover object-center
                    transition-transform duration-[900ms]
                    ease-out group-hover:scale-[1.06]
                  "
                />

                {/* PROFESSIONAL GRADIENT OVERLAY */}
                <div className="
                  pointer-events-none absolute inset-0
                  bg-gradient-to-t
                  from-[#06182E]/95
                  via-[#06182E]/35
                  to-[#06182E]/10
                  transition-opacity duration-500
                  group-hover:opacity-95
                " />

                {/* SUBTLE HOVER LIGHT */}
                <div className="
                  pointer-events-none absolute inset-0
                  bg-gradient-to-br from-white/10
                  via-transparent to-transparent
                  opacity-0 transition-opacity duration-700
                  group-hover:opacity-100
                " />

                {/* TOP BADGE */}
                <div className="absolute left-4 top-4 z-10 sm:left-5 sm:top-5">
                  <span className="
                    inline-flex items-center gap-1.5
                    rounded-full border border-white/30
                    bg-[#10243E]/55 px-3 py-2
                    text-[8px] font-extrabold
                    tracking-[0.12em] text-white
                    backdrop-blur-md sm:text-[9px]
                  ">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                    {item.tag}
                  </span>
                </div>

                {/* FAVORITE BUTTON */}
                <button
                  type="button"
                  aria-label={
                    isFavorite
                      ? `Remove ${item.title} from favourites`
                      : `Add ${item.title} to favourites`
                  }
                  aria-pressed={isFavorite}
                  onClick={() => toggleFavorite(item.title)}
                  className={`
                    absolute right-4 top-4 z-20
                    flex h-10 w-10 items-center justify-center
                    rounded-full border border-white/30
                    backdrop-blur-md
                    transition-all duration-300
                    hover:scale-110
                    sm:right-5 sm:top-5
                    ${
                      isFavorite
                        ? "bg-orange-500 text-white"
                        : "bg-[#10243E]/45 text-white hover:border-orange-400 hover:bg-orange-500"
                    }
                  `}
                >
                  <Heart
                    size={17}
                    className={isFavorite ? "fill-current" : ""}
                  />
                </button>

                {/* BOTTOM CONTENT */}
                <div className="
                  absolute inset-x-0 bottom-0 z-10
                  p-5 sm:p-6
                ">

                  {/* LOCATION */}
                  <div className="
                    mb-2 flex items-center gap-1.5
                    text-white/85 transition-transform
                    duration-500 group-hover:-translate-y-1
                  ">
                    <MapPin size={14} className="shrink-0 text-orange-400" />

                    <span className="text-[11px] font-semibold tracking-wide sm:text-xs">
                      {item.location}
                    </span>
                  </div>

                  {/* TITLE + EXPLORE ICON */}
                  <div className="flex items-end justify-between gap-3">

                    <div className="min-w-0">

                      <h3 className="
                        text-2xl font-extrabold tracking-tight
                        text-white transition-colors duration-300
                        group-hover:text-orange-300
                        sm:text-[28px]
                      ">
                        {item.title}
                      </h3>

                      <p className="
                        mt-1 text-[11px] font-medium
                        leading-5 text-white/75 sm:text-xs
                      ">
                        {item.subtitle}
                      </p>

                    </div>

                    {/* EXPLORE ICON */}
                    <div className="
                      flex h-11 w-11 shrink-0
                      items-center justify-center
                      rounded-full border border-white/40
                      bg-white/15 text-white backdrop-blur-md
                      transition-all duration-500
                      group-hover:rotate-45
                      group-hover:border-orange-500
                      group-hover:bg-orange-500
                    ">
                      <MoveUpRight size={19} />
                    </div>

                  </div>

                  {/* BOTTOM ACCENT */}
                  <div className="
                    mt-4 h-[3px] w-9 rounded-full
                    bg-orange-500 transition-all
                    duration-700 ease-out
                    group-hover:w-full
                  " />

                </div>

              </article>
            );
          })}

        </div>

        {/* MOBILE CTA */}
        <a
          href="#travel-inspiration"
          className="
            group mt-7 flex w-full items-center
            justify-center gap-2 rounded-full
            border border-slate-200 bg-white py-3.5
            text-xs font-bold text-[#10243E]
            shadow-sm transition-all duration-300
            hover:border-orange-500 hover:bg-orange-500
            hover:text-white sm:hidden
          "
        >
          Explore Travel Guides

          <ArrowRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>

      </div>

      {/* ENTRANCE ANIMATION */}
      <style>{`
        @keyframes destinationReveal {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .destination-card {
          animation: destinationReveal 700ms cubic-bezier(0.2, 0.7, 0.2, 1) both;
        }

        @media (prefers-reduced-motion: reduce) {
          .destination-card {
            animation: none !important;
            transition: none !important;
          }

          .destination-image {
            transition: none !important;
          }
        }
      `}</style>

    </section>
  );
};

export default DestinationsSection;
