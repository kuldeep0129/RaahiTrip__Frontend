import { ArrowRight } from "lucide-react";

const TravelInspiration = () => {
  const destinations = [
    {
      image: "/inspiration1.png",
      label: "TRAVEL INSPIRATION",
      title: "Travel Beyond Limits",
      description: "Discover amazing places and inspiring journeys.",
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
    <section className="relative overflow-hidden py-8">
      {/* ✅ Background Image (object-cover se distortion fix) */}
      <img
        src="/t.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full 
         object-center"
      />

      {/* ✅ Soft overlay */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-white/70" />

      {/* Content */}
      <div className="relative   z-10 w-full px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-6  flex w-full flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-start gap-3 ">
            <div>
              <h2 className="text-2xl -mt-20   font-extrabold leading-tight tracking-tight text-[#062b5c] md:text-3xl">
                Travel Inspiration
              </h2>
              <p className="mt-1 text-[11px] font-medium text-slate-600 md:text-sm">
                Tips, guides and travel stories for your next journey
              </p>
            </div>
          </div>

          <button className="group mt-2 hidden items-center gap-2 self-end rounded-full border border-[#dbe4ef] bg-white px-5 py-2.5 text-xs font-bold text-[#062b5c] shadow-md transition-all duration-300 hover:border-orange-400 hover:bg-orange-500 hover:text-white sm:flex">
            Explore Travel Guides
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>

        {/* Cards */}
        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {destinations.map((item, index) => (
            <div
              key={index}
              className="group relative h-[175px] cursor-pointer overflow-hidden rounded-xl bg-white shadow-[0_5px_20px_rgba(6,43,92,0.15)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(6,43,92,0.22)]"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 z-0 h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#021a38]/95 via-[#062b5c]/20 to-transparent" />
              <div className="absolute left-3 top-3 z-20">
                <span className="rounded-full bg-white/95 px-2.5 py-1 text-[7px] font-extrabold tracking-[0.08em] text-[#062b5c] shadow-sm backdrop-blur-md md:text-[8px]">
                  {item.label}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 z-20 p-3">
                {item.intro ? (
                  <>
                    <h3 className="text-sm font-extrabold leading-5 text-white md:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[9px] font-medium leading-3.5 text-white/80 md:text-[10px]">
                      {item.description}
                    </p>
                    <div className="mt-2 flex items-center gap-1.5 text-[8px] font-bold text-orange-300 md:text-[9px]">
                      Explore Stories
                      <ArrowRight
                        size={11}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="text-[10px] font-extrabold leading-4 text-white md:text-xs">
                      {item.title}
                    </h3>
                    <div className="mt-2 h-[2px] w-5 rounded-full bg-orange-400 transition-all duration-500 group-hover:w-10" />
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile CTA */}
        <button className="group mt-5 flex w-full items-center justify-center gap-2 rounded-full border border-[#dbe4ef] bg-white py-3 text-xs font-bold text-[#062b5c] shadow-md transition-all duration-300 hover:border-orange-400 hover:bg-orange-500 hover:text-white sm:hidden">
          Explore Travel Guides
          <ArrowRight
            size={14}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>
      </div>
    </section>
  );
};

export default TravelInspiration;
