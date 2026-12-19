
import {
  ShieldCheck,
  Headphones,
  Smile,
  MapPin,
  BadgeCheck,
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: BadgeCheck,
      title: "Verified Stay Options",
      subtitle: "Explore trusted properties",
      iconClass: "text-[#0876dd]",
    },
    {
      icon: ShieldCheck,
      title: "Safe & Secure",
      subtitle: "Plan your stay confidently",
      iconClass: "text-green-500",
    },
    {
      icon: Headphones,
      title: "Booking Assistance",
      subtitle: "We're here to help",
      iconClass: "text-[#0876dd]",
    },
    {
      icon: Smile,
      title: "Easy Stay Booking",
      subtitle: "Simple booking experience",
      iconClass: "text-yellow-500",
    },
    {
      icon: MapPin,
      title: "Multiple Stay Options",
      subtitle: "Hotels, rooms & dharamshalas",
      iconClass: "text-red-500",
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-[0_8px_30px_rgba(0,0,0,0.07)]">
      <div className="grid grid-cols-2 md:grid-cols-5">
        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.title}
              className={`flex min-h-[72px] items-center justify-center gap-3 px-4 py-3 transition-colors duration-200 hover:bg-gray-50 ${
                index < features.length - 1
                  ? "border-b border-gray-100 md:border-b-0 md:border-r"
                  : ""
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-50 ${feature.iconClass}`}
              >
                <Icon size={21} strokeWidth={2.2} />
              </div>

              <div className="min-w-0">
                <p className="whitespace-nowrap text-[12px] font-bold leading-tight text-[#073b82] sm:text-[13px]">
                  {feature.title}
                </p>

                <p className="mt-1 text-[11px] font-medium leading-tight text-gray-500">
                  {feature.subtitle}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FeaturesSection;
