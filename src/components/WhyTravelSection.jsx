import { Check, Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const WhyTravelSection = () => {
  const benefits = [
    "Best Price Guarantee",
    "Handpicked Packages",
    "Easy Booking Process",
    "24/7 Customer Support",
  ];

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Family Traveller",
      image: "/traveller1.png",
      text: "Everything was perfectly managed. Our Kashmir trip was smooth and memorable.",
      rating: 5,
    },
    {
      name: "Priya Verma",
      role: "Couple Traveller",
      image: "/traveller2.png",
      text: "Amazing experience! The package was affordable and the support was excellent.",
      rating: 5,
    },
    {
      name: "Rohit Kumar",
      role: "Solo Traveller",
      image: "/traveller3.png",
      text: "Great service and beautiful destinations. I would definitely book again.",
      rating: 5,
    },
  ];

  return (
    <section className="w-full bg-white py-10 md:py-14">
      <div className="mx-auto max-w-[1450px] px-5 md:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.9fr_1.6fr]">
          {/* Why Travel With Us */}
          <div className="relative min-h-[300px] overflow-hidden rounded-3xl">
            <img
              src="/why-travel.png"
              alt="Why Travel With RaahiTrip"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-900/55 to-transparent" />

            <div className="relative z-10 flex h-full min-h-[300px] flex-col justify-center p-6 md:p-8">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-orange-400">
                Travel Better
              </p>

              <h2 className="text-2xl font-extrabold leading-tight text-white md:text-3xl">
                Why Travel With
                <span className="block text-orange-400">RaahiTrip?</span>
              </h2>

              <div className="mt-5 space-y-2.5">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-xs font-medium text-white"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-500">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {benefit}
                  </div>
                ))}
              </div>

              <button className="mt-5 w-fit rounded-full bg-orange-500 px-5 py-2 text-xs font-bold text-white transition hover:bg-orange-600">
                Learn More
              </button>
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <div className="mb-4 flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-orange-500">
                  Happy Travellers
                </p>

                <h2 className="mt-1 text-2xl font-extrabold text-slate-900 md:text-3xl">
                  What Our Travellers Say
                </h2>
              </div>

              <div className="hidden gap-2 sm:flex">
                <button className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition hover:border-orange-400 hover:text-orange-500">
                  <ChevronLeft size={16} />
                </button>

                <button className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-white transition hover:bg-orange-600">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {testimonials.map((review, index) => (
                <div
                  key={index}
                  className="relative rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <Quote
                    size={28}
                    className="absolute right-4 top-4 text-orange-100"
                    fill="currentColor"
                  />

                  <div className="flex items-center gap-3">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />

                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {review.name}
                      </h3>

                      <p className="text-[10px] text-slate-500">
                        {review.role}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        size={12}
                        className="fill-orange-400 text-orange-400"
                      />
                    ))}
                  </div>

                  <p className="mt-3 text-xs leading-5 text-slate-600">
                    “{review.text}”
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyTravelSection;
