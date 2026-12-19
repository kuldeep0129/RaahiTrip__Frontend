
import {
  ArrowRight,
  MapPin,
  MoveUpRight,
  Sparkles,
  Building2,
  TentTree,
  Waves,
  BedDouble,
} from "lucide-react";

const PopularPackages = () => {
  const stays = [
    {
      id: 1,
      image: "/haridwar_hotel_room.jpg",
      imageAlt:
        "Hotel room accommodation in Haridwar for visitors and pilgrims",
      title: "Hotels in Haridwar",
      location: "Haridwar, Uttarakhand",
      tag: "Hotel Accommodation",
      description:
        "Explore hotel accommodation in Haridwar for families, pilgrims and travellers visiting the holy city.",
      icon: Building2,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-50",
    },
    {
      id: 2,
      image: "/haridwar_dharamshala_dormitory.jpg",
      imageAlt:
        "Dharamshala dormitory accommodation with beds in Haridwar",
      title: "Dharamshalas & Budget Stays",
      location: "Haridwar, Uttarakhand",
      tag: "Budget Friendly",
      description:
        "Discover budget-friendly dharamshalas and accommodation options for pilgrims, families and groups.",
      icon: BedDouble,
      iconColor: "text-orange-600",
      iconBg: "bg-orange-50",
    },
    {
      id: 3,
      image: "/haridwar_riverside_hotel.jpg",
      imageAlt:
        "Riverside hotel accommodation near the Ganga in Haridwar",
      title: "Riverside Stays",
      location: "Haridwar, Uttarakhand",
      tag: "Scenic Stay",
      description:
        "Explore riverside accommodation options and plan a relaxing stay near the Ganga in Haridwar.",
      icon: Waves,
      iconColor: "text-cyan-600",
      iconBg: "bg-cyan-50",
    },
    {
      id: 4,
      image: "/himalaya_glamping_tents.jpg",
      imageAlt:
        "Glamping tents surrounded by the Himalayan natural landscape",
      title: "Tents & Camp Stays",
      location: "Explore camping destinations",
      tag: "Camping Experience",
      description:
        "Explore tent stays and camping experiences for travellers looking for a different kind of getaway.",
      icon: TentTree,
      iconColor: "text-green-600",
      iconBg: "bg-green-50",
    },
  ];

  return (
    <section
      id="accommodation-options"
      aria-labelledby="accommodation-heading"
      className="relative isolate w-full overflow-hidden bg-[#FFFCF8] py-12 sm:py-14 lg:py-20"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-orange-100/50 blur-[100px]" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-blue-100/40 blur-[100px]" />

      <div className="relative z-10 mx-auto w-full max-w-[1550px] px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER */}
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">

          <div className="max-w-2xl">

            <div className="mb-3 flex items-center gap-2">
              <span className="h-[3px] w-8 rounded-full bg-[#F97316]" />

              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#EA580C] sm:text-xs">
                FIND YOUR PERFECT STAY
              </span>
            </div>

            <h2
              id="accommodation-heading"
              className="text-2xl font-extrabold leading-tight tracking-tight text-[#10243E] sm:text-3xl lg:text-[40px]"
            >
              Explore Accommodation Options in Haridwar
              <span className="text-[#F97316]">.</span>
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Discover hotels, budget rooms, dharamshalas and riverside
              stays in Haridwar. Explore accommodation options and plan
              your visit for Kumbh 2027 with RaahiTrip.
            </p>

          </div>

          {/* DESKTOP VIEW ALL */}
          <a
            href="/packages"
            aria-label="Explore all accommodation options"
            className="group hidden shrink-0 items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-xs font-bold text-[#10243E] shadow-sm transition-all duration-300 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white sm:inline-flex"
          >
            Explore All Stays

            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

        </div>

        {/* ACCOMMODATION GRID */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">

          {stays.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.id}
                className="
                  group relative flex min-w-0 flex-col
                  overflow-hidden rounded-[22px]
                  border border-[#E9EDF2]
                  bg-white
                  shadow-[0_8px_28px_-16px_rgba(15,35,60,0.25)]
                  transition-all duration-500
                  hover:-translate-y-2
                  hover:border-orange-200
                  hover:shadow-[0_22px_45px_-18px_rgba(15,35,60,0.28)]
                "
              >

                {/* IMAGE */}
                <div className="relative h-[210px] overflow-hidden sm:h-[220px] xl:h-[200px] 2xl:h-[220px]">

                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="
                      h-full w-full object-cover
                      transition-transform duration-700
                      ease-out group-hover:scale-110
                    "
                  />

                  {/* IMAGE OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071B35]/65 via-[#071B35]/5 to-[#071B35]/10" />

                  {/* CATEGORY BADGE */}
                  <div className="absolute left-3 top-3">
                    <span className="
                      inline-flex items-center gap-1.5
                      rounded-full border border-white/40
                      bg-white/95 px-3 py-2
                      text-[9px] font-extrabold
                      tracking-wide text-[#10243E]
                      shadow-sm backdrop-blur-md sm:text-[10px]
                    ">
                      <Sparkles
                        size={12}
                        className="text-[#F97316]"
                      />
                      {item.tag}
                    </span>
                  </div>

                  {/* IMAGE BOTTOM LABEL */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">

                    <span className="text-[10px] font-bold uppercase tracking-wider text-white sm:text-xs">
                      Explore Stay Options
                    </span>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/20 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-[#F97316] group-hover:text-white">
                      <MoveUpRight size={17} />
                    </span>

                  </div>

                </div>

                {/* CONTENT */}
                <div className="flex flex-1 flex-col p-4 sm:p-5">

                  {/* ICON + TITLE */}
                  <div className="flex items-start gap-3">

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.iconBg}`}
                    >
                      <Icon
                        size={19}
                        className={item.iconColor}
                      />
                    </span>

                    <div className="min-w-0 flex-1">

                      <h3 className="text-base font-extrabold leading-snug tracking-tight text-[#10243E] transition-colors duration-300 group-hover:text-[#EA580C] sm:text-lg">
                        {item.title}
                      </h3>

                      <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-500">
                        <MapPin
                          size={13}
                          className="shrink-0 text-[#F97316]"
                        />
                        <span>{item.location}</span>
                      </div>

                    </div>

                  </div>

                  {/* DESCRIPTION */}
                  <p className="mt-4 min-h-[66px] text-xs leading-[1.8] text-slate-500 sm:text-sm">
                    {item.description}
                  </p>

                  {/* DIVIDER */}
                  <div className="my-4 border-t border-slate-100" />

                  {/* CTA */}
                  <a
                    href="/packages"
                    aria-label={`Explore ${item.title}`}
                    className="
                      mt-auto flex w-full items-center
                      justify-center gap-2
                      rounded-xl bg-[#10243E]
                      px-4 py-3.5
                      text-xs font-bold text-white
                      transition-all duration-300
                      hover:bg-[#F97316]
                    "
                  >
                    Explore Stays

                    <ArrowRight
                      size={15}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>

                </div>

                {/* BOTTOM ACCENT */}
                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-[#F97316] transition-all duration-500 group-hover:w-full" />

              </article>
            );
          })}

        </div>

        {/* MOBILE VIEW ALL */}
        <a
          href="/packages"
          aria-label="View all accommodation options"
          className="
            group mt-7 flex w-full items-center
            justify-center gap-2 rounded-full
            border border-slate-200 bg-white py-3.5
            text-xs font-bold text-[#10243E]
            shadow-sm transition-all duration-300
            hover:border-[#F97316]
            hover:bg-[#F97316] hover:text-white
            sm:hidden
          "
        >
          Explore All Stays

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
