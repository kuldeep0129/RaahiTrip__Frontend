
import { ArrowRight, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const AdventureSection = () => {
  const cards = [
    {
      image: "/adventure1.png",
      location: "Haridwar",
      title: "Riverside Stay",
    },
    {
      image: "/adventure2.png",
      location: "Manali",
      title: "Mountain Retreat",
    },
    {
      image: "/adventure3.png",
      location: "Ayodhya",
      title: "Spiritual Journey",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  // Auto Swipe
  useEffect(() => {
    if (isPaused) return;

    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
    }, 2500);

    return () => clearInterval(timerRef.current);
  }, [isPaused, cards.length]);

  // Card Position
  const getCardStyle = (index) => {
    const total = cards.length;
    let offset = index - activeIndex;

    if (offset < -1) offset += total;
    if (offset > 1) offset -= total;

    const isActive = offset === 0;

    return {
      transform: `translateX(${offset * 70}px) rotate(${offset * 8}deg) scale(${isActive ? 1 : 0.88})`,
      zIndex: isActive ? 30 : 20,
      opacity: isActive ? 1 : 0.85,
      transition: "all 0.7s cubic-bezier(0.25, 1, 0.5, 1)",
    };
  };

  return (
    <section className="relative w-full max-w-none overflow-hidden">

      {/* Full Width Banner */}
      <div className="relative h-[280px] w-full overflow-hidden sm:h-[300px] md:h-[340px] lg:h-[380px]">

        {/* Background Image */}
        <img
          src="/adventure.png"
          alt="Plan Your Next Adventure"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Background Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/55 to-transparent" />

        {/* Left Content */}
        <div className="absolute left-[5%] top-1/2 z-20 -translate-y-1/2 sm:left-[7%] lg:left-[9%]">

          <div className="mb-2 flex items-center gap-2">
            <span className="h-[3px] w-8 rounded-full bg-[#f58232]" />

            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#f58232] sm:text-xs">
              Discover
            </span>
          </div>

          <h2 className="max-w-[300px] text-[26px] font-extrabold leading-[1.08] text-[#173b68] sm:text-[32px] md:max-w-[380px] md:text-[40px] lg:text-[46px]">
            Plan Your Next{" "}
            <span className="font-serif italic font-medium text-[#ed7d32]">
              Adventure
            </span>
          </h2>

          <p className="mt-3 max-w-[270px] text-[11px] leading-5 text-[#334155] sm:max-w-[320px] sm:text-sm">
            Discover amazing destinations, exciting experiences and exclusive
            travel deals.
          </p>

          <button
            type="button"
            className="group mt-4 flex items-center gap-2 rounded-full bg-[#f58232] px-5 py-2.5 text-[11px] font-bold text-white shadow-[0_8px_20px_rgba(245,130,50,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#e96f20] sm:px-6 sm:py-3 sm:text-xs"
          >
            Explore Now

            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>

        {/* Swipe Cards */}
        <div
          className="absolute left-[78%] top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:left-[76%] md:left-[75%] lg:left-[78%]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {cards.map((card, index) => {
            const style = getCardStyle(index);

            return (
              <div
                key={index}
                className="absolute h-[140px] w-[100px] rounded-[15px] bg-white p-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.2)] sm:h-[155px] sm:w-[115px] md:h-[175px] md:w-[130px] lg:h-[190px] lg:w-[145px]"
                style={style}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[11px]">

                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />

                  <div className="absolute bottom-2 left-2 right-2">

                    <div className="flex items-center gap-1 text-[8px] text-white/90 sm:text-[9px]">
                      <MapPin size={10} />
                      {card.location}
                    </div>

                    <p className="mt-1 text-[10px] font-bold leading-tight text-white sm:text-xs">
                      {card.title}
                    </p>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Label */}
        <div className="absolute bottom-4 right-5 z-10 hidden rounded-full bg-white/75 px-4 py-2 text-[10px] font-semibold text-[#173b68] shadow-sm backdrop-blur-md md:block lg:right-10">
          Travel • Explore • Experience
        </div>

      </div>
    </section>
  );
};

export default AdventureSection;
