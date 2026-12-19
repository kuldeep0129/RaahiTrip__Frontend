import {
  ArrowRight,
  Building2,
  CalendarDays,
  Car,
  Check,
  ChevronDown,
  Church,
  Compass,
  Crown,
  Footprints,
  Heart,
  Landmark,
  Map,
  MapPin,
  Minus,
  Mountain,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Tent,
  Trees,
  User,
  Users,
  Wallet,
  Waves,
  X
} from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import FeaturesSection from "./FeaturesSection";


const destinations = [
  // MAIN HOTEL SEARCH CITIES
{ name: "Varanasi", state: "Uttar Pradesh", type: "Spiritual" },
{ name: "Banaras", state: "Varanasi, Uttar Pradesh", type: "Spiritual" },
{ name: "Ayodhya", state: "Uttar Pradesh", type: "Pilgrimage" },
  // HARIDWAR
  { name: "Haridwar", state: "Uttarakhand", type: "Spiritual" },
  { name: "Har Ki Pauri", state: "Haridwar, Uttarakhand", type: "Pilgrimage" },
  { name: "Kankhal", state: "Haridwar, Uttarakhand", type: "Spiritual" },
  { name: "Jwalapur", state: "Haridwar, Uttarakhand", type: "Local Area" },
  { name: "BHEL Township", state: "Haridwar, Uttarakhand", type: "Local Area" },
  { name: "Shantikunj", state: "Haridwar, Uttarakhand", type: "Spiritual" },
  { name: "Bharat Mata Mandir", state: "Haridwar, Uttarakhand", type: "Pilgrimage" },
  { name: "Mansa Devi Temple", state: "Haridwar, Uttarakhand", type: "Pilgrimage" },
  { name: "Chandi Devi Temple", state: "Haridwar, Uttarakhand", type: "Pilgrimage" },
  { name: "Sapt Rishi Ashram", state: "Haridwar, Uttarakhand", type: "Spiritual" },
  { name: "Bhoopatwala", state: "Haridwar, Uttarakhand", type: "Local Area" },
  { name: "Bhimgoda", state: "Haridwar, Uttarakhand", type: "Local Area" },
  { name: "Motichur", state: "Haridwar, Uttarakhand", type: "Local Area" },
  { name: "Raiwala", state: "Haridwar Region, Uttarakhand", type: "Nature" },
  { name: "Shyampur", state: "Haridwar, Uttarakhand", type: "Local Area" },
  { name: "Bahadrabad", state: "Haridwar, Uttarakhand", type: "Local Area" },
  { name: "Patanjali Yogpeeth", state: "Haridwar, Uttarakhand", type: "Spiritual" },
  { name: "Piran Kaliyar", state: "Roorkee, Uttarakhand", type: "Pilgrimage" },
  { name: "Roorkee", state: "Haridwar, Uttarakhand", type: "City" },
  { name: "Laksar", state: "Haridwar, Uttarakhand", type: "Town" },

  // RISHIKESH
  { name: "Rishikesh", state: "Dehradun, Uttarakhand", type: "Spiritual" },
  { name: "Tapovan", state: "Rishikesh, Uttarakhand", type: "Adventure" },
  { name: "Muni Ki Reti", state: "Rishikesh, Uttarakhand", type: "Spiritual" },
  { name: "Swarg Ashram", state: "Rishikesh, Uttarakhand", type: "Spiritual" },
  { name: "Ram Jhula", state: "Rishikesh, Uttarakhand", type: "Tourist Spot" },
  { name: "Laxman Jhula", state: "Rishikesh, Uttarakhand", type: "Tourist Spot" },
  { name: "Shivpuri", state: "Rishikesh, Uttarakhand", type: "Adventure" },
  { name: "Byasi", state: "Rishikesh, Uttarakhand", type: "Camping" },
  { name: "Neelkanth Mahadev", state: "Pauri Garhwal, Uttarakhand", type: "Pilgrimage" },
  { name: "Narendra Nagar", state: "Tehri Garhwal, Uttarakhand", type: "Hill Station" },
  { name: "Gulab Nagar", state: "Rishikesh Region, Uttarakhand", type: "Nature" },
  { name: "Kaudiyala", state: "Tehri Garhwal, Uttarakhand", type: "Adventure" },
  { name: "Marine Drive", state: "Rishikesh Region, Uttarakhand", type: "Nature" },

  // DEHRADUN REGION
  { name: "Dehradun", state: "Uttarakhand", type: "City" },
  { name: "Mussoorie", state: "Dehradun, Uttarakhand", type: "Hill Station" },
  { name: "Doiwala", state: "Dehradun, Uttarakhand", type: "Town" },
  { name: "Sahastradhara", state: "Dehradun, Uttarakhand", type: "Nature" },
  { name: "Vikasnagar", state: "Dehradun, Uttarakhand", type: "Town" },
  { name: "Chakrata", state: "Dehradun, Uttarakhand", type: "Hill Station" },

  // TEHRI GARHWAL
  { name: "New Tehri", state: "Tehri Garhwal, Uttarakhand", type: "Hill Station" },
  { name: "Tehri Lake", state: "Tehri Garhwal, Uttarakhand", type: "Adventure" },
  { name: "Chamba", state: "Tehri Garhwal, Uttarakhand", type: "Hill Station" },
  { name: "Dhanaulti", state: "Tehri Garhwal, Uttarakhand", type: "Nature" },

  // PAURI GARHWAL
  { name: "Pauri", state: "Pauri Garhwal, Uttarakhand", type: "Hill Station" },
  { name: "Lansdowne", state: "Pauri Garhwal, Uttarakhand", type: "Hill Station" },
  { name: "Kotdwar", state: "Pauri Garhwal, Uttarakhand", type: "Town" },
  { name: "Devprayag", state: "Tehri Garhwal, Uttarakhand", type: "Pilgrimage" },
  { name: "Srinagar", state: "Pauri Garhwal, Uttarakhand", type: "City" },

  // CHAR DHAM & PILGRIMAGE
  { name: "Badrinath", state: "Chamoli, Uttarakhand", type: "Pilgrimage" },
  { name: "Kedarnath", state: "Rudraprayag, Uttarakhand", type: "Pilgrimage" },
  { name: "Gangotri", state: "Uttarkashi, Uttarakhand", type: "Pilgrimage" },
  { name: "Yamunotri", state: "Uttarkashi, Uttarakhand", type: "Pilgrimage" },
  { name: "Uttarkashi", state: "Uttarakhand", type: "Spiritual" },
  { name: "Rudraprayag", state: "Uttarakhand", type: "Pilgrimage" },
  { name: "Joshimath", state: "Chamoli, Uttarakhand", type: "Hill Station" },
  { name: "Guptkashi", state: "Rudraprayag, Uttarakhand", type: "Pilgrimage" },
  { name: "Sonprayag", state: "Rudraprayag, Uttarakhand", type: "Pilgrimage" },
  { name: "Gaurikund", state: "Rudraprayag, Uttarakhand", type: "Pilgrimage" },

  // OTHER UTTARAKHAND DESTINATIONS
  { name: "Nainital", state: "Uttarakhand", type: "Hill Station" },
  { name: "Bhimtal", state: "Nainital, Uttarakhand", type: "Nature" },
  { name: "Ranikhet", state: "Almora, Uttarakhand", type: "Hill Station" },
  { name: "Almora", state: "Uttarakhand", type: "Hill Station" },
  { name: "Kausani", state: "Bageshwar, Uttarakhand", type: "Nature" },
  { name: "Mukteshwar", state: "Nainital, Uttarakhand", type: "Hill Station" },
  { name: "Jim Corbett", state: "Nainital Region, Uttarakhand", type: "Wildlife" },
  { name: "Ramnagar", state: "Nainital, Uttarakhand", type: "Wildlife" },
  { name: "Auli", state: "Chamoli, Uttarakhand", type: "Adventure" },
  { name: "Chopta", state: "Rudraprayag, Uttarakhand", type: "Nature" },
  { name: "Munsiyari", state: "Pithoragarh, Uttarakhand", type: "Hill Station" },
  { name: "Pithoragarh", state: "Uttarakhand", type: "Hill Station" }
];



