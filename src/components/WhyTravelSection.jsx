
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Headset,
  Plane,
  Quote,
  ShieldCheck,
  Star,
  UserRound,
  Users,
} from "lucide-react";

import { useEffect, useRef, useState } from "react";

const WhyTravelSection = () => {
  const scrollerRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const benefits = [
    { title: "Best Price Guarantee", icon: ShieldCheck },
    { title: "Handpicked Packages", icon: BriefcaseBusiness },
    { title: "Easy Booking Process", icon: CalendarCheck },
    { title: "24/7 Customer Support", icon: Headset },
  ];

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Family Traveller",
      image: "/traveller1.png",
      text: "Everything was perfectly managed. Our Kashmir trip was smooth and memorable.",
      rating: 5,
      type: "family",
    },
    {
      name: "Priya Verma",
      role: "Couple Traveller",
      image: "/traveller2.png",
      text: "Amazing experience! The package was affordable and the support was excellent.",
      rating: 5,
      type: "couple",
    },
    {
      name: "Rohit Kumar",
      role: "Solo Traveller",
      image: "/traveller3.png",
      text: "Great service and beautiful destinations. I would definitely book again.",
      rating: 5,
      type: "solo",
    },
  ];

  // Manual slider navigation
  const scrollByCard = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;

    const card = el.querySelector("[data-card]");
    if (!card) return;

    const amount = card.offsetWidth + 16;
    const maxScroll = el.scrollWidth - el.clientWidth;

    if (direction === "right" && el.scrollLeft >= maxScroll - 10) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction === "left" && el.scrollLeft <= 10) {
      el.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      el.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth",
      });
    }
  };

  // Auto scroll
  useEffect(() => {
    if (isPaused) return;

    const el = scrollerRef.current;
    if (!el) return;

    const autoScroll = setInterval(() => {
      const card = el.querySelector("[data-card]");
      if (!card) return;

      const maxScroll = el.scrollWidth - el.clientWidth;

      // No overflow, nothing to scroll
      if (maxScroll <= 5) return;

      const amount = card.offsetWidth + 16;

      if (el.scrollLeft >= maxScroll - 10) {
        el.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        el.scrollBy({
          left: amount,
          behavior: "smooth",
        });
      }
    }, 3500);

    return () => clearInterval(autoScroll);
  }, [isPaused]);

  // Update active indicator
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const updateIndicator = () => {
      const cards = Array.from(
        el.querySelectorAll("[data-card]")
      );

      if (!cards.length) return;

      const current = cards.reduce(
        (closest, card, index) => {
          const distance = Math.abs(
            card.offsetLeft - el.scrollLeft
          );

          return distance < closest.distance
            ? { index, distance }
            : closest;
        },
        { index: 0, distance: Infinity }
      );

      setActiveIndex(current.index);
    };

    el.addEventListener("scroll", updateIndicator);

    return () => {
      el.removeEventListener("scroll", updateIndicator);
    };
  }, []);

  return (
    <section
      className="
        relative isolate w-full overflow-hidden
        bg-[#FFFCF8]
      "
    >
      {/* FULL SECTION BACKGROUND */}

      <img
        src="/testimonial-section-bg.png"
        alt=""
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          z-0 h-full w-full
          object-cover object-center
        "
      />

      <div
        className="
          pointer-events-none absolute inset-0
          z-0 bg-[#FFFCF8]/85
        "
      />

      <div
        className="
          pointer-events-none absolute right-0 top-0
          z-0 h-64 w-64 rounded-full
          bg-orange-100/40 blur-3xl
        "
      />

      {/* MAIN CONTAINER */}

      <div
        className="
          relative z-10 mx-auto w-full
          max-w-[1550px]
          px-4 py-6
          sm:px-6 sm:py-8
          lg:px-8 lg:py-6
          xl:px-10
        "
      >
        <div
          className="
            grid grid-cols-1 items-center
            gap-7
            lg:grid-cols-[0.85fr_1.65fr]
            lg:gap-7
            xl:grid-cols-[0.85fr_1.75fr]
            xl:gap-8
          "
        >

          {/* ===================================
              LEFT WHY TRAVEL CARD
          ==================================== */}

          <div
            className="
              group relative isolate
              flex min-h-[480px]
              flex-col overflow-hidden
              rounded-[24px]
              bg-[#10243E]
              shadow-[0_15px_40px_-20px_rgba(15,35,60,0.4)]
              sm:min-h-[465px]
              lg:min-h-[450px]
              xl:min-h-[460px]
            "
          >

            {/* Card Background Image */}

            <img
              src="/Testimonial-card1.png"
              alt="Mountain travel landscape"
              className="
                absolute inset-0 z-0
                h-full w-full
                object-cover object-center
                transition-transform duration-700
                group-hover:scale-[1.03]
              "
            />

            {/* Dark Overlay */}

            <div
              className="
                absolute inset-0 z-10
                bg-gradient-to-r
                from-[#08182F]/95
                via-[#10243E]/80
                to-[#10243E]/35
              "
            />

            <div
              className="
                absolute inset-0 z-10
                bg-gradient-to-b
                from-[#08182F]/30
                via-transparent
                to-[#08182F]/60
              "
            />

            {/* LEFT CONTENT */}

            <div
              className="
                relative z-20 flex flex-1
                flex-col justify-start
                p-6
                sm:p-7
                lg:p-6
                xl:p-7
              "
            >

              {/* Label */}

              <div
                className="
                  mb-3 flex w-fit items-center gap-2
                  rounded-full
                  border border-orange-400/50
                  bg-white/10
                  px-3 py-1.5
                  backdrop-blur-md
                "
              >
                <Plane
                  size={15}
                  className="text-orange-400"
                />

                <span
                  className="
                    text-[10px] font-bold uppercase
                    tracking-[0.16em]
                    text-orange-300
                  "
                >
                  Travel Better
                </span>
              </div>

              {/* Heading */}

              <h2
                className="
                  text-[30px] font-extrabold
                  leading-[1.08] tracking-tight
                  text-white
                  sm:text-4xl
                  lg:text-[30px]
                  xl:text-[36px]
                "
              >
                Why Travel With

                <span className="mt-1 block text-[#FB923C]">
                  RaahiTrip?
                </span>
              </h2>

              {/* Description */}

              <p
                className="
                  mt-2 max-w-sm
                  text-xs leading-5
                  text-white/85
                  sm:text-sm
                "
              >
                Discover unforgettable journeys with
                trusted service and handpicked destinations.
              </p>

              {/* Benefits */}

              <div className="mt-4 grid grid-cols-1 gap-2">

                {benefits.map((benefit) => {
                  const Icon = benefit.icon;

                  return (
                    <div
                      key={benefit.title}
                      className="
                        flex items-center gap-3
                        border-b border-white/15
                        pb-2.5
                        last:border-0
                      "
                    >
                      <div
                        className="
                          flex h-8 w-8 shrink-0
                          items-center justify-center
                          rounded-full
                          bg-[#F97316]
                          text-white
                          shadow-md shadow-orange-900/20
                        "
                      >
                        <Icon size={16} />
                      </div>

                      <span
                        className="
                          text-xs font-semibold
                          text-white
                          sm:text-sm
                        "
                      >
                        {benefit.title}
                      </span>
                    </div>
                  );
                })}

              </div>

              {/* Learn More Button */}

              <button
                type="button"
                className="
                  mt-4 flex w-fit shrink-0
                  items-center gap-3
                  rounded-full
                  bg-[#F97316]
                  py-2 pl-5 pr-2
                  text-xs font-bold text-white
                  shadow-lg shadow-orange-900/20
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:bg-[#EA580C]
                "
              >
                Learn More

                <span
                  className="
                    flex h-7 w-7 items-center
                    justify-center rounded-full
                    bg-white text-[#F97316]
                  "
                >
                  <ArrowRight size={16} />
                </span>
              </button>

            </div>
          </div>


          {/* ===================================
              RIGHT TESTIMONIAL SECTION
          ==================================== */}

          <div className="flex min-w-0 flex-col justify-center">

            {/* HEADER */}

            <div
              className="
                mb-5 flex items-end
                justify-between gap-3
              "
            >
              <div className="min-w-0">

                <div className="mb-2 flex items-center gap-2">
                  <span
                    className="
                      h-[3px] w-9 rounded-full
                      bg-[#F97316]
                    "
                  />

                  <p
                    className="
                      text-[10px] font-bold uppercase
                      tracking-[0.2em]
                      text-[#EA580C]
                      sm:text-xs
                    "
                  >
                    Happy Travellers
                  </p>
                </div>

                <h2
                  className="
                    text-2xl font-extrabold
                    leading-tight tracking-tight
                    text-[#10243E]
                    sm:text-3xl
                    xl:text-[36px]
                  "
                >
                  What Our Travellers Say
                </h2>

                <p
                  className="
                    mt-1.5 text-xs
                    text-[#64748B]
                    sm:text-sm
                  "
                >
                  Real experiences. Happy travellers.
                  Trusted by thousands.
                </p>

              </div>

              {/* PREVIOUS / NEXT */}

              <div className="flex shrink-0 gap-2">

                <button
                  type="button"
                  aria-label="Previous review"
                  onClick={() => scrollByCard("left")}
                  className="
                    flex h-9 w-9 items-center
                    justify-center rounded-full
                    border border-gray-200
                    bg-white text-gray-600
                    shadow-sm transition
                    hover:border-orange-400
                    hover:text-orange-500
                    sm:h-10 sm:w-10
                  "
                >
                  <ChevronLeft size={19} />
                </button>

                <button
                  type="button"
                  aria-label="Next review"
                  onClick={() => scrollByCard("right")}
                  className="
                    flex h-9 w-9 items-center
                    justify-center rounded-full
                    bg-[#F97316] text-white
                    shadow-md shadow-orange-200
                    transition hover:bg-[#EA580C]
                    sm:h-10 sm:w-10
                  "
                >
                  <ChevronRight size={19} />
                </button>

              </div>
            </div>


            {/* TESTIMONIAL SLIDER */}

            <div
              ref={scrollerRef}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={() => setIsPaused(true)}
              onTouchEnd={() => setIsPaused(false)}
              className="
                flex snap-x snap-mandatory
                gap-4 overflow-x-auto
                pb-3 scroll-smooth
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              "
            >

              {testimonials.map((review) => (
                <article
                  key={review.name}
                  data-card
                  className="
                    group relative flex
                    h-[215px]
                    w-[min(84vw,300px)]
                    shrink-0 snap-start
                    flex-col overflow-hidden
                    rounded-[20px]
                    border border-orange-100
                    bg-white/95 p-4
                    shadow-[0_8px_30px_-18px_rgba(15,35,60,0.3)]
                    transition duration-300
                    hover:-translate-y-1
                    hover:shadow-lg
                    sm:w-[290px]
                    lg:w-[min(320px,calc((100%-32px)/3))]
                  "
                >

                  {/* Card Top Decoration */}

                  <div
                    className="
                      absolute inset-x-0 top-0
                      h-20 bg-gradient-to-b
                      from-[#FFF5EA] to-transparent
                    "
                  />

                  <Quote
                    size={30}
                    fill="currentColor"
                    className="
                      absolute right-4 top-4
                      text-orange-100
                    "
                  />

                  {/* Traveller Profile */}

                  <div
                    className="
                      relative flex items-center gap-3
                    "
                  >
                    <div
                      className="
                        h-12 w-12 shrink-0
                        rounded-full
                        border-2 border-[#F97316]
                        p-[3px]
                      "
                    >
                      <div
                        className="
                          relative flex h-full w-full
                          items-center justify-center
                          overflow-hidden rounded-full
                          bg-orange-50
                        "
                      >
                        <span
                          className="
                            absolute text-sm font-bold
                            text-orange-600
                          "
                        >
                          {review.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>

                        <img
                          src={review.image}
                          alt={review.name}
                          loading="lazy"
                          className="
                            relative h-full w-full
                            rounded-full object-cover
                          "
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <h3
                        className="
                          text-sm font-bold
                          text-[#10243E]
                        "
                      >
                        {review.name}
                      </h3>

                      <div
                        className="
                          mt-1 flex items-center gap-1
                          text-[10px] text-[#64748B]
                          sm:text-xs
                        "
                      >
                        {review.type === "solo" ? (
                          <UserRound size={13} />
                        ) : (
                          <Users size={13} />
                        )}

                        {review.role}
                      </div>
                    </div>
                  </div>

                  {/* Rating */}

                  <div className="relative mt-3 flex gap-0.5">
                    {Array.from({
                      length: review.rating,
                    }).map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        fill="#F97316"
                        stroke="#F97316"
                      />
                    ))}
                  </div>

                  {/* Review */}

                  <p
                    className="
                      relative mt-2 flex-1
                      text-xs font-medium
                      leading-[1.65]
                      text-[#475569]
                    "
                  >
                    “{review.text}”
                  </p>

                  {/* Footer */}

                  <div
                    className="
                      relative mt-2 flex items-center
                      gap-2 border-t border-orange-100
                      pt-2
                    "
                  >
                    <span
                      className="
                        flex h-5 w-5 items-center
                        justify-center rounded-full
                        bg-orange-50 text-[#F97316]
                      "
                    >
                      <Check size={12} strokeWidth={3} />
                    </span>

                    <span
                      className="
                        text-[10px] font-semibold
                        text-[#64748B]
                      "
                    >
                      Happy Traveller
                    </span>
                  </div>

                  {/* Bottom Hover Accent */}

                  <div
                    className="
                      absolute bottom-0 left-0
                      h-1 w-full origin-left
                      scale-x-0
                      bg-gradient-to-r
                      from-[#F97316] to-[#FDBA74]
                      transition-transform duration-300
                      group-hover:scale-x-100
                    "
                  />

                </article>
              ))}

            </div>


            {/* SLIDER INDICATORS */}

            <div className="mt-2 flex justify-center gap-2">
              {testimonials.map((review, index) => (
                <button
                  key={review.name}
                  type="button"
                  aria-label={`Go to review ${index + 1}`}
                  onClick={() => {
                    const el = scrollerRef.current;
                    const cards = el?.querySelectorAll("[data-card]");

                    if (cards?.[index]) {
                      cards[index].scrollIntoView({
                        behavior: "smooth",
                        block: "nearest",
                        inline: "start",
                      });
                    }
                  }}
                  className={`
                    h-2 rounded-full transition-all duration-300
                    ${
                      activeIndex === index
                        ? "w-6 bg-[#F97316]"
                        : "w-2 bg-gray-300 hover:bg-orange-300"
                    }
                  `}
                />
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyTravelSection;
