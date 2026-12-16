import { MapPin, CalendarDays, ArrowRight, Star } from "lucide-react";

const PopularPackages = () => {
  const packages = [
    {
      image: "/package1.png",
      title: "Kashmir Paradise",
      location: "Kashmir",
      duration: "6D / 5N",
      price: "₹29,999",
      rating: "4.8",
    },
    {
      image: "/package2.png",
      title: "Goa Beach Escape",
      location: "Goa",
      duration: "5D / 4N",
      price: "₹18,999",
      rating: "4.7",
    },
    {
      image: "/package3.png",
      title: "Dubai Explorer",
      location: "Dubai",
      duration: "6D / 5N",
      price: "₹79,999",
      rating: "4.9",
    },
    {
      image: "/package4.png",
      title: "Kerala Backwaters",
      location: "Kerala",
      duration: "5D / 4N",
      price: "₹16,999",
      rating: "4.7",
    },
  ];

  return (
    <section className="w-full bg-white py-10 md:py-14">
      <div className="mx-auto max-w-[1450px] px-5 md:px-8">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Popular Holiday Packages
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Handpicked packages for your dream vacation
            </p>
          </div>

          <button className="hidden items-center gap-1 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition hover:border-orange-400 hover:text-orange-500 sm:flex">
            View All Packages
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {packages.map((item, index) => (
            <div
              key={index}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative h-[175px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  <Star size={11} className="fill-yellow-400 text-yellow-400" />
                  {item.rating}
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-base font-bold text-slate-900">
                  {item.title}
                </h3>

                <div className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                  <MapPin size={13} />
                  {item.location}
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <CalendarDays size={13} />
                    {item.duration}
                  </div>

                  <div className="text-sm font-bold text-slate-900">
                    From {item.price}
                  </div>
                </div>

                <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-orange-500 py-2.5 text-xs font-semibold text-white transition hover:bg-orange-600">
                  View Package
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button className="mt-6 flex w-full items-center justify-center gap-1 rounded-full border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 sm:hidden">
          View All Packages
          <ArrowRight size={14} />
        </button>
      </div>
    </section>
  );
};

export default PopularPackages;