const travelTypes = [
  // Spiritual & Religious
  { label: "Pilgrimage", icon: Church },
  { label: "Spiritual", icon: Heart },
  { label: "Temple Visit", icon: Landmark },
  { label: "Char Dham Yatra", icon: Mountain },
  { label: "Ganga Aarti", icon: Waves },

  // Adventure & Outdoor
  { label: "Adventure", icon: Mountain },
  { label: "Camping", icon: Tent },
  { label: "Trekking", icon: Footprints },
  { label: "River Rafting", icon: Waves },
  { label: "Wildlife", icon: Trees },

  // Leisure & Holiday
  { label: "Family", icon: Users },
  { label: "Romantic", icon: Heart },
  { label: "Honeymoon", icon: Heart },
  { label: "Beach", icon: Waves },
  { label: "Hill Station", icon: Mountain },
  { label: "Nature", icon: Trees },
  { label: "Weekend Getaway", icon: Car },

  // Other Travel
  { label: "Solo Travel", icon: User },
  { label: "Group Travel", icon: Users },
  { label: "Cultural", icon: Landmark },
  { label: "Heritage", icon: Building2 },
  { label: "Luxury", icon: Crown },
  { label: "Budget Travel", icon: Wallet },
];

const tripPreferences = [
  // Budget & Comfort
  "Budget Friendly",
  "Luxury",
  "Premium Stay",
  "Affordable Stay",

  // Spiritual & Religious
  "Spiritual",
  "Pilgrimage",
  "Char Dham Yatra",
  "Temple Visit",
  "Ganga Aarti",
  "Yoga & Meditation",

  // Nature & Adventure
  "Nature",
  "Adventure",
  "Trekking",
  "Camping",
  "River Rafting",
  "Wildlife",
  "Hill Station",

  // Travel Experiences
  "Sightseeing",
  "Road Trip",
  "Weekend Getaway",
  "Heritage & Culture",
  "Beach Holiday",

  // Travellers
  "Family Trip",
  "Couple Trip",
  "Honeymoon",
  "Solo Travel",
  "Group Travel",
  "Friends Trip",

  // Special Occasions
  "Kumbh Mela",
  "Festival & Events",
  "Photography",
];


