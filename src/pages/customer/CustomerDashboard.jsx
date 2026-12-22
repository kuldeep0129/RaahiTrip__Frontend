
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarDays,
  ChevronRight,
  Headphones,
  Heart,
  Hotel,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Plane,
  Search,
  Settings,
  Star,
  UserRound,
  Wallet,
  X,
  ShieldCheck
} from "lucide-react";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { logout } from "../../features/auth/authSlice";

const stats = [
  {
    title: "Total Bookings",
    value: "12",
    detail: "All your reservations",
    icon: CalendarDays,
    color: "bg-blue-50 text-[#061F48]"
  },
  {
    title: "Upcoming Trips",
    value: "03",
    detail: "Your next adventures",
    icon: Plane,
    color: "bg-orange-50 text-[#FD8502]"
  },
  {
    title: "Wishlist",
    value: "08",
    detail: "Saved destinations",
    icon: Heart,
    color: "bg-rose-50 text-rose-500"
  },
  {
    title: "Total Spent",
    value: "₹24,500",
    detail: "Your travel expenses",
    icon: Wallet,
    color: "bg-emerald-50 text-emerald-600"
  }
];

const bookings = [
  {
    id: "RT-2026-001",
    name: "Luxury Camp, Haridwar",
    location: "Haridwar, Uttarakhand",
    date: "15 Jan - 18 Jan, 2027",
    amount: "₹6,500",
    status: "Confirmed",
    image:
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=500"
  },
  {
    id: "RT-2026-002",
    name: "Mountain Resort",
    location: "Rishikesh, Uttarakhand",
    date: "25 Feb - 28 Feb, 2027",
    amount: "₹9,800",
    status: "Pending",
    image:
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=500"
  }
];

const menuItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "My Bookings", icon: CalendarDays },
  { label: "Explore Destinations", icon: MapPin },
  { label: "My Wishlist", icon: Heart },
  { label: "My Profile", icon: UserRound },
  { label: "Settings", icon: Settings }
];

