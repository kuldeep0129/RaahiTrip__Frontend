import { useState } from "react";
import { MapPin, CalendarDays, Users, ChevronDown, Search } from "lucide-react";
import FeaturesSection from "./FeaturesSection";

const SearchBar = () => {
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState("1 Person");

  const handleSearch = (e) => {
    e.preventDefault();

    console.log({
      destination,
      date,
      travelers,
    });
  };

  return (
    <section className="relative z-30 w-full font-[Poppins]">
      <div className="mx-4 w-full max-w-[1240px] ">
        {/* SEARCH CARD */}
        <div className="overflow-hidden rounded-[20px] border border-gray-100 bg-white shadow-[0_12px_35px_rgba(0,0,0,0.10)]">
          <form
            onSubmit={handleSearch}
            className="flex flex-col md:flex-row md:items-stretch"
          >
            {/* WHERE */}
            <div className="group flex min-h-[78px] flex-1 items-center gap-3 border-b border-gray-100 px-5 py-4 md:border-b-0 md:border-r md:px-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eef5ff] text-[#0876dd] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#e4f0ff]">
                <MapPin size={20} strokeWidth={2.2} />
              </div>

              <div className="min-w-0 flex-1">
                <label className="mb-1 block text-[12px] font-bold uppercase tracking-wide text-[#073b82]">
                  Where to?
                </label>

                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Search destination..."
                  className="w-full bg-transparent text-[13px] font-medium text-gray-700 outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* DATE */}
            <div className="group flex min-h-[78px] flex-1 items-center gap-3 border-b border-gray-100 px-5 py-4 md:border-b-0 md:border-r md:px-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eef5ff] text-[#0876dd] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#e4f0ff]">
                <CalendarDays size={20} strokeWidth={2.2} />
              </div>

              <div className="min-w-0 flex-1">
                <label className="mb-1 block text-[12px] font-bold uppercase tracking-wide text-[#073b82]">
                  When?
                </label>

                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full cursor-pointer bg-transparent text-[13px] font-medium text-gray-700 outline-none"
                />
              </div>

              <ChevronDown
                size={16}
                className="shrink-0 text-gray-400 transition-colors group-hover:text-[#0876dd]"
              />
            </div>

            {/* TRAVELERS */}
            <div className="group flex min-h-[78px] flex-1 items-center gap-3 border-b border-gray-100 px-5 py-4 md:border-b-0 md:border-r md:px-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#eef5ff] text-[#0876dd] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#e4f0ff]">
                <Users size={20} strokeWidth={2.2} />
              </div>

              <div className="min-w-0 flex-1">
                <label className="mb-1 block text-[12px] font-bold uppercase tracking-wide text-[#073b82]">
                  Travelers
                </label>

                <select
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                  className="w-full cursor-pointer appearance-none bg-transparent text-[13px] font-medium text-gray-700 outline-none"
                >
                  <option value="1 Person">1 Person</option>
                  <option value="2 Persons">2 Persons</option>
                  <option value="3 Persons">3 Persons</option>
                  <option value="4 Persons">4 Persons</option>
                  <option value="5+ Persons">5+ Persons</option>
                </select>
              </div>

              <ChevronDown
                size={16}
                className="shrink-0 text-gray-400 transition-colors group-hover:text-[#0876dd]"
              />
            </div>

            {/* SEARCH BUTTON */}
            <div className="flex min-h-[78px] items-center justify-center p-3 md:w-[180px] md:shrink-0">
              <button
                type="submit"
                className="group/btn flex h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#ff9500] to-[#ff5a00] px-6 text-[14px] font-bold text-white shadow-[0_6px_18px_rgba(255,94,0,0.30)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_9px_24px_rgba(255,94,0,0.40)] active:scale-[0.98]"
              >
                <Search
                  size={17}
                  strokeWidth={2.5}
                  className="transition-transform duration-300 group-hover/btn:scale-110"
                />

                <span>Search</span>
              </button>
            </div>
          </form>
        </div>

        {/* GAP */}
        <div className="h-4 sm:h-5" />

        {/* FEATURES */}
        <div className="mx-auto w-full">
          <FeaturesSection />
        </div>
      </div>
    </section>
  );
};

export default SearchBar;
