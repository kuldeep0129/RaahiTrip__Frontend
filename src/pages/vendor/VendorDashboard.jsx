
import {
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  Bell,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Hotel,
  IndianRupee,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Star,
  TrendingDown,
  TrendingUp,
  Users,
  X,
} from "lucide-react";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { logout } from "../../features/auth/authSlice";

import BookingManagement from "./BookingManagement";
import CustomerManagement from "./CustomerManagement";
import RoomManagement from "./RoomManagement";

const VendorDashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector((state) => state.auth.user);

  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [period, setPeriod] = useState("Daily");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  // Dynamic vendor details
  const vendorName =
    user?.firstName ||
    user?.name ||
    user?.fullName ||
    "Hotel Partner";

  const vendorEmail = user?.email || "Vendor Account";

  // Logout Function
  const handleLogout = () => {
    // Clear Redux authentication state
    dispatch(logout());

    // Clear old/legacy authentication keys
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");

    sessionStorage.removeItem("accessToken");
    sessionStorage.removeItem("refreshToken");

    // Close modal and mobile sidebar
    setShowLogoutConfirm(false);
    setMobileOpen(false);

    // Redirect to Home
    navigate("/", { replace: true });
  };

  // Demo data: Replace with API response when backend is connected.
  const dashboardData = {
    Daily: {
      revenue: "₹12,500",
      revenueChange: "+8.5%",
      revenueTrend: "up",

      bookings: 8,
      bookingsChange: "+2 today",
      bookingsTrend: "up",

      roomsBooked: 12,
      totalRooms: 41,
      roomsChange: "29% booked",

      rating: "4.8",
      ratingChange: "Customer rating",

      availableRooms: 29,
      confirmedBookings: 6,
      pendingBookings: 2,
      cancelledBookings: 0,

      chartTitle: "Daily Booking Activity",
      chartSubtitle: "Booking activity across the week",
      chart: [
        { day: "Mon", value: 5 },
        { day: "Tue", value: 8 },
        { day: "Wed", value: 6 },
        { day: "Thu", value: 10 },
        { day: "Fri", value: 7 },
        { day: "Sat", value: 12 },
        { day: "Sun", value: 8 },
      ],
    },

    Monthly: {
      revenue: "₹3,85,000",
      revenueChange: "+14.2%",
      revenueTrend: "up",

      bookings: 186,
      bookingsChange: "+18 this month",
      bookingsTrend: "up",

      roomsBooked: 31,
      totalRooms: 41,
      roomsChange: "76% booked",

      rating: "4.8",
      ratingChange: "Customer rating",

      availableRooms: 10,
      confirmedBookings: 156,
      pendingBookings: 22,
      cancelledBookings: 8,

      chartTitle: "Monthly Booking Activity",
      chartSubtitle: "Bookings over the last 6 months",
      chart: [
        { day: "Jul", value: 65 },
        { day: "Aug", value: 80 },
        { day: "Sep", value: 72 },
        { day: "Oct", value: 95 },
        { day: "Nov", value: 110 },
        { day: "Dec", value: 186 },
      ],
    },
  };

  const currentData = dashboardData[period];

  const bookings = [
    {
      id: "#RT1024",
      guest: "Rahul Sharma",
      room: "Deluxe Room",
      checkIn: "20 Dec 2026",
      checkOut: "22 Dec 2026",
      amount: "₹4,500",
      status: "Confirmed",
    },
    {
      id: "#RT1025",
      guest: "Priya Verma",
      room: "Premium Suite",
      checkIn: "21 Dec 2026",
      checkOut: "24 Dec 2026",
      amount: "₹8,500",
      status: "Pending",
    },
    {
      id: "#RT1026",
      guest: "Amit Kumar",
      room: "Standard Room",
      checkIn: "22 Dec 2026",
      checkOut: "23 Dec 2026",
      amount: "₹2,500",
      status: "Confirmed",
    },
    {
      id: "#RT1027",
      guest: "Neha Singh",
      room: "Deluxe Room",
      checkIn: "23 Dec 2026",
      checkOut: "25 Dec 2026",
      amount: "₹5,000",
      status: "Cancelled",
    },
  ];

  const stats = [
    {
      title: period === "Daily" ? "Today's Revenue" : "Monthly Revenue",
      value: currentData.revenue,
      subtitle: "Total revenue",
      icon: IndianRupee,
      change: currentData.revenueChange,
      trend: currentData.revenueTrend,
    },
    {
      title: period === "Daily" ? "Today's Bookings" : "Monthly Bookings",
      value: currentData.bookings,
      subtitle: "Total reservations",
      icon: CalendarCheck,
      change: currentData.bookingsChange,
      trend: currentData.bookingsTrend,
    },
    {
      title: "Total Rooms Booked",
      value: `${currentData.roomsBooked} / ${currentData.totalRooms}`,
      subtitle: `${currentData.availableRooms} rooms available`,
      icon: BedDouble,
      change: currentData.roomsChange,
      trend: "up",
    },
    {
      title: "Average Rating",
      value: currentData.rating,
      subtitle: currentData.ratingChange,
      icon: Star,
      change: "Customer feedback",
      trend: "up",
    },
  ];

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Bookings", icon: CalendarCheck },
    { name: "Rooms", icon: BedDouble },
    { name: "Customers", icon: Users },
    { name: "Settings", icon: Settings },
  ];

  const handleMenuClick = (name) => {
    setActiveMenu(name);
    setMobileOpen(false);
  };

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

  const maxChartValue = Math.max(
    ...currentData.chart.map((item) => item.value)
  );

  // Sidebar Component
  const Sidebar = () => (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-18 items-center justify-between border-b border-slate-100 px-1">
        <img
          src="/RaahiTrip_Full_logo.png"
          alt="RaahiTrip"
          className="h-[95px] w-[350px] object-contain object-left"
        />

        <button
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-2 text-[#061F48] hover:bg-slate-100 lg:hidden"
          aria-label="Close sidebar"
        >
          <X size={21} />
        </button>
      </div>

      <div className="px-4 py-6">
        <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
          Main Menu
        </p>

        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = activeMenu === item.name;

            return (
              <button
                key={item.name}
                onClick={() => handleMenuClick(item.name)}
                className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-[#FD8502] text-white shadow-sm"
                    : "text-[#061F48] hover:bg-orange-50 hover:text-[#FD8502]"
                }`}
              >
                <Icon size={19} />
                {item.name}

                {active && (
                  <ArrowRight size={16} className="ml-auto" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Vendor Profile and Logout */}
      <div className="mt-auto border-t border-slate-100 p-4">
        <div className="mb-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[#FD8502]">
            <Hotel size={20} />
          </div>

          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[#061F48]">
              {vendorName}
            </p>

            <p className="truncate text-xs text-slate-500">
              {vendorEmail}
            </p>
          </div>
        </div>

        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-[#061F48] transition hover:bg-red-50 hover:text-red-600"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#061F48]">

      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 border-r border-slate-200 lg:block">
        <Sidebar />
      </aside>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-[#061F48]/40"
            onClick={() => setMobileOpen(false)}
          />

          <div className="absolute inset-y-0 left-0 w-72 shadow-xl">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="min-h-screen lg:ml-64">

        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 hover:bg-orange-50 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-[#061F48]">
                {activeMenu}
              </h2>

              <p className="hidden text-xs text-slate-500 sm:block">
                Manage your hotel business
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="relative rounded-xl border border-slate-200 p-2.5 text-[#061F48] hover:border-[#FD8502] hover:text-[#FD8502]"
              aria-label="Notifications"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#FD8502]" />
            </button>

            <div className="hidden items-center gap-3 border-l border-slate-200 pl-4 sm:flex">
              <div className="text-right">
                <p className="text-sm font-bold text-[#061F48]">
                  {vendorName}
                </p>

                <p className="text-xs text-slate-500">
                  Vendor
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 font-bold text-[#FD8502]">
                {vendorName
                  .split(" ")
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((part) => part[0]?.toUpperCase())
                  .join("") || "HP"}
              </div>
            </div>
          </div>
        </header>

        {/* Bookings Section */}
        {activeMenu === "Bookings" ? (
          <div className="p-4 sm:p-6 lg:p-8">
            <BookingManagement />
          </div>

        ) : activeMenu === "Rooms" ? (
          <div className="p-4 sm:p-6 lg:p-8">
            <RoomManagement />
          </div>

        ) : activeMenu === "Customers" ? (
          <div className="p-4 sm:p-6 lg:p-8">
            <CustomerManagement />
          </div>

        ) : activeMenu === "Dashboard" ? (

          <div className="space-y-7 p-4 sm:p-6 lg:p-8">

            {/* Welcome and Period Switch */}
            <section className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
              <div>
                <p className="mb-1 text-sm font-medium text-slate-500">
                  {today}
                </p>

                <h1 className="text-2xl font-extrabold text-[#061F48] sm:text-3xl">
                  Welcome Back, {vendorName}!
                </h1>

                <p className="mt-2 text-sm text-slate-500">
                  Here's what's happening with your hotel.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Daily / Monthly Toggle */}
                <div className="flex rounded-xl border border-slate-200 bg-white p-1">
                  {["Daily", "Monthly"].map((item) => (
                    <button
                      key={item}
                      onClick={() => setPeriod(item)}
                      className={`rounded-lg px-5 py-2.5 text-sm font-bold transition ${
                        period === item
                          ? "bg-[#FD8502] text-white shadow-sm"
                          : "text-[#061F48] hover:bg-orange-50"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => handleMenuClick("Bookings")}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#FD8502] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#e97800]"
                >
                  <CalendarCheck size={18} />
                  View Bookings
                  <ArrowRight size={17} />
                </button>
              </div>
            </section>

            {/* Selected Period Label */}
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#FD8502]" />

              <p className="text-sm font-semibold text-[#061F48]">
                {period === "Daily"
                  ? "Today's Performance"
                  : "This Month's Performance"}
              </p>

              <span className="text-xs text-slate-400">
                ({period === "Daily" ? "Daily overview" : "Monthly overview"})
              </span>
            </div>

            {/* Stats Cards */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-orange-200 hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-[#FD8502]">
                        <Icon size={22} />
                      </div>

                      <span className="flex items-center gap-1 rounded-lg bg-orange-50 px-2.5 py-1 text-xs font-bold text-[#FD8502]">
                        {stat.trend === "down" ? (
                          <TrendingDown size={13} />
                        ) : (
                          <TrendingUp size={13} />
                        )}

                        {stat.change}
                      </span>
                    </div>

                    <p className="mt-5 text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>

                    <h3 className="mt-1 text-2xl font-extrabold text-[#061F48]">
                      {stat.value}
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      {stat.subtitle}
                    </p>
                  </div>
                );
              })}
            </section>

            {/* Booking Chart and Quick Actions */}
            <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">

              {/* Chart */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 xl:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#061F48]">
                      {currentData.chartTitle}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {currentData.chartSubtitle}
                    </p>
                  </div>

                  <span className="rounded-lg bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#FD8502]">
                    {period} View
                  </span>
                </div>

                <div className="mt-8 flex h-52 items-end justify-between gap-3">
                  {currentData.chart.map((item) => (
                    <div
                      key={item.day}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <span className="text-xs font-bold text-[#061F48]">
                        {item.value}
                      </span>

                      <div className="flex h-full w-full items-end justify-center">
                        <div
                          className="w-full max-w-12 rounded-t-lg bg-[#FD8502] transition-all duration-500 hover:bg-[#061F48]"
                          style={{
                            height: `${Math.max(
                              (item.value / maxChartValue) * 100,
                              5
                            )}%`,
                          }}
                        />
                      </div>

                      <span className="text-xs font-medium text-slate-500">
                        {item.day}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-bold text-[#061F48]">
                  Quick Actions
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Manage your hotel easily
                </p>

                <div className="mt-5 space-y-3">
                  <button
                    onClick={() => handleMenuClick("Bookings")}
                    className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-4 text-left transition hover:border-[#FD8502] hover:bg-orange-50"
                  >
                    <div className="flex items-center gap-3">
                      <CalendarCheck className="text-[#FD8502]" size={20} />

                      <span className="text-sm font-semibold text-[#061F48]">
                        Manage Bookings
                      </span>
                    </div>

                    <ArrowUpRight size={18} />
                  </button>

                  <button
                    onClick={() => handleMenuClick("Rooms")}
                    className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-4 text-left transition hover:border-[#FD8502] hover:bg-orange-50"
                  >
                    <div className="flex items-center gap-3">
                      <BedDouble className="text-[#FD8502]" size={20} />

                      <span className="text-sm font-semibold text-[#061F48]">
                        Manage Rooms
                      </span>
                    </div>

                    <ArrowUpRight size={18} />
                  </button>

                  <button
                    onClick={() => handleMenuClick("Customers")}
                    className="flex w-full items-center justify-between rounded-xl border border-slate-200 p-4 text-left transition hover:border-[#FD8502] hover:bg-orange-50"
                  >
                    <div className="flex items-center gap-3">
                      <Users className="text-[#FD8502]" size={20} />

                      <span className="text-sm font-semibold text-[#061F48]">
                        View Customers
                      </span>
                    </div>

                    <ArrowUpRight size={18} />
                  </button>
                </div>
              </div>
            </section>

            {/* Room Overview */}
            <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">

              <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold text-[#061F48]">
                      Room Booking Overview
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {period === "Daily"
                        ? "Today's room booking status"
                        : "Monthly room booking status"}
                    </p>
                  </div>

                  <span className="rounded-lg bg-orange-50 px-3 py-1.5 text-xs font-bold text-[#FD8502]">
                    {Math.round(
                      (currentData.roomsBooked / currentData.totalRooms) * 100
                    )}% Booked
                  </span>
                </div>

                <div className="mt-7">
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-semibold text-[#061F48]">
                      Total Rooms Booked
                    </span>

                    <span className="font-bold text-[#061F48]">
                      {currentData.roomsBooked} / {currentData.totalRooms}
                    </span>
                  </div>

                  <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#FD8502] transition-all duration-500"
                      style={{
                        width: `${
                          (currentData.roomsBooked /
                            currentData.totalRooms) *
                          100
                        }%`,
                      }}
                    />
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-orange-50 p-4">
                      <p className="text-xs font-medium text-slate-500">
                        Booked Rooms
                      </p>

                      <p className="mt-1 text-2xl font-extrabold text-[#FD8502]">
                        {currentData.roomsBooked}
                      </p>
                    </div>

                    <div className="rounded-xl bg-slate-50 p-4">
                      <p className="text-xs font-medium text-slate-500">
                        Available Rooms
                      </p>

                      <p className="mt-1 text-2xl font-extrabold text-[#061F48]">
                        {currentData.availableRooms}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Booking Status */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-bold text-[#061F48]">
                  Booking Status
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {period} booking summary
                </p>

                <div className="mt-5 space-y-5">
                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium text-slate-600">
                        Confirmed
                      </span>

                      <span className="font-bold text-[#061F48]">
                        {currentData.confirmedBookings}
                      </span>
                    </div>

                    <div className="h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-green-500"
                        style={{
                          width: `${
                            (currentData.confirmedBookings /
                              currentData.bookings) *
                            100
                          }%`,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium text-slate-600">
                        Pending
                      </span>

                      <span className="font-bold text-[#061F48]">
                        {currentData.pendingBookings}
                      </span>
                    </div>

                    <div className="h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-[#FD8502]"
                        style={{
                          width: `${
                            (currentData.pendingBookings /
                              currentData.bookings) *
                            100
                          }%`,
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium text-slate-600">
                        Cancelled
                      </span>

                      <span className="font-bold text-[#061F48]">
                        {currentData.cancelledBookings}
                      </span>
                    </div>

                    <div className="h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-red-400"
                        style={{
                          width: `${
                            (currentData.cancelledBookings /
                              currentData.bookings) *
                            100
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Recent Bookings */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5 sm:p-6">
                <div>
                  <h3 className="text-lg font-bold text-[#061F48]">
                    Recent Bookings
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Latest customer reservations
                  </p>
                </div>

                <button
                  onClick={() => handleMenuClick("Bookings")}
                  className="flex items-center gap-2 text-sm font-bold text-[#FD8502] hover:text-[#061F48]"
                >
                  View All <ArrowRight size={17} />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left">
                  <thead className="bg-slate-50">
                    <tr className="text-xs font-bold uppercase tracking-wide text-slate-500">
                      <th className="px-6 py-4">Booking ID</th>
                      <th className="px-6 py-4">Guest</th>
                      <th className="px-6 py-4">Room</th>
                      <th className="px-6 py-4">Check In / Out</th>
                      <th className="px-6 py-4">Amount</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {bookings.map((booking) => (
                      <tr
                        key={booking.id}
                        className="transition hover:bg-orange-50/40"
                      >
                        <td className="px-6 py-4 text-sm font-bold text-[#061F48]">
                          {booking.id}
                        </td>

                        <td className="px-6 py-4 text-sm font-semibold text-[#061F48]">
                          {booking.guest}
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-600">
                          {booking.room}
                        </td>

                        <td className="px-6 py-4 text-xs text-slate-600">
                          <div className="flex items-center gap-1">
                            <Clock size={13} className="text-[#FD8502]" />
                            {booking.checkIn}
                          </div>

                          <div className="mt-1 pl-4">
                            {booking.checkOut}
                          </div>
                        </td>

                        <td className="px-6 py-4 text-sm font-bold text-[#061F48]">
                          {booking.amount}
                        </td>

                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold ${
                              booking.status === "Confirmed"
                                ? "bg-green-50 text-green-700"
                                : booking.status === "Pending"
                                ? "bg-orange-50 text-[#FD8502]"
                                : "bg-red-50 text-red-600"
                            }`}
                          >
                            {booking.status === "Confirmed" && (
                              <CheckCircle2 size={13} />
                            )}

                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

        ) : (

          /* Settings Section */
          <div className="p-4 sm:p-6 lg:p-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-[#FD8502]">
                <Settings size={27} />
              </div>

              <h2 className="text-xl font-bold text-[#061F48]">
                {activeMenu}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                {activeMenu} management section.
              </p>

              <p className="mt-4 text-sm text-slate-400">
                Connect your {activeMenu.toLowerCase()} functionality here.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061F48]/50 p-4 backdrop-blur-sm"
          onClick={() => setShowLogoutConfirm(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600">
              <LogOut size={26} />
            </div>

            <h3 className="mt-5 text-center text-xl font-extrabold text-[#061F48]">
              Confirm Logout
            </h3>

            <p className="mt-2 text-center text-sm leading-6 text-slate-500">
              Are you sure you want to logout from your RaahiTrip Vendor
              account?
            </p>

            <div className="mt-7 flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-[#061F48] transition hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                onClick={handleLogout}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VendorDashboard;
