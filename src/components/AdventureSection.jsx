import { useState, useEffect, useRef } from "react";
import { ArrowRight, MapPin } from "lucide-react";

const AdventureSection = () => {
  const cards = [
    {
      image: "/adventure1.png",
    },
    {
      image: "/adventure2.png",
    },
    {
      image: "/adventure3.png",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef(null);

  // Auto-swipe loop
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % cards.length);
    }, 2500);
    return () => clearInterval(timerRef.current);
  }, [isPaused, cards.length]);

  // Compute position/rotation for each card based on its offset from active
  const getCardStyle = (index) => {
    const total = cards.length;
    let offset = index - activeIndex;
    // wrap into range [-1, 0, 1] for 3 cards
    if (offset < -1) offset += total;
    if (offset > 1) offset -= total;

    const isActive = offset === 0;

    // swipe positions
    const translateX = offset * 70; // px slide between cards
    const rotate = offset * 8; // deg tilt
    const scale = isActive ? 1 : 0.88;
    const zIndex = isActive ? 30 : 20;
    const opacity = isActive ? 1 : 0.85;

    return {
      transform: `translateX(${translateX}px) rotate(${rotate}deg) scale(${scale})`,
      zIndex,
      opacity,
      transition: "all 0.7s cubic-bezier(0.25, 1, 0.5, 1)",
    };
  };

  return (
    <section className="w-full">
      <div className="relative h-[250px] w-full max-w-[1400px] overflow-hidden">
        <img
          src="/adventure.png"
          alt="Plan Your Next Adventure"
          className="absolute inset-0 h-full w-full"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/20 to-transparent" />

        {/* Left content */}
        <div className="absolute left-[5%] top-1/2 z-20 -translate-y-1/2">
          <div className="mb-1 flex items-center gap-2">
            <span className="h-[2px] w-7 bg-[#f58232]" />
            <span className="text-[10px] font-bold uppercase tracking-[2px] text-[#f58232]">
              Discover
            </span>
          </div>

          <h2 className="max-w-[300px] text-[25px] font-extrabold leading-[1.05] text-[#173b68] md:text-[32px]">
            Plan Your Next{" "}
            <span className="font-serif italic font-medium text-[#ed7d32]">
              Adventure
            </span>
          </h2>

          <p className="mt-2 max-w-[270px] text-[11px] leading-4 text-[#334155] md:text-[12px]">
            Discover amazing destinations, exciting experiences and exclusive
            travel deals.
          </p>

          <button className="group mt-3 flex items-center gap-2 rounded-full bg-[#f58232] px-5 py-2.5 text-[11px] font-bold text-white shadow-[0_8px_20px_rgba(245,130,50,0.35)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#e96f20]">
            Explore Now
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </div>

        {/* Swipe cards — centered */}
        <div
          className="absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {cards.map((card, index) => {
            const style = getCardStyle(index);
            return (
              <div
                key={index}
                className="absolute h-[145px] w-[105px] rounded-[15px] bg-white p-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.2)] md:h-[165px] md:w-[125px]"
                style={style}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[11px]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />

                  <div className="absolute bottom-2 left-2 right-2">
                    <div className="flex items-center gap-1 text-[8px] text-white/90">
                      <MapPin size={9} />
                      {card.location}
                    </div>

                    <p className="mt-0.5 text-[10px] font-bold leading-tight text-white md:text-[11px]">
                      {card.title}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="absolute bottom-3 right-5 z-10 hidden rounded-full bg-white/70 px-3 py-1 text-[9px] font-semibold text-[#173b68] backdrop-blur-sm md:block">
          Travel • Explore • Experience
        </div>
      </div>
    </section>
  );
};

export default AdventureSection;