const mockPackages = [
  {
    id: 1,
    name: "Manali Mountain Escape",
    destination: "Manali",
    duration: "4 Nights / 5 Days",
    price: 12999,
    category: "Adventure",
  },
  {
    id: 2,
    name: "Goa Beach Holiday",
    destination: "Goa",
    duration: "3 Nights / 4 Days",
    price: 9999,
    category: "Beach",
  },
  {
    id: 3,
    name: "Kashmir Paradise Tour",
    destination: "Srinagar",
    duration: "5 Nights / 6 Days",
    price: 18999,
    category: "Nature",
  },
  {
    id: 4,
    name: "Royal Rajasthan Tour",
    destination: "Jaipur",
    duration: "3 Nights / 4 Days",
    price: 8999,
    category: "Sightseeing",
  },
  {
    id: 5,
    name: "Udaipur Romantic Escape",
    destination: "Udaipur",
    duration: "3 Nights / 4 Days",
    price: 14999,
    category: "Romantic",
  },
  {
    id: 6,
    name: "Rishikesh Adventure Camp",
    destination: "Rishikesh",
    duration: "2 Nights / 3 Days",
    price: 7999,
    category: "Adventure",
  },
];

const formatDate = (date) =>
  date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

const getLocalDate = () => {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
};

const SearchBar = () => {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");
  const [selectedDestination, setSelectedDestination] = useState(null);
  const [destinationSearch, setDestinationSearch] = useState("");

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [flexibleDates, setFlexibleDates] = useState(false);
  const [duration, setDuration] = useState("3-5 Days");

  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [childAges, setChildAges] = useState([]);
  const [rooms, setRooms] = useState(1);
  const [travelType, setTravelType] = useState("Family");

  const [budget, setBudget] = useState(20000);
  const [preferences, setPreferences] = useState([]);

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [searchError, setSearchError] = useState("");

  const today = getLocalDate();

  const filteredDestinations = useMemo(() => {
    if (!destinationSearch.trim()) return destinations.slice(0, 6);

    return destinations.filter((item) =>
      `${item.name} ${item.state} ${item.type}`
        .toLowerCase()
        .includes(destinationSearch.toLowerCase())
    );
  }, [destinationSearch]);

  const filteredPackages = useMemo(() => {
    return mockPackages.filter((item) => {
      const matchesDestination =
        !selectedDestination ||
        item.destination.toLowerCase() === selectedDestination.name.toLowerCase();

      const matchesBudget = item.price <= budget;

      const selectedTypes = preferences.filter((preference) =>
        travelTypes.some((type) => type.label === preference)
      );

      const matchesType =
        selectedTypes.length === 0 || selectedTypes.includes(item.category);

      return matchesDestination && matchesBudget && matchesType;
    });
  }, [selectedDestination, budget, preferences]);

  const selectDestination = (item) => {
    setDestination(item.name);
    setSelectedDestination(item);
    setDestinationSearch("");
    setActiveDropdown("");
    setShowResults(false);
    setSearchError("");
  };

  const updateChildren = (value) => {
    const nextValue = Math.max(0, Math.min(6, value));
    setChildren(nextValue);

    setChildAges((previous) => {
      if (nextValue > previous.length) {
        return [...previous, ...Array(nextValue - previous.length).fill("5")];
      }
      return previous.slice(0, nextValue);
    });
  };

  const togglePreference = (item) => {
    setPreferences((previous) =>
      previous.includes(item)
        ? previous.filter((value) => value !== item)
        : [...previous, item]
    );
    setShowResults(false);
  };

  const handleSearch = (event) => {
    event.preventDefault();

    if (!selectedDestination) {
      setSearchError("Please select a destination from the list.");
      setActiveDropdown("destination");
      return;
    }

    if (checkOut && !checkIn) {
      setSearchError("Please select your departure date first.");
      setActiveDropdown("dates");
      return;
    }

    if (checkIn && checkOut && checkOut <= checkIn) {
      setSearchError("Return date must be after departure date.");
      setActiveDropdown("dates");
      return;
    }

    setSearchError("");
    setActiveDropdown("");
    setShowResults(false);

    const searchParams = new URLSearchParams({
      destination: selectedDestination.name,
      checkIn: checkIn || "",
      checkOut: checkOut || "",
      adults: String(adults),
      children: String(children),
      rooms: String(rooms),
    });

    navigate(`/hotels?${searchParams.toString()}`);
  };

  const resetFilters = () => {
    setBudget(20000);
    setPreferences([]);
    setDuration("3-5 Days");
    setFlexibleDates(false);
    setShowResults(false);
  };

  const Counter = ({ label, description, value, setValue, min, max }) => (
    <div className="flex items-center justify-between border-b border-gray-100 py-2.5 last:border-0 sm:py-3">
      <div>
        <p className="text-xs font-bold text-[#073b82]">{label}</p>
        <p className="text-[10px] text-gray-400">{description}</p>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          disabled={value <= min}
          onClick={() => setValue(value - 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-[#073b82] disabled:opacity-30"
        >
          <Minus size={13} />
        </button>
        <span className="w-5 text-center text-sm font-bold">{value}</span>
        <button
          type="button"
          disabled={value >= max}
          onClick={() => setValue(value + 1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-[#073b82] disabled:opacity-30"
        >
          <Plus size={13} />
        </button>
      </div>
    </div>
  );

  return (
    <section
      id="trip-search"
  className="relative z-10 -mt-16 w-full scroll-mt-5 bg-transparent pb-8 font-[Poppins] sm:-mt-20 md:-mt-24 lg:-mt-28"
    >
      <div className="mx-auto w-full max-w-[1240px] px-3 sm:px-6">
        {/* SEARCH CARD */}
        <div className="overflow-visible rounded-2xl border border-white/90 bg-white shadow-[0_16px_45px_rgba(7,59,130,.17)] sm:rounded-3xl">
          {/* CARD HEADING */}
          <div className="flex items-center justify-between gap-2 rounded-t-2xl border-b border-gray-100 bg-white px-3.5 py-3 sm:rounded-t-3xl sm:px-5 sm:py-3.5 lg:px-6">
            <div>
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#073b82] sm:text-lg">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-50 text-[#ff5f18] sm:h-8 sm:w-8">
                  <Compass size={17} />
                </span>
               Find Your Stay
              </div>
              <p className="mt-0.5 hidden text-[11px] text-gray-500 sm:block">
                Personalise your journey and discover the perfect getaway.
              </p>
              <p className="mt-0.5 text-[9px] text-gray-500 sm:hidden">
                Find your perfect getaway in a few steps.
              </p>
            </div>

            <span className="flex shrink-0 items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-[9px] font-bold text-[#ff5f18] sm:px-3 sm:py-1.5 sm:text-[10px]">
              <Sparkles size={11} />
              Smart Search
            </span>
          </div>

          <form onSubmit={handleSearch} className="p-3 sm:p-4 lg:px-5 lg:py-4">
            {/* MAIN SEARCH FIELDS */}
            <div className="grid grid-cols-1 gap-2 sm:gap-3 md:grid-cols-3">
              {/* DESTINATION */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setActiveDropdown(
                      activeDropdown === "destination" ? "" : "destination"
                    )
                  }
                  className={`group flex min-h-[62px] w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition sm:min-h-[70px] sm:gap-3 sm:px-3.5 ${
                    activeDropdown === "destination"
                      ? "border-orange-400 bg-orange-50/40 ring-2 ring-orange-100"
                      : "border-gray-200 bg-white hover:border-orange-300"
                  }`}
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#fff2e8] text-[#ff5f18] transition group-hover:scale-105 sm:h-10 sm:w-10">
                    <MapPin size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-bold uppercase tracking-wide text-[#073b82] sm:text-[10px]">
                      Where to?
                    </p>
                    <p className="mt-0.5 truncate text-xs font-semibold text-gray-700 sm:text-sm">
                      {destination || "Choose destination"}
                    </p>
                    <p className="truncate text-[9px] text-gray-400 sm:text-[10px]">
                      {selectedDestination?.state || "Explore amazing places"}
                    </p>
                  </div>
                  <ChevronDown size={15} className="text-gray-400" />
                </button>

                {activeDropdown === "destination" && (
<div className="absolute left-0 top-[calc(100%+7px)] z-[100] w-full min-w-0 rounded-2xl border border-gray-100 bg-white p-3 shadow-2xl sm:min-w-[280px] sm:p-4">
                    <div className="relative">
                      <Search size={15} className="absolute left-3 top-3 text-gray-400" />
                      <input
                        autoFocus
                        value={destinationSearch}
                        onChange={(event) => setDestinationSearch(event.target.value)}
                        placeholder="Search city or destination..."
                        className="w-full rounded-xl border border-gray-200 py-3 pl-9 pr-3 text-xs outline-none focus:border-orange-400 sm:text-sm"
                      />
                    </div>

                    <p className="mb-2 mt-3 text-[10px] font-bold text-gray-400">
                      {destinationSearch ? "SEARCH RESULTS" : "POPULAR DESTINATIONS"}
                    </p>

                    <div className="max-h-52 space-y-1 overflow-y-auto">
                      {filteredDestinations.length ? (
                        filteredDestinations.map((item) => (
                          <button
                            type="button"
                            key={item.name}
                            onClick={() => selectDestination(item)}
                            className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-orange-50"
                          >
                            <div className="flex items-center gap-2.5">
                              <MapPin size={15} className="text-orange-500" />
                              <div>
                                <p className="text-xs font-bold text-[#073b82]">
                                  {item.name}
                                </p>
                                <p className="text-[10px] text-gray-400">
                                  {item.state} · {item.type}
                                </p>
                              </div>
                            </div>
                            {selectedDestination?.name === item.name && (
                              <Check size={15} className="text-green-500" />
                            )}
                          </button>
                        ))
                      ) : (
                        <p className="p-3 text-xs text-gray-500">No destinations found.</p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* DATES */}
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === "dates" ? "" : "dates")
                }
                className={`flex min-h-[62px] w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition sm:min-h-[70px] sm:gap-3 sm:px-3.5 ${
                  activeDropdown === "dates"
                    ? "border-orange-400 bg-orange-50/40 ring-2 ring-orange-100"
                    : "border-gray-200 bg-white hover:border-orange-300"
                }`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#0876dd] sm:h-10 sm:w-10">
                  <CalendarDays size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-bold uppercase tracking-wide text-[#073b82] sm:text-[10px]">
                    When?
                  </p>
                  <p className="mt-0.5 truncate text-xs font-semibold text-gray-700 sm:text-sm">
                    {checkIn ? formatDate(checkIn) : "Select travel date"}
                  </p>
                  <p className="truncate text-[9px] text-gray-400 sm:text-[10px]">
                    {checkOut ? `Return ${formatDate(checkOut)}` : "Departure & return"}
                  </p>
                </div>
                <ChevronDown size={15} className="text-gray-400" />
              </button>

              {/* TRAVELLERS */}
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === "travellers" ? "" : "travellers"
                  )
                }
                className={`flex min-h-[62px] w-full items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition sm:min-h-[70px] sm:gap-3 sm:px-3.5 ${
                  activeDropdown === "travellers"
                    ? "border-orange-400 bg-orange-50/40 ring-2 ring-orange-100"
                    : "border-gray-200 bg-white hover:border-orange-300"
                }`}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600 sm:h-10 sm:w-10">
                  <Users size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-bold uppercase tracking-wide text-[#073b82] sm:text-[10px]">
                    Travelers
                  </p>
                  <p className="mt-0.5 truncate text-xs font-semibold text-gray-700 sm:text-sm">
                    {adults + children} Guests · {rooms} Room{rooms > 1 ? "s" : ""}
                  </p>
                  <p className="truncate text-[9px] text-gray-400 sm:text-[10px]">
                    {adults} Adults · {children} Children
                  </p>
                </div>
                <ChevronDown size={15} className="text-gray-400" />
              </button>
            </div>

            {/* DATE DROPDOWN */}
            {activeDropdown === "dates" && (
              <div className="mt-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-lg sm:mt-4 sm:p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-sm font-bold text-[#073b82]">Select Check-in aur check-out</p>
                  <button type="button" onClick={() => setActiveDropdown("")} aria-label="Close dates">
                    <X size={17} />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="text-[10px] font-bold text-gray-500">
                    Check-in
                    <input
                      type="date"
                      min={today}
                      value={checkIn}
                      onChange={(event) => {
                        setCheckIn(event.target.value);
                        if (checkOut && event.target.value >= checkOut) {
                          setCheckOut("");
                        }
                      }}
                      className="mt-2 w-full min-w-0 rounded-xl border border-gray-200 p-3 text-sm text-[#073b82] outline-none focus:border-orange-400"
                    />
                  </label>

                  <label className="text-[10px] font-bold text-gray-500">
                    Check-out
                    <input
                      type="date"
                      min={checkIn || today}
                      value={checkOut}
                      onChange={(event) => setCheckOut(event.target.value)}
                      className="mt-2 w-full min-w-0 rounded-xl border border-gray-200 p-3 text-sm text-[#073b82] outline-none focus:border-orange-400"
                    />
                  </label>
                </div>

                <label className="mt-3 flex cursor-pointer items-center gap-2 text-xs text-gray-600">
                  <input
                    type="checkbox"
                    checked={flexibleDates}
                    onChange={(event) => setFlexibleDates(event.target.checked)}
                    className="accent-orange-500"
                  />
                  My dates are flexible (±3 days)
                </label>
{/* 
                <div className="mt-4" >
                  <p className="mb-2 text-[10px] font-bold text-gray-500">TRIP DURATION</p>
                  <div className="flex flex-wrap gap-2">
                    {["1-2 Days", "3-5 Days", "6-7 Days", "8+ Days"].map((item) => (
                      <button
                        type="button"
                        key={item}
                        onClick={() => setDuration(item)}
                        className={`rounded-full border px-3 py-2 text-xs font-bold ${
                          duration === item
                            ? "border-orange-500 bg-orange-50 text-orange-600"
                            : "border-gray-200 text-gray-500"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div> */}

                <button
                  type="button"
                  onClick={() => setActiveDropdown("")}
                  className="mt-4 w-full rounded-xl bg-[#073b82] py-3 text-sm font-bold text-white transition hover:bg-[#ff5f18]"
                >
                  Apply Dates
                </button>
              </div>
            )}

            {/* TRAVELLERS DROPDOWN */}
            {activeDropdown === "travellers" && (
              <div className="mt-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-lg sm:mt-4 sm:p-4">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-sm font-bold text-[#073b82]"> Adults, children aur rooms.?</p>
                  <button type="button" onClick={() => setActiveDropdown("")} aria-label="Close travellers">
                    <X size={17} />
                  </button>
                </div>

                <Counter label="Adults" description="Age 18+" value={adults} setValue={setAdults} min={1} max={20} />
                <Counter label="Children" description="Age 0–17" value={children} setValue={updateChildren} min={0} max={6} />
                <Counter label="Rooms" description="Number of rooms" value={rooms} setValue={setRooms} min={1} max={10} />

                {children > 0 && (
                  <div className="mt-3">
                    <p className="mb-2 text-[10px] font-bold text-gray-500">CHILDREN'S AGES</p>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {childAges.map((age, index) => (
                        <label key={index} className="text-[10px] font-semibold text-gray-500">
                          Child {index + 1}
                          <select
                            value={age}
                            onChange={(event) =>
                              setChildAges((previous) =>
                                previous.map((value, i) =>
                                  i === index ? event.target.value : value
                                )
                              )
                            }
                            className="mt-1 w-full rounded-lg border border-gray-200 p-2 text-xs text-[#073b82]"
                          >
                            {Array.from({ length: 18 }, (_, i) => i).map((value) => (
                              <option key={value} value={value}>
                                {value} years
                              </option>
                            ))}
                          </select>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-4">
                  <p className="mb-2 text-[10px] font-bold text-gray-500">TRAVEL TYPE</p>
                  <div className="flex flex-wrap gap-2">
                    {["Solo", "Couple", "Family", "Friends"].map((item) => (
                      <button
                        type="button"
                        key={item}
                        onClick={() => setTravelType(item)}
                        className={`rounded-full border px-3 py-2 text-xs font-bold ${
                          travelType === item
                            ? "border-orange-500 bg-orange-50 text-orange-600"
                            : "border-gray-200 text-gray-500"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveDropdown("")}
                  className="mt-4 w-full rounded-xl bg-[#073b82] py-3 text-sm font-bold text-white transition hover:bg-[#ff5f18]"
                >
                  Apply Adults, children aur rooms.
                </button>
              </div>
            )}

            {/* ADVANCED FILTERS */}
            <div className="mt-3 border-t border-gray-100 pt-3 sm:mt-4 sm:pt-3">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setShowAdvanced((value) => !value)}
                  className="flex items-center gap-2 text-[11px] font-bold text-[#073b82] transition hover:text-[#ff5f18] sm:text-xs"
                >
                  <SlidersHorizontal size={15} className="text-[#ff5f18]" />
                  Budget and facilities
                  <ChevronDown
                    size={14}
                    className={`transition-transform ${showAdvanced ? "rotate-180" : ""}`}
                  />
                </button>
                <span className="text-[9px] text-gray-400 sm:text-[10px]">
                  {preferences.length} selected
                </span>
              </div>

              {showAdvanced && (
                <div className="mt-3 space-y-4 rounded-2xl bg-[#f8fafc] p-3 sm:mt-4 sm:p-4">
                  <div>
                    <p className="mb-3 flex items-center gap-2 text-xs font-bold text-[#073b82] sm:text-sm">
                      <Compass size={15} className="text-orange-500" />
                      Choose your travel experience
                    </p>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                      {travelTypes.map(({ label, icon: Icon }) => (
                        <button
                          type="button"
                          key={label}
                          onClick={() => togglePreference(label)}
                          className={`flex min-h-[65px] flex-col items-center justify-center gap-2 rounded-xl border p-2 text-xs font-bold transition sm:min-h-[72px] ${
                            preferences.includes(label)
                              ? "border-orange-400 bg-orange-50 text-orange-600"
                              : "border-gray-200 bg-white text-gray-600 hover:border-orange-300"
                          }`}
                        >
                          <Icon size={18} />
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 flex items-center gap-2 text-xs font-bold text-[#073b82] sm:text-sm">
                      <Wallet size={15} className="text-orange-500" />
                      Your budget per person
                    </p>
                    <div className="rounded-xl border border-gray-200 bg-white p-3 sm:p-4">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="text-xs text-gray-500">Maximum budget</span>
                        <span className="text-base font-extrabold text-[#073b82]">
                          ₹{budget.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <input
                        type="range"
                        min="5000"
                        max="100000"
                        step="5000"
                        value={budget}
                        onChange={(event) => {
                          setBudget(Number(event.target.value));
                          setShowResults(false);
                        }}
                        className="w-full cursor-pointer accent-[#ff5f18]"
                      />
                      <div className="mt-1 flex justify-between text-[10px] text-gray-400">
                        <span>₹5,000</span>
                        <span>₹1,00,000</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="mb-3 text-xs font-bold text-[#073b82] sm:text-sm">
                      Additional preferences
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {tripPreferences.map((item) => (
                        <button
                          type="button"
                          key={item}
                          onClick={() => togglePreference(item)}
                          className={`rounded-full border px-3 py-2 text-xs font-semibold transition ${
                            preferences.includes(item)
                              ? "border-orange-400 bg-orange-50 text-orange-600"
                              : "border-gray-200 bg-white text-gray-600 hover:border-orange-300"
                          }`}
                        >
                          {preferences.includes(item) && (
                            <Check size={11} className="mr-1 inline" />
                          )}
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs font-bold text-[#ff5f18] underline"
                  >
                    Reset advanced filters
                  </button>
                </div>
              )}
            </div>

            {/* ERROR */}
            {searchError && (
              <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600">
                {searchError}
              </p>
            )}

            {/* SEARCH ACTION */}
            <div className="mt-3 flex flex-col gap-2.5 border-t border-gray-100 pt-3 sm:mt-4 sm:flex-row sm:items-center sm:justify-between sm:pt-3">
              <p className="hidden text-[11px] text-gray-400 sm:block">
                <Sparkles size={12} className="mr-1 inline text-orange-500" />
                Discover destinations made for you.
              </p>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff9500] to-[#ff5a00] px-6 py-3 text-xs font-extrabold text-white shadow-[0_6px_18px_rgba(255,94,0,.25)] transition duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:w-auto sm:px-7 sm:py-3 sm:text-sm"
              >
                <Search size={16} />
               Search Stays
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* RESULTS */}
            {showResults && (
              <div className="mt-5 border-t border-gray-100 pt-5">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-base font-extrabold text-[#073b82]">
                      Your Travel Matches
                    </p>
                    <p className="text-xs text-gray-500">
                      Demo packages based on your selected filters.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowResults(false)}
                    className="rounded-full p-2 text-gray-400 hover:bg-gray-100"
                    aria-label="Close results"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {filteredPackages.length > 0 ? (
                    filteredPackages.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-xl border border-gray-200 bg-white p-4 transition hover:border-orange-300 hover:shadow-md"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-bold text-[#073b82]">{item.name}</p>
                            <p className="mt-1 text-xs text-gray-500">{item.duration}</p>
                          </div>
                          <span className="rounded-full bg-orange-50 px-2 py-1 text-[10px] font-bold text-orange-600">
                            {item.category}
                          </span>
                        </div>
                        <div className="mt-4 flex items-center justify-between gap-2">
                          <p className="text-lg font-extrabold text-[#073b82]">
                            ₹{item.price.toLocaleString("en-IN")}
                            <span className="text-[10px] font-medium text-gray-400"> / person</span>
                          </p>
                          <button
                            type="button"
                            onClick={() => console.log("Selected package:", item)}
                            className="rounded-lg bg-[#073b82] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#ff5f18]"
                          >
                            View Package
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-span-full rounded-xl bg-orange-50 p-6 text-center">
                      <Map size={26} className="mx-auto mb-2 text-orange-500" />
                      <p className="text-sm font-bold text-[#073b82]">
                        No matching demo packages found
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Try another destination or increase your budget.
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 rounded-xl bg-blue-50 p-3 text-xs leading-relaxed text-blue-800 sm:p-4">
                  <strong>Search summary:</strong> {destination} ·{" "}
                  {checkIn ? formatDate(checkIn) : "Flexible date"} · {adults} Adults ·{" "}
                  {children} Children · {rooms} Rooms · {travelType} · Up to ₹
                  {budget.toLocaleString("en-IN")} per person
                  {flexibleDates ? " · Flexible dates" : ""}
                  {preferences.length ? ` · ${preferences.join(", ")}` : ""} · Duration:{" "}
                  {duration}
                  {checkOut ? ` · Return: ${formatDate(checkOut)}` : ""}
                  {children > 0 ? ` · Child ages: ${childAges.join(", ")}` : ""}
                </div>
              </div>
            )}
          </form>
        </div>

        {/* FEATURES */}
        <div className="mt-5 w-full sm:mt-7">
          <FeaturesSection />
        </div>
      </div>
    </section>
  );
};

export default SearchBar;