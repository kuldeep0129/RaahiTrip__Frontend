
import { ArrowRight, Heart, MapPin, MoveUpRight } from "lucide-react";

const DestinationsSection = () => {
  const destinations = [
    {
      image: "/manali_camping_tent.jpg",
      location: "Uttar Pradesh",
      title: "Taj Mahal",
      subtitle: "India's Timeless Beauty",
      tag: "CULTURAL ESCAPE",
    },
    {
      image: "/manali_mountain_hotel.jpg",
      location: "Himachal Pradesh",
      title: "Manali",
      subtitle: "Discover the Mountain Magic",
      tag: "MOUNTAIN RETREAT",
    },
    {
      image: "/manali_snow_cottage.jpg",
      location: "Goa, India",
      title: "Goa",
      subtitle: "Sun, Sand & Endless Fun",
      tag: "BEACH PARADISE",
    },
    {
      image: "/manali_wooden_room.jpg",
      location: "France",
      title: "Paris",
      subtitle: "Experience the City of Love",
      tag: "EUROPE ESCAPE",
    },
  ];

  return (
    <section
      id="destinations"
      className="relative w-full overflow-hidden bg-[#F8FAFC] py-12 sm:py-14 lg:py-16"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-orange-100/50 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-blue-100/60 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-[1450px] px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-[3px] w-8 rounded-full bg-orange-500" />
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-orange-600">
                Explore The World
              </span>
            </div>

            <h2 className="text-2xl font-extrabold tracking-tight text-[#10243E] sm:text-3xl lg:text-[40px]">
              Popular <span className="text-orange-500">Destinations</span>
            </h2>

            <p className="mt-2 max-w-lg text-xs leading-6 text-slate-500 sm:text-sm">
              From breathtaking mountains to beautiful beaches, discover
              destinations that make every journey unforgettable.
            </p>
          </div>

          <button
            type="button"
            className="group hidden shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-[#10243E] shadow-sm transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white sm:flex"
          >
            View All Destinations
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>

        {/* Destination Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-5">

          {destinations.map((item, index) => (
            <article
              key={item.title}
              className="group relative isolate h-[260px] cursor-pointer overflow-hidden rounded-[22px] bg-[#10243E] shadow-[0_10px_30px_-15px_rgba(15,35,60,0.35)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_22px_45px_-15px_rgba(15,35,60,0.35)] sm:h-[280px] lg:h-[320px]"
              style={{
                animation: `destinationReveal 0.7s ease-out ${index * 120}ms both`,
              }}
            >

              {/* Destination Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07182D]/95 via-[#07182D]/20 to-[#07182D]/10 transition-all duration-500 group-hover:from-[#07182D]/90" />

              {/* Top Tag */}
              <div className="absolute left-4 top-4 z-10">
                <span className="rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-[9px] font-extrabold tracking-[0.12em] text-white shadow-sm backdrop-blur-md">
                  {item.tag}
                </span>
              </div>

              {/* Favorite Button */}
              <button
                type="button"
                aria-label={`Add ${item.title} to favourites`}
                onClick={(e) => e.stopPropagation()}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-orange-500 hover:bg-orange-500"
              >
                <Heart size={17} />
              </button>

              {/* Bottom Content */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">

                <div className="mb-2 flex items-center gap-1.5 text-white/85">
                  <MapPin size={13} className="text-orange-400" />
                  <span className="text-[11px] font-semibold tracking-wide">
                    {item.location}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-2">

                  <div>
                    <h3 className="text-2xl font-extrabold tracking-tight text-white transition-colors duration-300 group-hover:text-orange-300 sm:text-[26px]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-[11px] font-medium text-white/75 sm:text-xs">
                      {item.subtitle}
                    </p>
                  </div>

                  {/* Explore Icon */}
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:border-orange-500 group-hover:bg-orange-500">
                    <MoveUpRight size={19} />
                  </div>

                </div>

                {/* Bottom Hover Line */}
                <div className="mt-4 h-[2px] w-8 rounded-full bg-orange-500 transition-all duration-500 group-hover:w-full" />

              </div>
            </article>
          ))}

        </div>

        {/* Mobile View All */}
        <button
          type="button"
          className="group mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white py-3 text-xs font-bold text-[#10243E] shadow-sm transition-all duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-white sm:hidden"
        >
          View All Destinations
          <ArrowRight
            size={15}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>

      </div>

      {/* Entrance Animation */}
      <style>{`
        @keyframes destinationReveal {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          article {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default DestinationsSection;