export default function CustomerDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Overview");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);

  // Get actual logged-in user details
  const firstName =
    user?.firstName ||
    user?.name?.split(" ")[0] ||
    "Traveler";

  const fullName =
    user?.displayName ||
    user?.fullName ||
    user?.name ||
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") ||
    "RaahiTrip Customer";

  const profileImage =
    user?.profileImageUrl ||
    user?.pictureUrl ||
    user?.imageUrl ||
    "https://ui-avatars.com/api/?name=Traveler&background=FD8502&color=fff";

  // LOGOUT FUNCTION
  const handleLogout = () => {
    dispatch(logout());

    setSidebarOpen(false);
    setShowLogoutConfirm(false);

    navigate("/", {
      replace: true
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-[#061F48]">

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#061F48]/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col bg-[#061F48] text-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* LOGO */}
        <div className="flex h-[82px] items-center justify-between border-b border-white/10 px-6">
          <img
            src="/RaahiTrip_Full_logo.png"
            alt="RaahiTrip"
            className="w-[175px] object-contain brightness-0 invert"
          />

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        {/* USER INFO */}
        <div className="mx-5 mt-5 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.06] p-3">
          <img
            src={profileImage}
            alt={fullName}
            className="h-10 w-10 rounded-xl object-cover"
          />

          <div className="min-w-0">
            <p className="truncate text-xs font-bold">{fullName}</p>
            <p className="mt-1 text-[10px] text-blue-200/60">
              Customer Account
            </p>
          </div>
        </div>

        {/* MENU */}
        <div className="px-5 py-7">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-blue-200/50">
            Main Menu
          </p>

          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = activeMenu === item.label;

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setActiveMenu(item.label);
                    setSidebarOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all ${
                    active
                      ? "bg-[#FD8502] text-white shadow-lg shadow-orange-500/20"
                      : "text-blue-100/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  {item.label}

                  {active && (
                    <ChevronRight size={16} className="ml-auto" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* SIDEBAR FOOTER */}
        <div className="mt-auto p-5">
          <div className="rounded-2xl border border-white/10 bg-white/[0.07] p-4">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FD8502]">
              <Headphones size={20} />
            </div>

            <h3 className="text-sm font-bold">Need Help?</h3>

            <p className="mt-1 text-xs leading-5 text-blue-100/60">
              Our travel support team is here for you.
            </p>

            <button
              type="button"
              className="mt-3 flex items-center gap-2 text-xs font-bold text-[#FD8502]"
            >
              Contact Support <ArrowRight size={14} />
            </button>
          </div>

          {/* LOGOUT BUTTON */}
          <button
            type="button"
            onClick={() => setShowLogoutConfirm(true)}
            className="mt-5 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500/10 hover:text-red-400"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div className="min-h-screen lg:ml-[270px]">

        {/* TOP HEADER */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-gray-100 bg-white/95 px-4 backdrop-blur-xl sm:px-7 lg:px-9">

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl bg-gray-100 p-2.5 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={21} />
            </button>

            <div>
              <h2 className="text-sm font-extrabold sm:text-base">
                Customer Dashboard
              </h2>
              <p className="hidden text-xs text-gray-400 sm:block">
                Manage your travel experience
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              className="hidden h-10 items-center gap-2 rounded-xl bg-gray-50 px-3 text-xs text-gray-400 md:flex"
            >
              <Search size={16} />
              Search anything...
            </button>

            <button
              type="button"
              className="relative rounded-xl border border-gray-100 p-2.5 transition hover:bg-orange-50"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#FD8502]" />
            </button>

            <div className="flex items-center gap-2.5">
              <img
                src={profileImage}
                alt={fullName}
                className="h-10 w-10 rounded-xl object-cover"
              />

              <div className="hidden sm:block">
                <p className="text-xs font-extrabold">{fullName}</p>
                <p className="text-[10px] text-gray-400">Customer</p>
              </div>
            </div>
          </div>
        </header>

        {/* DASHBOARD CONTENT */}
        <main className="mx-auto max-w-[1500px] space-y-7 p-4 sm:p-7 lg:p-9">

          {/* WELCOME SECTION */}
          <section className="relative overflow-hidden rounded-[25px] bg-[#061F48] p-6 text-white shadow-xl shadow-blue-950/10 sm:p-9">
            <div className="pointer-events-none absolute -right-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />

            <div className="pointer-events-none absolute -bottom-28 right-40 h-60 w-60 rounded-full bg-[#FD8502]/20 blur-[70px]" />

            <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-orange-200">
                  <Star size={12} className="fill-[#FD8502] text-[#FD8502]" />
                  Your Travel Space
                </span>

                <h1 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                  Welcome back, {firstName}!
                  <span className="text-[#FD8502]"> ✨</span>
                </h1>

                <p className="mt-2 max-w-xl text-xs leading-6 text-blue-100/70 sm:text-sm">
                  Your next adventure is waiting. Explore destinations,
                  manage bookings and create unforgettable memories.
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#FD8502] px-5 py-3 text-xs font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-1 hover:bg-orange-600"
                >
                  Explore Destinations
                  <ArrowUpRight size={17} />
                </button>
              </div>

              <div className="hidden w-[180px] shrink-0 items-center justify-center md:flex">
                <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/20 bg-white/10">
                  <Plane size={65} className="rotate-[-15deg] text-[#FD8502]" />
                </div>
              </div>
            </div>
          </section>

          {/* STATISTICS */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold">Your Overview</h2>
                <p className="mt-1 text-xs text-gray-400">
                  A quick look at your travel activities
                </p>
              </div>

              <span className="rounded-lg bg-white px-3 py-2 text-[10px] font-bold text-gray-500 shadow-sm">
                All Time
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}>
                        <Icon size={21} />
                      </div>

                      <ArrowUpRight
                        size={18}
                        className="text-gray-300 transition group-hover:text-[#FD8502]"
                      />
                    </div>

                    <p className="mt-5 text-2xl font-extrabold tracking-tight text-[#061F48]">
                      {stat.value}
                    </p>

                    <h3 className="mt-1 text-xs font-bold text-gray-500">
                      {stat.title}
                    </h3>

                    <p className="mt-1 text-[10px] text-gray-400">
                      {stat.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* UPCOMING TRIP */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold">Your Upcoming Trips</h2>
                <p className="mt-1 text-xs text-gray-400">
                  Get ready for your next journey
                </p>
              </div>

              <button
                type="button"
                className="flex items-center gap-1 text-xs font-bold text-[#FD8502] hover:text-[#061F48]"
              >
                View All <ArrowRight size={15} />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-lg"
                >
                  <div className="flex flex-col sm:flex-row">
                    <div className="relative h-48 shrink-0 sm:h-auto sm:w-[190px]">
                      <img
                        src={booking.image}
                        alt={booking.name}
                        className="h-full w-full object-cover"
                      />

                      <span className="absolute left-3 top-3 rounded-lg bg-white/95 px-3 py-1.5 text-[10px] font-bold text-[#061F48]">
                        {booking.id}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-extrabold">
                            {booking.name}
                          </h3>

                          <span
                            className={`shrink-0 rounded-full px-2.5 py-1 text-[9px] font-bold ${
                              booking.status === "Confirmed"
                                ? "bg-emerald-50 text-emerald-600"
                                : "bg-orange-50 text-[#FD8502]"
                            }`}
                          >
                            {booking.status}
                          </span>
                        </div>

                        <p className="mt-2 flex items-center gap-1.5 text-xs text-gray-400">
                          <MapPin size={14} className="text-[#FD8502]" />
                          {booking.location}
                        </p>

                        <p className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-gray-500">
                          <CalendarDays size={14} />
                          {booking.date}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                        <div>
                          <p className="text-[10px] text-gray-400">Total Amount</p>
                          <p className="mt-1 text-base font-extrabold text-[#061F48]">
                            {booking.amount}
                          </p>
                        </div>

                        <button
                          type="button"
                          className="rounded-xl bg-[#061F48] px-4 py-2.5 text-[10px] font-bold text-white transition hover:bg-[#FD8502]"
                        >
                          View Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* QUICK ACTIONS */}
          <section>
            <div className="mb-4">
              <h2 className="text-lg font-extrabold">Quick Actions</h2>
              <p className="mt-1 text-xs text-gray-400">
                Everything you need in one place
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { title: "Find Hotels", icon: Hotel, color: "text-[#FD8502]", bg: "bg-orange-50" },
                { title: "Explore Places", icon: MapPin, color: "text-[#061F48]", bg: "bg-blue-50" },
                { title: "My Wishlist", icon: Heart, color: "text-rose-500", bg: "bg-rose-50" },
                { title: "My Profile", icon: UserRound, color: "text-emerald-600", bg: "bg-emerald-50" }
              ].map((action) => {
                const Icon = action.icon;

                return (
                  <button
                    type="button"
                    key={action.title}
                    className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-[#FD8502]/30 hover:shadow-lg"
                  >
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${action.bg} ${action.color}`}>
                      <Icon size={22} />
                    </div>

                    <span className="flex-1 text-xs font-extrabold">
                      {action.title}
                    </span>

                    <ChevronRight size={17} className="text-gray-300" />
                  </button>
                );
              })}
            </div>
          </section>

          {/* FOOTER */}
          <footer className="flex flex-col justify-between gap-2 border-t border-gray-200 py-5 text-[10px] text-gray-400 sm:flex-row">
            <p>© {new Date().getFullYear()} RaahiTrip. All rights reserved.</p>
            <p>Explore. Experience. Enjoy.</p>
          </footer>

        </main>
      </div>

      {/* LOGOUT CONFIRMATION MODAL */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061F48]/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-[380px] rounded-3xl bg-white p-6 shadow-2xl">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-500">
              <LogOut size={25} />
            </div>

            <h3 className="mt-4 text-center text-lg font-extrabold text-[#061F48]">
              Logout Confirmation
            </h3>

            <p className="mt-2 text-center text-sm leading-6 text-gray-500">
              Are you sure you want to logout from your RaahiTrip account?
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleLogout}
                className="rounded-xl bg-red-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-600"
              >
                Yes, Logout
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
