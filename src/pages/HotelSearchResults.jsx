
import {
  ArrowUpDown,
  BadgeCheck,
  BedDouble,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Heart,
  Home, Hotel,
  MapPin,
  MapPinned,
  Minus,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Tent,
  Users,
  X
} from "lucide-react";
import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";

const ACCENT = "#ff5f18";

const stays = [
  {
    id: 1,
    city: "Haridwar",
    name: "Ganga Bliss Riverside Resort",
    type: "Hotel",
    location: "Near Ram Jhula, Haridwar",
    distance: "1.2 km from Har Ki Pauri",
    rating: 4.8,
    reviews: 1248,
    price: 4299,
    oldPrice: 5999,
    taxes: 774,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000",
    images: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1000"
    ],
    room: "Deluxe River View Room",
    bed: "King Bed",
    size: "320 sq.ft.",
    breakfast: true,
    cancellation: true,
    amenities: ["Free WiFi", "Swimming Pool", "Restaurant", "Parking"],
    available: 3,
    badge: "Popular choice",
    description: "Beautiful riverside stay with premium hospitality and peaceful surroundings."
  },
  {
    id: 2,
    city: "Haridwar",
    name: "The Divine Ganga Retreat",
    type: "Hotel",
    location: "Har Ki Pauri, Haridwar",
    distance: "500 m from Har Ki Pauri",
    rating: 4.7,
    reviews: 864,
    price: 3299,
    oldPrice: 4299,
    taxes: 594,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1000",
    images: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1000",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000"
    ],
    room: "Premium Double Room",
    bed: "Queen Bed",
    size: "280 sq.ft.",
    breakfast: true,
    cancellation: true,
    amenities: ["Free WiFi", "Restaurant", "Parking"],
    available: 2,
    badge: "Great location",
    description: "Comfortable rooms close to the famous Har Ki Pauri ghat."
  },
  {
    id: 3,
    city: "Rishikesh",
    name: "Himalayan Nature Camp",
    type: "Tent",
    location: "Neelkanth Road, Rishikesh",
    distance: "2 km from river rafting point",
    rating: 4.6,
    reviews: 438,
    price: 2499,
    oldPrice: 3499,
    taxes: 450,
    image: "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=1000",
    images: [
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=1000",
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1000"
    ],
    room: "Luxury Swiss Tent",
    bed: "Double Bed",
    size: "250 sq.ft.",
    breakfast: true,
    cancellation: true,
    amenities: ["Restaurant", "Parking", "Campfire"],
    available: 4,
    badge: "Adventure stay",
    description: "Experience nature, mountain views and peaceful camping."
  },
  {
    id: 4,
    city: "Haridwar",
    name: "Shri Ganga Dham",
    type: "Dharamshala",
    location: "Bhoopatwala, Haridwar",
    distance: "2.5 km from Har Ki Pauri",
    rating: 4.4,
    reviews: 310,
    price: 999,
    oldPrice: 1499,
    taxes: 180,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1000",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1000"
    ],
    room: "Family AC Room",
    bed: "2 Double Beds",
    size: "220 sq.ft.",
    breakfast: false,
    cancellation: false,
    amenities: ["Parking", "Hot Water", "Family Rooms"],
    available: 6,
    badge: "Budget friendly",
    description: "Simple, clean and affordable accommodation for pilgrims."
  },
  {
    id: 5,
    city: "Haridwar",
    name: "Mountain View Residency",
    type: "Hotel",
    location: "Bhoopatwala, Haridwar",
    distance: "3.5 km from city centre",
    rating: 4.5,
    reviews: 542,
    price: 2199,
    oldPrice: 2999,
    taxes: 396,
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1000",
    images: [
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1000"
    ],
    room: "Standard Double Room",
    bed: "Double Bed",
    size: "240 sq.ft.",
    breakfast: false,
    cancellation: true,
    amenities: ["Free WiFi", "Parking", "Restaurant"],
    available: 5,
    badge: "Best value",
    description: "A comfortable stay for families and travellers."
  }
];

const createStay = ({ id, city, name, type = "Hotel", location, distance, price, rating, room, image, badge = "Popular choice" }) => ({
  id, city, name, type, location, distance, rating,
  reviews: 320 + id * 17,
  price, oldPrice: Math.round(price * 1.25), taxes: Math.round(price * 0.12),
  image, images: [image], room, bed: "King Bed", size: "280 sq.ft.",
  breakfast: true, cancellation: true,
  amenities: ["Free WiFi", "Restaurant", "Parking"],
  available: 4, badge,
  description: `Comfortable ${type.toLowerCase()} accommodation in ${city} for a relaxing stay.`
});

