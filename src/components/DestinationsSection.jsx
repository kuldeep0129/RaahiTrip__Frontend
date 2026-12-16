import { ArrowRight, Heart, MapPin } from "lucide-react";

const DestinationsSection = () => {
  return (
    <section
      id="destinations"
      className="mx-auto max-w-[1450px] px-6 pt-12 pb-3"
    >
      <div className="mb-7 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-extrabold text-[#073b82] md:text-4xl">
            Popular Destinations
          </h2>

          <p className="mt-1 font-medium text-[#31557d]">
            Explore top places around the globe
          </p>
        </div>

        <button
          type="button"
          className="hidden items-center gap-2 rounded-full border border-[#0876dd] px-5 py-3 font-bold text-[#073b82] md:flex"
        >
          View All Destinations
          <ArrowRight size={18} />
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <DestinationCard
          image="/images/agra.webp"
          location="Agra"
          title="Taj Mahal"
          subtitle="India's Timeless Beauty"
          price="₹2,499"
        />

        <DestinationCard
          image="/images/manali.webp"
          location="Manali"
          title="Manali"
          subtitle="Snowy Paradise"
          price="₹3,999"
        />

        <DestinationCard
          image="/images/goa.webp"
          location="Goa"
          title="Goa"
          subtitle="Sun, Sand & Fun"
          price="₹4,999"
        />

        <DestinationCard
          image="/images/paris.webp"
          location="Paris"
          title="Paris"
          subtitle="City of Love"
          price="₹75,999"
        />
      </div>
    </section>
  );
};

const DestinationCard = ({ image, location, title, subtitle, price }) => {
  return (
    <div className="group relative h-[245px] overflow-hidden rounded-2xl shadow-lg">
      <img
        src={image}
        alt={title}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

      <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/85 px-3 py-1.5 text-sm font-bold text-[#073b82]">
        <MapPin size={14} />
        {location}
      </div>

      <button
        type="button"
        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#073b82]"
      >
        <Heart size={19} />
      </button>

      <div className="absolute bottom-4 left-4 right-4">
        <div className="flex items-end justify-between gap-3">
          <div className="text-white">
            <h3 className="text-2xl font-extrabold">{title}</h3>
            <p className="text-sm font-medium">{subtitle}</p>
          </div>

          <span className="shrink-0 rounded-full bg-orange-500 px-3 py-2 text-sm font-bold text-white">
            From {price}
          </span>
        </div>
      </div>
    </div>
  );
};

export default DestinationsSection;
