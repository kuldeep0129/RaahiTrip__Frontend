
import { ArrowRight, Compass, Sparkles } from "lucide-react";

const TravelInspiration = () => {
  const destinations = [
    {
      image: "/inspiration1.png",
      label: "TRAVEL INSPIRATION",
      title: "Travel Beyond Limits",
      description:
        "Discover amazing places and inspiring journeys for your next adventure.",
      intro: true,
    },
    {
      image: "/inspiration2.png",
      label: "INDIA",
      title: "Top 10 Places to Visit in India",
    },
    {
      image: "/inspiration3.png",
      label: "HONEYMOON",
      title: "Best Honeymoon Destinations",
    },
    {
      image: "/inspiration4.png",
      label: "WEEKEND",
      title: "Weekend Getaways from Delhi",
    },
    {
      image: "/inspiration5.png",
      label: "GOA",
      title: "Complete Goa Travel Guide",
    },
  ];

  return (
    <section className="relative isolate w-full overflow-hidden bg-[#FFFCF8] py-10 sm:py-12 lg:py-16">

      {/* Background Image */}
      <img
        src="/t.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Background Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[#FFFCF8]/80" />

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-orange-200/30 blur-[100px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1550px] px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div className="mb-7 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-[3px] w-8 rounded-full bg-[#F97316]" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#EA580C] sm:text-xs">
                Explore & Discover
              </span>
            </div>

            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#10243E] sm:text-3xl lg:text-[38px]">
              Travel Inspiration
              <span className="text-[#F97316]">.</span>
            </h2>

            <p className="mt-2 max-w-lg text-xs leading-5 text-slate-600 sm:text-sm">
              Discover travel tips, destination guides and inspiring stories
              to plan your next unforgettable journey.
            </p>
          </div>

          {/* Desktop CTA */}
          <a
            href="#travel-guides"
            className="group hidden w-fit shrink-0 items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-5 py-3 text-xs font-bold text-[#10243E] shadow-sm transition-all duration-300 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white sm:inline-flex"
          >
            Explore Travel Guides

            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* DESTINATION CARDS */}
        <div
          id="travel-guides"
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 lg:gap-5"
        >
          {destinations.map((item, index) => (
            <article
              key={item.title}
              className={`
                group relative isolate
                h-[190px] overflow-hidden
                rounded-2xl bg-[#10243E]
                shadow-[0_8px_25px_-12px_rgba(15,35,60,0.3)]
                transition-all duration-500
                hover:-translate-y-1.5
                hover:shadow-[0_18px_35px_-12px_rgba(15,35,60,0.35)]
                sm:h-[220px]
                lg:h-[250px]
                xl:h-[270px]
                ${item.intro ? "border border-orange-300/50" : ""}
              `}
            >

              {/* Card Image */}
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="
                  absolute inset-0 h-full w-full
                  object-cover object-center
                  transition-transform duration-700
                  ease-out group-hover:scale-110
                "
              />

              {/* Dark Gradient */}
              <div className={`
                absolute inset-0
                bg-gradient-to-t
                ${item.intro
                  ? "from-[#071B35]/95 via-[#10243E]/45 to-[#10243E]/10"
                  : "from-[#071B35]/95 via-[#10243E]/30 to-transparent"
                }
              `} />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-orange-500/0 transition-colors duration-500 group-hover:bg-orange-500/10" />

              {/* Category Badge */}
              <div className="absolute left-3 top-3 z-10 sm:left-4 sm:top-4">
                <span className="
                  inline-flex items-center
                  rounded-full border border-white/30
                  bg-white/95 px-2.5 py-1
                  text-[7px] font-extrabold
                  tracking-[0.12em] text-[#10243E]
                  shadow-sm backdrop-blur-md
                  sm:px-3 sm:text-[9px]
                ">
                  {item.label}
                </span>
              </div>

              {/* Intro Icon */}
              {item.intro && (
                <div className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md sm:right-4 sm:top-4">
                  <Compass size={16} />
                </div>
              )}

              {/* Card Content */}
              <div className="absolute bottom-0 left-0 right-0 z-10 p-3 sm:p-4 lg:p-4">

                {item.intro ? (
                  <>
                    <div className="mb-2 flex items-center gap-1.5 text-orange-300">
                      <Sparkles size={12} />

                      <span className="text-[8px] font-bold uppercase tracking-wider sm:text-[9px]">
                        Find Your Next Adventure
                      </span>
                    </div>

                    <h3 className="max-w-[220px] text-base font-extrabold leading-tight text-white sm:text-lg lg:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-1.5 max-w-[240px] text-[9px] leading-[1.5] text-white/80 sm:text-[11px] sm:leading-5">
                      {item.description}
                    </p>

                    <div className="mt-3 inline-flex items-center gap-1.5 text-[9px] font-bold text-orange-300 sm:text-[10px]">
                      Explore Stories

                      <ArrowRight
                        size={13}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="text-xs font-extrabold leading-[1.4] text-white sm:text-sm lg:text-base">
                      {item.title}
                    </h3>

                    <div className="mt-2.5 flex items-center gap-2">
                      <span className="h-[3px] w-6 rounded-full bg-[#F97316] transition-all duration-500 group-hover:w-12" />

                      <span className="text-[8px] font-semibold uppercase tracking-wider text-white/70 sm:text-[9px]">
                        Explore Guide
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#F97316] transition-all duration-500 group-hover:w-full" />

            </article>
          ))}
        </div>

        {/* MOBILE CTA */}
        <a
          href="#travel-guides"
          className="
            group mt-6 flex w-full
            items-center justify-center gap-2
            rounded-full border border-[#E2E8F0]
            bg-white py-3
            text-xs font-bold text-[#10243E]
            shadow-sm transition-all duration-300
            hover:border-[#F97316]
            hover:bg-[#F97316] hover:text-white
            sm:hidden
          "
        >
          Explore Travel Guides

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