const CITY_STAYS = {
  ayodhya: [
    createStay({ id: 101, city: "Ayodhya", name: "Shri Ram Heritage Hotel", location: "Near Ram Mandir, Ayodhya", distance: "1.0 km from Ram Mandir", price: 2499, rating: 4.7, room: "Deluxe AC Room", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000", badge: "Near Ram Mandir" }),
    createStay({ id: 102, city: "Ayodhya", name: "Saryu Riverside Residency", location: "Saryu Ghat Road, Ayodhya", distance: "700 m from Saryu Ghat", price: 3199, rating: 4.8, room: "River View Room", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000", badge: "River view" }),
    createStay({ id: 103, city: "Ayodhya", name: "Ramayan Guest House", type: "Dharamshala", location: "Near Naya Ghat, Ayodhya", distance: "1.5 km from Ram Mandir", price: 899, rating: 4.3, room: "Standard Family Room", image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1000", badge: "Budget friendly" })
  ],
  varanasi: [
    createStay({ id: 201, city: "Varanasi", name: "Ganga View Palace", location: "Near Assi Ghat, Varanasi", distance: "300 m from Assi Ghat", price: 2899, rating: 4.8, room: "Ganga View Deluxe Room", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000", badge: "Ganga view" }),
    createStay({ id: 202, city: "Varanasi", name: "Kashi Heritage Stay", location: "Godowlia, Varanasi", distance: "900 m from Kashi Vishwanath Temple", price: 2199, rating: 4.6, room: "Heritage Double Room", image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1000", badge: "Heritage stay" }),
    createStay({ id: 203, city: "Varanasi", name: "Banaras Pilgrim Dharamshala", type: "Dharamshala", location: "Near Dashashwamedh Ghat, Varanasi", distance: "500 m from Dashashwamedh Ghat", price: 799, rating: 4.2, room: "Simple AC Room", image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1000", badge: "Pilgrim budget stay" })
  ],
  default: [
    createStay({ id: 301, city: "Your destination", name: "RaahiTrip Comfort Residency", location: "City centre", distance: "Close to popular attractions", price: 1999, rating: 4.5, room: "Comfort Double Room", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000", badge: "Great value" }),
    createStay({ id: 302, city: "Your destination", name: "RaahiTrip Premium Stay", location: "Prime location", distance: "Easy access to local attractions", price: 2999, rating: 4.7, room: "Premium King Room", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000", badge: "Premium choice" })
  ]
};

const normalizeCity = (value = "") => {
  const city = value.trim().toLowerCase();
  if (city.includes("haridwar") || ["har ki pauri", "kankhal", "jwalapur", "bhoopatwala"].some((x) => city.includes(x))) return "haridwar";
  if (city.includes("ayodhya") || city.includes("ayodhia")) return "ayodhya";
  if (city.includes("banaras") || city.includes("varanasi") || city.includes("kashi")) return "varanasi";
  if (city.includes("rishikesh") || city.includes("tapovan") || city.includes("shivpuri")) return "rishikesh";
  return "default";
};

const money = (value) =>
  "₹" + value.toLocaleString("en-IN");

const categories = [
  { name: "All stays", icon: Building2 },
  { name: "Hotel", icon: Hotel },
  { name: "Tent", icon: Tent },
  { name: "Dharamshala", icon: Home }
];

function CheckFilter({ label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between py-2 text-sm text-slate-600">
      <span className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="h-4 w-4 accent-[#073b82]"
        />
        {label}
      </span>
    </label>
  );
}

function StayCard({ item, onOpen, saved, onSave }) {
  const [photo, setPhoto] = useState(0);
  const total = item.price + item.taxes;

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="grid md:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[290px_minmax(0,1fr)_205px]">

        {/* IMAGE */}
        <div className="relative h-[230px] overflow-hidden md:h-full md:min-h-[280px]">
          <img
            src={item.images[photo]}
            alt={item.name}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />

          <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-3 py-1.5 text-[10px] font-bold text-white shadow-lg">
            {item.badge}
          </span>

          <button
            onClick={() => onSave(item.id)}
            className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full shadow-md ${
              saved ? "bg-rose-500 text-white" : "bg-white text-slate-600"
            }`}
          >
            <Heart size={17} fill={saved ? "currentColor" : "none"} />
          </button>

          {item.images.length > 1 && (
            <>
              <button
                onClick={() => setPhoto((photo - 1 + item.images.length) % item.images.length)}
                className="absolute left-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={() => setPhoto((photo + 1) % item.images.length)}
                className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow"
              >
                <ChevronRight size={16} />
              </button>
            </>
          )}

          <span className="absolute bottom-3 left-3 rounded-full bg-black/50 px-3 py-1 text-[10px] text-white backdrop-blur">
            {photo + 1} / {item.images.length} photos
          </span>
        </div>

        {/* DETAILS */}
        <div className="flex min-w-0 flex-col p-4 sm:p-5">
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-md bg-blue-50 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#073b82]">
              {item.type}
            </span>
            <span className="flex items-center gap-1 text-xs text-amber-500">
              <Star size={13} fill="currentColor" /> {item.rating}
            </span>
          </div>

          <h2 className="text-lg font-extrabold text-[#073b82] sm:text-xl">
            {item.name}
          </h2>

          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <MapPin size={13} className="text-[#ff6b22]" />
              {item.location}
            </span>
            <span className="font-semibold text-[#073b82]">{item.distance}</span>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <span className="rounded-lg rounded-bl-none bg-[#073b82] px-2.5 py-1.5 text-sm font-extrabold text-white">
              {item.rating}
            </span>
            <div>
              <p className="text-xs font-bold text-slate-800">
                {item.rating >= 4.7 ? "Excellent" : "Very Good"}
              </p>
              <p className="text-[10px] text-slate-400">
                {item.reviews.toLocaleString("en-IN")} guest reviews
              </p>
            </div>
          </div>

          <p className="mt-3 text-xs leading-5 text-slate-500">
            {item.description}
          </p>

          <div className="mt-4 rounded-xl border border-blue-100 bg-[#f5f8ff] p-3">
            <p className="text-sm font-bold text-[#073b82]">{item.room}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-500">
              <span className="flex items-center gap-1"><BedDouble size={13} /> {item.bed}</span>
              <span className="flex items-center gap-1"><Users size={13} /> 2 Guests</span>
              <span>{item.size}</span>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {item.amenities.slice(0, 4).map((amenity) => (
                <span key={amenity} className="rounded-md border border-blue-100 bg-white px-2 py-1 text-[10px] text-slate-600">
                  {amenity}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            {item.breakfast && (
              <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                <Coffee size={13} /> Breakfast included
              </span>
            )}
            {item.cancellation ? (
              <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                <Check size={13} /> Free cancellation
              </span>
            ) : (
              <span className="text-[11px] text-slate-500">Non-refundable</span>
            )}
          </div>
        </div>

        {/* PRICE */}
        <div className="flex flex-col justify-between border-t border-slate-100 bg-[#f8faff] p-4 md:flex-row md:items-end xl:flex-col xl:items-end xl:border-l xl:border-t-0">
          <div className="w-full xl:text-right">
            <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-bold text-[#ed6b20]">
              SAVE {Math.round((1 - item.price / item.oldPrice) * 100)}%
            </span>

            <p className="mt-3 text-xs text-slate-400">1 night · 2 adults</p>
            <p className="mt-1 text-xs text-slate-400 line-through">
              {money(item.oldPrice)}
            </p>
            <p className="text-2xl font-extrabold tracking-tight text-[#073b82]">
              {money(item.price)}
            </p>
            <p className="mt-1 text-[10px] text-slate-400">
              + {money(item.taxes)} taxes & fees
            </p>

            <div className="mt-3 border-t border-slate-200 pt-3">
              <p className="text-[10px] text-slate-500">Total stay price</p>
              <p className="text-lg font-extrabold text-[#ff5f18]">
                {money(total)}
              </p>
              <p className="text-[10px] text-slate-400">Including taxes</p>
            </div>

            <p className="mt-3 text-[10px] font-semibold text-orange-600">
              Only {item.available} rooms left
            </p>
          </div>

          <button
            onClick={() => onOpen(item)}
            className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-4 py-3 text-xs font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:shadow-orange-500/30 md:w-[180px] xl:w-full"
          >
            View rooms <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function HotelSearchResults() {
  const initialParams = new URLSearchParams(window.location.search);
  const [destination, setDestination] = useState(initialParams.get("destination") || "Haridwar");
  const [activeDestination, setActiveDestination] = useState(initialParams.get("destination") || "Haridwar");
  const [checkIn, setCheckIn] = useState(initialParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(initialParams.get("checkOut") || "");
  const [adults, setAdults] = useState(Number(initialParams.get("adults")) || 2);
  const [rooms, setRooms] = useState(Number(initialParams.get("rooms")) || 1);
  const [destinationSuggestions, setDestinationSuggestions] = useState(false);

  const [category, setCategory] = useState("All stays");
  const [maxPrice, setMaxPrice] = useState(7000);
  const [minRating, setMinRating] = useState(0);
  const [breakfast, setBreakfast] = useState(false);
  const [cancellation, setCancellation] = useState(false);
  const [selectedFacilities, setSelectedFacilities] = useState([]);
  const [sort, setSort] = useState("recommended");
  const [saved, setSaved] = useState([]);
  const [mobileFilter, setMobileFilter] = useState(false);
  const [guestOpen, setGuestOpen] = useState(false);
  const [selectedStay, setSelectedStay] = useState(null);
  const [bookingStep, setBookingStep] = useState(1);
const [paymentMethod, setPaymentMethod] = useState("upi");
const [bookingSuccess, setBookingSuccess] = useState(false);

const [guestDetails, setGuestDetails] = useState({
  fullName: "",
  email: "",
  phone: "",
  specialRequest: "",
});

const [formErrors, setFormErrors] = useState({});

  const facilities = ["Free WiFi", "Swimming Pool", "Restaurant", "Parking"];

  const cityKey = normalizeCity(activeDestination);
  const destinationStays = useMemo(() => {
    if (cityKey === "haridwar") return stays.filter((item) => item.city === "Haridwar");
    if (cityKey === "rishikesh") return stays.filter((item) => item.city === "Rishikesh");
    if (cityKey === "ayodhya") return CITY_STAYS.ayodhya;
    if (cityKey === "varanasi") return CITY_STAYS.varanasi;
    return CITY_STAYS.default.map((item) => ({ ...item, city: activeDestination || "Your destination", location: `${item.location}, ${activeDestination || "your destination"}` }));
  }, [cityKey, activeDestination]);

  const filtered = useMemo(() => {
    let data = destinationStays.filter((item) => {
      if (category !== "All stays" && item.type !== category) return false;
      if (item.price > maxPrice) return false;
      if (minRating && item.rating < minRating) return false;
      if (breakfast && !item.breakfast) return false;
      if (cancellation && !item.cancellation) return false;
      if (selectedFacilities.some((f) => !item.amenities.includes(f))) return false;
      return true;
    });

    if (sort === "low") data.sort((a, b) => a.price - b.price);
    if (sort === "high") data.sort((a, b) => b.price - a.price);
    if (sort === "rating") data.sort((a, b) => b.rating - a.rating);

    return data;
  }, [destinationStays, category, maxPrice, minRating, breakfast, cancellation, selectedFacilities, sort]);

  const toggleFacility = (name) => {
    setSelectedFacilities((old) =>
      old.includes(name) ? old.filter((x) => x !== name) : [...old, name]
    );
  };

  const clearFilters = () => {
    setCategory("All stays");
    setMaxPrice(7000);
    setMinRating(0);
    setBreakfast(false);
    setCancellation(false);
    setSelectedFacilities([]);
  };

  const dateLabel = (date) => date
    ? new Date(date + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short" })
    : "Flexible";

    const updateGuestDetails = (e) => {
  const { name, value } = e.target;

  setGuestDetails((prev) => ({
    ...prev,
    [name]: value,
  }));

  setFormErrors((prev) => ({
    ...prev,
    [name]: "",
  }));
};

const validateGuestDetails = () => {
  const errors = {};

  if (!guestDetails.fullName.trim()) {
    errors.fullName = "Please enter guest name";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestDetails.email)) {
    errors.email = "Please enter a valid email";
  }

  if (!/^[6-9]\d{9}$/.test(guestDetails.phone)) {
    errors.phone = "Please enter a valid 10-digit mobile number";
  }

  setFormErrors(errors);

  return Object.keys(errors).length === 0;
};

const handleBookingContinue = () => {
  if (bookingStep === 1) {
    setBookingStep(2);
    return;
  }

  if (bookingStep === 2) {
    if (!validateGuestDetails()) return;

    setBookingStep(3);
    return;
  }

  if (bookingStep === 3) {
    // Demo confirmation only.
    // Actual payment requires backend + payment gateway integration.
    setBookingSuccess(true);
  }
};

const closeBooking = () => {
  setSelectedStay(null);
  setBookingStep(1);
  setBookingSuccess(false);
  setPaymentMethod("upi");
  setFormErrors({});
};
  return (
    <div className="min-h-screen bg-[#f4f7fc] font-[Poppins] text-slate-800">

      {/* YOUR EXISTING NAVBAR */}
      <Navbar />

      {/* SEARCH HERO */}
      <section className="relative overflow-visible bg-[#073b82] pb-9 pt-9 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
            backgroundSize: "25px 25px"
          }}
        />

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-orange-200">
              <Sparkles size={13} /> Explore stays with RaahiTrip
            </span>
            <h1 className="mt-4 text-2xl font-extrabold sm:text-4xl">
              Find your perfect stay in {activeDestination}
              <span className="text-[#ff922d]">.</span>
            </h1>
            <p className="mt-2 text-xs text-white/70 sm:text-sm">
              Hotels, rooms, tents and dharamshalas — all in one place.
            </p>
          </div>

          <div className="grid gap-2 rounded-2xl bg-white p-2 shadow-2xl md:grid-cols-[1.3fr_1fr_1fr_1fr_auto]">
            <div className="relative min-w-0">
              <label className="flex min-w-0 items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
                <MapPin className="shrink-0 text-[#ff6b22]" size={20} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">Destination</span>
                  <input
                    value={destination}
                    onFocus={() => setDestinationSuggestions(true)}
                    onChange={(e) => { setDestination(e.target.value); setDestinationSuggestions(true); }}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); setActiveDestination(destination.trim() || "Haridwar"); setDestinationSuggestions(false); clearFilters(); } }}
                    className="w-full bg-transparent text-sm font-bold text-[#073b82] outline-none"
                    placeholder="Where are you going?"
                  />
                </span>
              </label>
              {destinationSuggestions && (
                <div className="absolute left-0 right-0 top-full z-40 mt-2 max-h-60 overflow-y-auto rounded-xl border border-slate-100 bg-white p-2 text-slate-700 shadow-2xl">
                  {[
                    { name: "Haridwar", sub: "Uttarakhand" },
                    { name: "Ayodhya", sub: "Uttar Pradesh" },
                    { name: "Varanasi", sub: "Uttar Pradesh · Banaras / Kashi" },
                    { name: "Banaras", sub: "Uttar Pradesh · Varanasi" },
                    { name: "Rishikesh", sub: "Uttarakhand" }
                  ].filter((item) => !destination.trim() || `${item.name} ${item.sub}`.toLowerCase().includes(destination.toLowerCase()))
                    .map((item) => (
                      <button key={item.name} type="button" onClick={() => { setDestination(item.name); setActiveDestination(item.name); setDestinationSuggestions(false); clearFilters(); }} className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left hover:bg-orange-50">
                        <span><span className="block text-xs font-bold text-[#073b82]">{item.name}</span><span className="text-[10px] text-slate-400">{item.sub}</span></span>
                        <MapPin size={14} className="text-[#ff6b22]" />
                      </button>
                    ))}
                  {!["Haridwar", "Ayodhya", "Varanasi", "Banaras", "Rishikesh"].some((name) => name.toLowerCase() === destination.trim().toLowerCase()) && destination.trim() && (
                    <button type="button" onClick={() => { setActiveDestination(destination.trim()); setDestinationSuggestions(false); clearFilters(); }} className="w-full rounded-lg px-3 py-2 text-left text-xs font-semibold text-[#ff5f18] hover:bg-orange-50">Search “{destination.trim()}”</button>
                  )}
                </div>
              )}
            </div>

            <label className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
              <CalendarDays className="shrink-0 text-[#ff6b22]" size={19} />
              <span className="min-w-0 flex-1">
                <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">Check-in</span>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-transparent text-xs font-bold text-[#073b82] outline-none"
                />
              </span>
            </label>

            <label className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
              <CalendarDays className="shrink-0 text-[#ff6b22]" size={19} />
              <span className="min-w-0 flex-1">
                <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">Check-out</span>
                <input
                  type="date"
                  min={checkIn}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-transparent text-xs font-bold text-[#073b82] outline-none"
                />
              </span>
            </label>

            <button
              onClick={() => setGuestOpen(!guestOpen)}
              className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-left"
            >
              <Users className="text-[#ff6b22]" size={20} />
              <span className="min-w-0 flex-1">
                <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">Guests & Rooms</span>
                <span className="block text-xs font-bold text-[#073b82]">{adults} Guests · {rooms} Rooms</span>
              </span>
              <ChevronDown size={14} className="text-slate-400" />
            </button>

            <button onClick={() => { setActiveDestination(destination.trim() || "Haridwar"); setDestinationSuggestions(false); setGuestOpen(false); clearFilters(); }} className="flex min-h-[55px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-6 text-sm font-extrabold text-white transition hover:brightness-105 active:scale-[.98]">
              <Search size={18} /> Search
            </button>
          </div>

          {guestOpen && (
            <div className="absolute right-4 top-full z-30 mt-2 w-[270px] rounded-2xl bg-white p-5 text-slate-800 shadow-2xl">
              {[
                { label: "Adults", value: adults, setter: setAdults },
                { label: "Rooms", value: rooms, setter: setRooms }
              ].map((item) => (
                <div key={item.label} className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-semibold">{item.label}</span>
                  <div className="flex items-center gap-3">
                    <button onClick={() => item.setter(Math.max(1, item.value - 1))} className="grid h-8 w-8 place-items-center rounded-full border"><Minus size={14}/></button>
                    <span className="w-4 text-center text-sm font-bold">{item.value}</span>
                    <button onClick={() => item.setter(item.value + 1)} className="grid h-8 w-8 place-items-center rounded-full border"><Plus size={14}/></button>
                  </div>
                </div>
              ))}
              <button onClick={() => setGuestOpen(false)} className="w-full rounded-lg bg-[#073b82] py-2.5 text-xs font-bold text-white">Done</button>
            </div>
          )}
        </div>
      </section>

      {/* RESULTS */}
      <main className="mx-auto max-w-[1440px] px-4 py-7 sm:px-6 lg:px-8">

        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="mb-2 flex items-center gap-2 text-[11px] text-slate-400">
              <span>Home</span><ChevronRight size={12}/><span>Stays</span><ChevronRight size={12}/>
              <span className="font-semibold text-[#073b82]">{activeDestination}</span>
            </div>
            <h2 className="text-xl font-extrabold text-[#073b82] sm:text-2xl">
              Stays in {activeDestination}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {filtered.length} properties · {dateLabel(checkIn)} – {dateLabel(checkOut)} · {adults} adults · {rooms} room
            </p>
          </div>

          <button
            onClick={() => setMobileFilter(true)}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#073b82] lg:hidden"
          >
            <SlidersHorizontal size={15}/> Filters
          </button>
        </div>

        {/* CATEGORY TABS */}
        <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
          {categories.map(({ name, icon: Icon }) => (
            <button
              key={name}
              onClick={() => setCategory(name)}
              className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-3 text-xs font-bold transition ${
                category === name
                  ? "border-[#073b82] bg-[#073b82] text-white shadow-lg shadow-blue-900/15"
                  : "border-slate-200 bg-white text-slate-600 hover:border-[#ff922d] hover:text-[#073b82]"
              }`}
            >
              <Icon size={16}/> {name}
            </button>
          ))}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[255px_minmax(0,1fr)]">

          {/* FILTER SIDEBAR */}
          <aside className={`${mobileFilter ? "fixed inset-0 z-[60] flex items-end bg-black/50" : "hidden"} lg:sticky lg:top-24 lg:block lg:bg-transparent`}>
            <div className={`${mobileFilter ? "max-h-[88vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5" : "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"}`}>
              <div className="mb-5 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-extrabold text-[#073b82]">
                  <SlidersHorizontal size={17}/> Filters
                </h3>
                <div className="flex items-center gap-3">
                  <button onClick={clearFilters} className="text-[11px] font-bold text-[#ff5f18]">Clear all</button>
                  <button onClick={() => setMobileFilter(false)} className="lg:hidden"><X size={20}/></button>
                </div>
              </div>

              <div className="border-b border-slate-100 pb-5">
                <h4 className="mb-3 text-sm font-bold text-slate-800">Your budget (per night)</h4>
                <div className="mb-3 flex justify-between text-xs">
                  <span className="text-slate-400">₹1,000</span>
                  <strong className="text-[#073b82]">Up to {money(maxPrice)}</strong>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="7000"
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-[#ff5f18]"
                />
              </div>

              <div className="border-b border-slate-100 py-5">
                <h4 className="mb-3 text-sm font-bold">Guest rating</h4>
                {[0, 4, 4.5, 4.7].map((rating) => (
                  <label key={rating} className="flex cursor-pointer items-center gap-2 py-2 text-sm text-slate-600">
                    <input type="radio" name="rating" checked={minRating === rating} onChange={() => setMinRating(rating)} className="accent-[#073b82]"/>
                    {rating === 0 ? "Any rating" : `${rating}+ rating`}
                  </label>
                ))}
              </div>

              <div className="border-b border-slate-100 py-5">
                <h4 className="mb-3 text-sm font-bold">Popular facilities</h4>
                {facilities.map((facility) => (
                  <CheckFilter key={facility} label={facility} checked={selectedFacilities.includes(facility)} onChange={() => toggleFacility(facility)}/>
                ))}
              </div>

              <div className="py-5">
                <h4 className="mb-3 text-sm font-bold">Booking preferences</h4>
                <CheckFilter label="Breakfast included" checked={breakfast} onChange={() => setBreakfast(!breakfast)}/>
                <CheckFilter label="Free cancellation" checked={cancellation} onChange={() => setCancellation(!cancellation)}/>
              </div>

              <button onClick={() => setMobileFilter(false)} className="w-full rounded-xl bg-[#073b82] py-3 text-xs font-bold text-white lg:hidden">
                Show {filtered.length} stays
              </button>
            </div>
          </aside>

          {/* LISTINGS */}
          <section className="min-w-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3">
              <div>
                <p className="text-sm font-extrabold text-[#073b82]">{filtered.length} stays found</p>
                <p className="text-[10px] text-slate-400">Compare your favourite places to stay</p>
              </div>
              <div className="flex items-center gap-2">
                <ArrowUpDown size={15} className="text-[#ff5f18]"/>
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="max-w-[165px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 outline-none">
                  <option value="recommended">Recommended</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Top rated</option>
                </select>
              </div>
            </div>

            <div className="mb-4 flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 p-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#073b82]">
                <ShieldCheck size={20}/>
              </span>
              <div>
                <p className="text-xs font-bold text-[#073b82]">Book your stay with confidence</p>
                <p className="mt-0.5 text-[10px] text-slate-500">Compare room details, facilities and total prices before booking.</p>
              </div>
            </div>

            <div className="space-y-4">
              {filtered.map((item) => (
                <StayCard
                  key={item.id}
                  item={item}
               onOpen={(item) => {
  setSelectedStay(item);
  setBookingStep(1);
  setBookingSuccess(false);
}}
                  saved={saved.includes(item.id)}
                  onSave={(id) => setSaved((old) => old.includes(id) ? old.filter((x) => x !== id) : [...old, id])}
                />
              ))}
            </div>

            {!filtered.length && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
                <Search size={35} className="mx-auto text-slate-300"/>
                <h3 className="mt-4 font-bold text-[#073b82]">No stays found</h3>
                <p className="mt-2 text-xs text-slate-500">Try changing your filters.</p>
                <button onClick={clearFilters} className="mt-4 rounded-xl bg-[#073b82] px-5 py-3 text-xs font-bold text-white">Clear filters</button>
              </div>
            )}
          </section>
        </div>

        {/* TRUST STRIP */}
        <div className="mt-12 grid gap-5 rounded-2xl bg-[#073b82] p-6 text-white sm:grid-cols-3 sm:p-8">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-[#ff922d]" size={26}/>
            <div><p className="text-sm font-bold">Secure booking</p><p className="mt-1 text-[10px] text-white/60">A smoother booking experience.</p></div>
          </div>
          <div className="flex items-center gap-3">
            <BadgeCheck className="text-[#ff922d]" size={26}/>
            <div><p className="text-sm font-bold">Transparent pricing</p><p className="mt-1 text-[10px] text-white/60">See total prices clearly.</p></div>
          </div>
          <div className="flex items-center gap-3">
            <MapPinned className="text-[#ff922d]" size={26}/>
            <div><p className="text-sm font-bold">Explore more stays</p><p className="mt-1 text-[10px] text-white/60">Hotels, tents and dharamshalas.</p></div>
          </div>
        </div>
      </main>

      {/* ROOM DETAILS */}
     
{/* BOOKING MODAL */}
{selectedStay && (
<div
  className="fixed inset-x-0 bottom-0 top-[80px] z-40 flex items-center justify-center bg-slate-950/75 p-2 backdrop-blur-md sm:p-4"
  onClick={closeBooking}
>
    <div
      className="relative flex max-h-[95dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:max-h-[92vh] sm:rounded-3xl"
      onClick={(e) => e.stopPropagation()}
    >
      {/* HEADER */}
      <div className="shrink-0 border-b border-slate-100 bg-white px-5 py-4 sm:px-7">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#ff5f18]">
              RAAHITRIP BOOKING
            </p>
            <h2 className="mt-1 text-lg font-extrabold text-[#073b82] sm:text-xl">
              {bookingSuccess
                ? "Booking request submitted"
                : "Complete your booking"}
            </h2>
          </div>

          <button
            onClick={closeBooking}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-rose-50 hover:text-rose-500"
          >
            <X size={19} />
          </button>
        </div>

        {!bookingSuccess && (
          <div className="mt-5 grid grid-cols-3 gap-2">
            {["Stay details", "Guest details", "Payment"].map(
              (step, index) => {
                const number = index + 1;
                const active = bookingStep === number;
                const completed = bookingStep > number;

                return (
                  <div key={step}>
                    <div className="mb-2 flex items-center gap-2">
                      <span
                        className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                          active || completed
                            ? "bg-[#073b82] text-white"
                            : "bg-slate-100 text-slate-400"
                        }`}
                      >
                        {completed ? <Check size={14} /> : number}
                      </span>

                      <span
                        className={`text-[10px] font-bold sm:text-xs ${
                          active
                            ? "text-[#073b82]"
                            : "text-slate-400"
                        }`}
                      >
                        {step}
                      </span>
                    </div>

                    <div className="h-1 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={`h-full rounded-full transition-all ${
                          completed || active
                            ? "w-full bg-[#ff5f18]"
                            : "w-0"
                        }`}
                      />
                    </div>
                  </div>
                );
              }
            )}
          </div>
        )}
      </div>

      {/* SCROLLABLE CONTENT */}
      <div
        className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#94a3b8 #f1f5f9",
        }}
      >
        {bookingSuccess ? (
          /* SUCCESS SCREEN */
          <div className="py-8 text-center sm:py-12">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-50 text-emerald-600">
              <Check size={42} strokeWidth={3} />
            </div>

            <h3 className="mt-6 text-2xl font-extrabold text-[#073b82]">
              Thank you, {guestDetails.fullName.split(" ")[0]}!
            </h3>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">
              Your demo booking request has been submitted successfully.
              This is not a confirmed reservation or payment.
            </p>

            <div className="mx-auto mt-7 max-w-sm rounded-2xl border border-slate-200 bg-slate-50 p-5 text-left">
              <p className="text-xs font-bold text-slate-400">
                BOOKING SUMMARY
              </p>

              <h4 className="mt-2 font-extrabold text-[#073b82]">
                {selectedStay.name}
              </h4>

              <p className="mt-1 text-xs text-slate-500">
                {selectedStay.room}
              </p>

              <div className="mt-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Guest</span>
                  <strong>{guestDetails.fullName}</strong>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Email</span>
                  <strong className="max-w-[65%] break-all text-right">
                    {guestDetails.email}
                  </strong>
                </div>

                <div className="flex justify-between">
                  <span className="text-slate-500">Payment method</span>
                  <strong>
                    {paymentMethod === "upi"
                      ? "UPI"
                      : paymentMethod === "card"
                      ? "Card"
                      : "Pay at Hotel"}
                  </strong>
                </div>

                <div className="flex justify-between border-t border-slate-200 pt-3">
                  <span className="font-bold">Total amount</span>
                  <strong className="text-lg text-[#ff5f18]">
                    {money(selectedStay.price + selectedStay.taxes)}
                  </strong>
                </div>
              </div>
            </div>

            <button
              onClick={closeBooking}
              className="mt-7 w-full max-w-sm rounded-xl bg-[#073b82] py-3.5 text-sm font-bold text-white transition hover:bg-blue-900"
            >
              Back to stays
            </button>
          </div>
        ) : (
          <>
            {/* STEP 1: STAY DETAILS */}
            {bookingStep === 1 && (
              <div>
                <div className="overflow-hidden rounded-2xl border border-slate-200 sm:flex">
                  <img
                    src={selectedStay.image}
                    alt={selectedStay.name}
                    className="h-48 w-full object-cover sm:h-auto sm:w-48"
                  />

                  <div className="min-w-0 flex-1 p-4">
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-bold text-[#ff5f18]">
                      {selectedStay.type}
                    </span>

                    <h3 className="mt-3 text-lg font-extrabold text-[#073b82]">
                      {selectedStay.name}
                    </h3>

                    <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                      <MapPin size={14} className="text-[#ff5f18]" />
                      {selectedStay.location}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                      <span className="flex items-center gap-1">
                        <Star size={13} className="text-amber-500" fill="currentColor" />
                        {selectedStay.rating}
                      </span>
                      <span>{selectedStay.bed}</span>
                      <span>{selectedStay.size}</span>
                    </div>
                  </div>
                </div>

                <h3 className="mb-3 mt-6 font-extrabold text-[#073b82]">
                  Your stay information
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-slate-50 p-4">
                    <CalendarDays className="mb-2 text-[#ff5f18]" size={20} />
                    <p className="text-[10px] text-slate-400">Check-in</p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      {dateLabel(checkIn)}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4">
                    <CalendarDays className="mb-2 text-[#ff5f18]" size={20} />
                    <p className="text-[10px] text-slate-400">Check-out</p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      {dateLabel(checkOut)}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4">
                    <Users className="mb-2 text-[#ff5f18]" size={20} />
                    <p className="text-[10px] text-slate-400">Guests</p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      {adults} Adults
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 p-4">
                    <BedDouble className="mb-2 text-[#ff5f18]" size={20} />
                    <p className="text-[10px] text-slate-400">Rooms</p>
                    <p className="mt-1 text-sm font-bold text-slate-800">
                      {rooms} Rooms
                    </p>
                  </div>
                </div>

                <div className="mt-5 rounded-2xl border border-blue-100 bg-[#f5f8ff] p-4">
                  <h4 className="font-bold text-[#073b82]">
                    Price breakdown
                  </h4>

                  <div className="mt-4 space-y-3 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Room price</span>
                      <strong>{money(selectedStay.price)}</strong>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">Taxes & fees</span>
                      <strong>{money(selectedStay.taxes)}</strong>
                    </div>

                    <div className="flex justify-between border-t border-blue-100 pt-3">
                      <strong className="text-sm text-[#073b82]">
                        Total amount
                      </strong>
                      <strong className="text-xl text-[#ff5f18]">
                        {money(selectedStay.price + selectedStay.taxes)}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: GUEST DETAILS */}
            {bookingStep === 2 && (
              <div>
                <div className="mb-6">
                  <h3 className="text-xl font-extrabold text-[#073b82]">
                    Who is checking in?
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-slate-500">
                    Enter the primary guest details for this reservation.
                  </p>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="mb-2 block text-xs font-bold text-slate-700">
                      Full name *
                    </label>

                    <input
                      name="fullName"
                      value={guestDetails.fullName}
                      onChange={updateGuestDetails}
                      placeholder="Enter guest full name"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#073b82] focus:ring-2 focus:ring-blue-100"
                    />

                    {formErrors.fullName && (
                      <p className="mt-1 text-[11px] text-rose-500">
                        {formErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold text-slate-700">
                      Email address *
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={guestDetails.email}
                      onChange={updateGuestDetails}
                      placeholder="example@email.com"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-[#073b82] focus:ring-2 focus:ring-blue-100"
                    />

                    {formErrors.email && (
                      <p className="mt-1 text-[11px] text-rose-500">
                        {formErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold text-slate-700">
                      Mobile number *
                    </label>

                    <div className="flex overflow-hidden rounded-xl border border-slate-200 focus-within:border-[#073b82] focus-within:ring-2 focus-within:ring-blue-100">
                      <span className="flex items-center border-r border-slate-200 bg-slate-50 px-4 text-sm font-bold text-slate-600">
                        +91
                      </span>

                      <input
                        type="tel"
                        inputMode="numeric"
                        maxLength={10}
                        name="phone"
                        value={guestDetails.phone}
                        onChange={(e) =>
                          updateGuestDetails({
                            target: {
                              name: "phone",
                              value: e.target.value.replace(/\D/g, ""),
                            },
                          })
                        }
                        placeholder="10-digit mobile number"
                        className="min-w-0 flex-1 px-4 py-3 text-sm outline-none"
                      />
                    </div>

                    {formErrors.phone && (
                      <p className="mt-1 text-[11px] text-rose-500">
                        {formErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-bold text-slate-700">
                      Special requests (optional)
                    </label>

                    <textarea
                      name="specialRequest"
                      value={guestDetails.specialRequest}
                      onChange={updateGuestDetails}
                      rows={3}
                      placeholder="Any special requirements?"
                      className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#073b82] focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-3 rounded-xl bg-blue-50 p-4">
                  <ShieldCheck className="shrink-0 text-[#073b82]" size={20} />
                  <p className="text-[11px] leading-5 text-slate-600">
                    Your contact information will be used for booking-related
                    communication.
                  </p>
                </div>
              </div>
            )}

            {/* STEP 3: PAYMENT */}
            {bookingStep === 3 && (
              <div>
                <h3 className="text-xl font-extrabold text-[#073b82]">
                  Choose payment method
                </h3>

                <p className="mt-2 text-xs text-slate-500">
                  Select how you would like to pay for your stay.
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    {
                      id: "upi",
                      title: "UPI",
                      subtitle: "Google Pay, PhonePe, Paytm",
                      icon: "₹",
                    },
                    {
                      id: "card",
                      title: "Credit / Debit Card",
                      subtitle: "Visa, Mastercard and RuPay",
                      icon: "▤",
                    },
                    {
                      id: "hotel",
                      title: "Pay at Hotel",
                      subtitle: "Pay directly at the property",
                      icon: "⌂",
                    },
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                        paymentMethod === method.id
                          ? "border-[#073b82] bg-blue-50 ring-2 ring-blue-100"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-xl font-extrabold text-[#073b82] shadow-sm">
                        {method.icon}
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-slate-800">
                          {method.title}
                        </span>
                        <span className="mt-1 block text-[10px] text-slate-500">
                          {method.subtitle}
                        </span>
                      </span>

                      <span
                        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                          paymentMethod === method.id
                            ? "border-[#073b82] bg-[#073b82] text-white"
                            : "border-slate-300"
                        }`}
                      >
                        {paymentMethod === method.id && <Check size={12} />}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl bg-[#f5f8ff] p-5">
                  <h4 className="font-bold text-[#073b82]">
                    Final payment summary
                  </h4>

                  <div className="mt-4 space-y-3 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Guest</span>
                      <strong>{guestDetails.fullName}</strong>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">Room</span>
                      <strong className="max-w-[65%] text-right">
                        {selectedStay.room}
                      </strong>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-slate-500">Payment method</span>
                      <strong>
                        {paymentMethod === "upi"
                          ? "UPI"
                          : paymentMethod === "card"
                          ? "Card"
                          : "Pay at Hotel"}
                      </strong>
                    </div>

                    <div className="flex justify-between border-t border-blue-100 pt-3">
                      <strong className="text-sm">Total payable</strong>
                      <strong className="text-xl text-[#ff5f18]">
                        {money(selectedStay.price + selectedStay.taxes)}
                      </strong>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-[10px] leading-5 text-slate-400">
                  Demo mode: No actual payment will be collected. A real
                  payment gateway must be connected before accepting payments.
                </p>
              </div>
            )}
          </>
        )}
      </div>

      {/* STICKY FOOTER */}
      {!bookingSuccess && (
        <div className="shrink-0 border-t border-slate-100 bg-white px-5 py-4 sm:px-7">
          <div className="flex items-center justify-between gap-3">
            {bookingStep > 1 ? (
              <button
                onClick={() => setBookingStep((step) => step - 1)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-xs font-bold text-slate-600 transition hover:bg-slate-50"
              >
                <ChevronLeft size={16} />
                Back
              </button>
            ) : (
              <button
                onClick={closeBooking}
                className="rounded-xl px-3 py-3 text-xs font-bold text-slate-500 hover:bg-slate-50"
              >
                Cancel
              </button>
            )}

            <button
              onClick={handleBookingContinue}
              className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff922d] to-[#ff5f18] px-5 py-3 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:shadow-orange-500/30 sm:flex-none sm:min-w-[190px]"
            >
              {bookingStep === 3
                ? "Confirm booking"
                : bookingStep === 2
                ? "Continue to payment"
                : "Continue to guest details"}

              <ChevronRight size={17} />
            </button>
          </div>

          <p className="mt-2 text-center text-[9px] text-slate-400">
            <ShieldCheck size={11} className="mr-1 inline" />
            Your booking details are handled securely.
          </p>
        </div>
      )}
    </div>
  </div>
)}

    </div>
  );
}
