
import { useMemo, useState } from "react";
import {
  Search,
  CalendarDays,
  Users,
  BedDouble,
  IndianRupee,
  Eye,
  Check,
  X,
  Clock,
  CheckCircle2,
  XCircle,
  LogIn,
  LogOut,
  Download,
  Filter,
  ChevronDown,
  Phone,
  Mail,
  MapPin,
  CreditCard,
  FileText,
  CalendarCheck,
  CircleAlert,
  MoreHorizontal,
  RotateCcw,
} from "lucide-react";

const initialBookings = [
  {
    id: "RT-2026-1048",
    guest: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    phone: "+91 98765 43210",
    initials: "RS",
    room: "Deluxe Mountain View",
    roomNo: "204",
    guests: 2,
    adults: 2,
    children: 0,
    checkIn: "2026-12-20",
    checkOut: "2026-12-23",
    nights: 3,
    amount: 12500,
    paid: 12500,
    payment: "Paid",
    method: "UPI",
    status: "Confirmed",
    bookedOn: "2026-12-15",
    specialRequest: "Mountain-facing room preferred.",
  },
  {
    id: "RT-2026-1047",
    guest: "Priya Verma",
    email: "priya.verma@example.com",
    phone: "+91 98765 12345",
    initials: "PV",
    room: "Premium Suite",
    roomNo: "301",
    guests: 2,
    adults: 2,
    children: 0,
    checkIn: "2026-12-20",
    checkOut: "2026-12-22",
    nights: 2,
    amount: 9800,
    paid: 0,
    payment: "Pending",
    method: "Pay at Hotel",
    status: "Pending",
    bookedOn: "2026-12-18",
    specialRequest: "Early check-in requested.",
  },
  {
    id: "RT-2026-1046",
    guest: "Amit Kumar",
    email: "amit.kumar@example.com",
    phone: "+91 98111 22334",
    initials: "AK",
    room: "Executive Room",
    roomNo: "105",
    guests: 3,
    adults: 2,
    children: 1,
    checkIn: "2026-12-21",
    checkOut: "2026-12-24",
    nights: 3,
    amount: 8400,
    paid: 8400,
    payment: "Paid",
    method: "Card",
    status: "Confirmed",
    bookedOn: "2026-12-16",
    specialRequest: "Extra bed required.",
  },
  {
    id: "RT-2026-1045",
    guest: "Sneha Gupta",
    email: "sneha.gupta@example.com",
    phone: "+91 98989 12345",
    initials: "SG",
    room: "Deluxe Double Room",
    roomNo: "108",
    guests: 2,
    adults: 2,
    children: 0,
    checkIn: "2026-12-22",
    checkOut: "2026-12-25",
    nights: 3,
    amount: 11200,
    paid: 0,
    payment: "Refunded",
    method: "UPI",
    status: "Cancelled",
    bookedOn: "2026-12-14",
    specialRequest: "No special requests.",
  },
  {
    id: "RT-2026-1044",
    guest: "Karan Mehta",
    email: "karan.mehta@example.com",
    phone: "+91 98100 55443",
    initials: "KM",
    room: "Premium Suite",
    roomNo: "302",
    guests: 2,
    adults: 2,
    children: 0,
    checkIn: "2026-12-19",
    checkOut: "2026-12-22",
    nights: 3,
    amount: 15000,
    paid: 15000,
    payment: "Paid",
    method: "UPI",
    status: "Checked-in",
    bookedOn: "2026-12-10",
    specialRequest: "Late dinner requested.",
  },
  {
    id: "RT-2026-1043",
    guest: "Neha Kapoor",
    email: "neha.kapoor@example.com",
    phone: "+91 98770 11223",
    initials: "NK",
    room: "Deluxe Mountain View",
    roomNo: "205",
    guests: 2,
    adults: 2,
    children: 0,
    checkIn: "2026-12-16",
    checkOut: "2026-12-19",
    nights: 3,
    amount: 10500,
    paid: 10500,
    payment: "Paid",
    method: "Card",
    status: "Completed",
    bookedOn: "2026-12-08",
    specialRequest: "Airport pickup requested.",
  },
];

const tabs = [
  "All",
  "Pending",
  "Confirmed",
  "Checked-in",
  "Completed",
  "Cancelled",
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const statusClasses = {
  Pending: "bg-amber-50 text-amber-700",
  Confirmed: "bg-[#edf2f8] text-[#03295c]",
  "Checked-in": "bg-emerald-50 text-emerald-700",
  Completed: "bg-slate-100 text-slate-600",
  Cancelled: "bg-red-50 text-red-600",
};

const paymentClasses = {
  Paid: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Refunded: "bg-slate-100 text-slate-600",
};

function BookingManagement() {
  const [bookings, setBookings] = useState(initialBookings);
  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);
  const [actionMessage, setActionMessage] = useState("");

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) => {
      const matchesTab =
        activeTab === "All" || booking.status === activeTab;

      const searchText = [
        booking.id,
        booking.guest,
        booking.email,
        booking.phone,
        booking.room,
        booking.roomNo,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      const matchesDate =
        !dateFilter ||
        booking.checkIn === dateFilter ||
        booking.checkOut === dateFilter;

      return matchesTab && matchesSearch && matchesDate;
    });
  }, [bookings, activeTab, search, dateFilter]);

  const counts = useMemo(() => {
    return {
      All: bookings.length,
      Pending: bookings.filter((b) => b.status === "Pending").length,
      Confirmed: bookings.filter((b) => b.status === "Confirmed").length,
      "Checked-in": bookings.filter((b) => b.status === "Checked-in").length,
      Completed: bookings.filter((b) => b.status === "Completed").length,
      Cancelled: bookings.filter((b) => b.status === "Cancelled").length,
    };
  }, [bookings]);

  const updateBooking = (id, updates, message) => {
    setBookings((current) =>
      current.map((booking) =>
        booking.id === id ? { ...booking, ...updates } : booking
      )
    );

    setSelectedBooking((current) =>
      current?.id === id ? { ...current, ...updates } : current
    );

    setActionMessage(message);

    window.setTimeout(() => setActionMessage(""), 3000);
  };

  const confirmBooking = (booking) => {
    updateBooking(
      booking.id,
      { status: "Confirmed" },
      `${booking.id} has been confirmed.`
    );
  };

  const cancelBooking = (booking) => {
    const accepted = window.confirm(
      `Are you sure you want to cancel booking ${booking.id}?`
    );

    if (!accepted) return;

    updateBooking(
      booking.id,
      { status: "Cancelled" },
      `${booking.id} has been cancelled.`
    );
  };

  const checkInBooking = (booking) => {
    updateBooking(
      booking.id,
      { status: "Checked-in" },
      `${booking.guest} has been checked in.`
    );
  };

  const checkOutBooking = (booking) => {
    updateBooking(
      booking.id,
      { status: "Completed" },
      `${booking.guest} has been checked out.`
    );
  };

  const exportBookings = () => {
    const headers = [
      "Booking ID",
      "Guest",
      "Email",
      "Phone",
      "Room",
      "Check In",
      "Check Out",
      "Amount",
      "Payment",
      "Status",
    ];

    const rows = filteredBookings.map((booking) => [
      booking.id,
      booking.guest,
      booking.email,
      booking.phone,
      booking.room,
      booking.checkIn,
      booking.checkOut,
      booking.amount,
      booking.payment,
      booking.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replaceAll('"', '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "raahitrip-bookings.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const openInvoice = (booking) => {
    setSelectedBooking(booking);
    setShowInvoice(true);
  };

  const clearFilters = () => {
    setSearch("");
    setDateFilter("");
    setActiveTab("All");
  };

  const closeDetails = () => {
    setSelectedBooking(null);
    setShowInvoice(false);
  };

  return (
    <div className="min-w-0 space-y-5">

      {/* PAGE HEADER */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-full bg-[#edf2f8] px-2.5 py-1 text-[9px] font-bold text-[#03295c]">
              BOOKING MANAGEMENT
            </span>
            <span className="text-[10px] text-slate-400">
              Live demo data
            </span>
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-[#03295c] sm:text-3xl">
            Bookings
          </h1>

          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Manage reservations, guest check-ins and check-outs.
          </p>
        </div>

        <button
          onClick={exportBookings}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#03295c] px-4 py-3 text-xs font-bold text-white transition hover:bg-[#0b3b70]"
        >
          <Download size={16} />
          Export Bookings
        </button>
      </div>

      {/* SUCCESS MESSAGE */}
      {actionMessage && (
        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
          <CheckCircle2 size={17} />
          {actionMessage}
        </div>
      )}

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          {
            title: "Total Bookings",
            value: counts.All,
            icon: CalendarCheck,
            color: "bg-[#edf2f8] text-[#03295c]",
          },
          {
            title: "Pending Requests",
            value: counts.Pending,
            icon: Clock,
            color: "bg-amber-50 text-amber-700",
          },
          {
            title: "Confirmed",
            value: counts.Confirmed,
            icon: CheckCircle2,
            color: "bg-emerald-50 text-emerald-700",
          },
          {
            title: "Checked-in",
            value: counts["Checked-in"],
            icon: LogIn,
            color: "bg-[#edf2f8] text-[#03295c]",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-[#e8edf2] bg-white p-4 shadow-sm sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.color}`}>
                  <Icon size={19} />
                </div>
                <span className="text-2xl font-extrabold text-[#03295c]">
                  {item.value}
                </span>
              </div>
              <p className="mt-4 text-[10px] font-semibold text-slate-500 sm:text-xs">
                {item.title}
              </p>
            </div>
          );
        })}
      </div>

      {/* FILTER AND SEARCH */}
      <div className="rounded-2xl border border-[#e8edf2] bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative min-w-0 flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search guest, booking ID, room..."
              className="h-11 w-full rounded-xl border border-[#e5eaf0] bg-[#f8f9fb] pl-10 pr-4 text-xs outline-none transition focus:border-[#03295c] focus:bg-white"
            />
          </div>

          <div className="flex gap-2">
            <div className="relative min-w-0 flex-1">
              <CalendarDays
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#e5eaf0] bg-white pl-9 pr-2 text-[10px] text-slate-600 outline-none focus:border-[#03295c] sm:w-[170px] sm:text-xs"
              />
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex h-11 items-center justify-center gap-2 rounded-xl border px-3 text-xs font-semibold transition ${
                showFilters
                  ? "border-[#03295c] bg-[#edf2f8] text-[#03295c]"
                  : "border-[#e5eaf0] text-slate-600 hover:bg-[#f7f8fa]"
              }`}
            >
              <Filter size={15} />
              <span className="hidden sm:inline">Filters</span>
              <ChevronDown size={14} />
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="mt-4 flex flex-col gap-3 border-t border-[#edf0f4] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[10px] font-bold text-[#03295c]">
                Booking filters
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Filter reservations by their current status and check-in date.
              </p>
            </div>

            <button
              onClick={clearFilters}
              className="flex items-center gap-2 self-start rounded-lg border border-[#e5eaf0] px-3 py-2 text-[10px] font-semibold text-slate-600 hover:bg-[#f7f8fa] sm:self-auto"
            >
              <RotateCcw size={13} />
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* STATUS TABS */}
      <div className="overflow-x-auto">
        <div className="flex min-w-max gap-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-[10px] font-bold transition sm:text-xs ${
                activeTab === tab
                  ? "bg-[#03295c] text-white shadow-sm"
                  : "border border-[#e5eaf0] bg-white text-slate-600 hover:bg-[#edf2f8] hover:text-[#03295c]"
              }`}
            >
              {tab}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[9px] ${
                  activeTab === tab
                    ? "bg-white/15 text-white"
                    : "bg-[#f1f3f6] text-slate-500"
                }`}
              >
                {counts[tab]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* BOOKING TABLE */}
      <div className="overflow-hidden rounded-2xl border border-[#e8edf2] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#edf0f4] p-4 sm:p-5">
          <div>
            <h3 className="text-sm font-bold text-[#03295c]">
              Reservation List
            </h3>
            <p className="mt-1 text-[10px] text-slate-500">
              Showing {filteredBookings.length} of {bookings.length} bookings
            </p>
          </div>

          <span className="rounded-lg bg-[#f5f7fa] px-3 py-2 text-[9px] font-semibold text-slate-500">
            Updated just now
          </span>
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[950px] text-left">
            <thead>
              <tr className="border-b border-[#edf0f4] bg-[#f8f9fb]">
                {[
                  "BOOKING / GUEST",
                  "ROOM DETAILS",
                  "CHECK-IN / OUT",
                  "AMOUNT",
                  "PAYMENT",
                  "STATUS",
                  "ACTION",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="whitespace-nowrap px-4 py-4 text-[9px] font-bold tracking-wider text-slate-400"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredBookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-b border-[#f0f2f5] transition hover:bg-[#fafbfd]"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf2f8] text-xs font-bold text-[#03295c]">
                        {booking.initials}
                      </div>
                      <div>
                        <p className="whitespace-nowrap text-[11px] font-bold text-slate-800">
                          {booking.guest}
                        </p>
                        <p className="mt-1 text-[9px] text-slate-400">
                          {booking.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <p className="whitespace-nowrap text-[10px] font-semibold text-slate-700">
                      {booking.room}
                    </p>
                    <p className="mt-1 text-[9px] text-slate-400">
                      Room {booking.roomNo} · {booking.guests} Guests
                    </p>
                  </td>

                  <td className="px-4 py-4">
                    <p className="whitespace-nowrap text-[10px] font-semibold text-slate-700">
                      {formatDate(booking.checkIn)}
                    </p>
                    <p className="mt-1 whitespace-nowrap text-[9px] text-slate-400">
                      to {formatDate(booking.checkOut)}
                    </p>
                  </td>

                  <td className="px-4 py-4">
                    <p className="whitespace-nowrap text-[11px] font-bold text-[#03295c]">
                      {formatCurrency(booking.amount)}
                    </p>
                    <p className="mt-1 text-[9px] text-slate-400">
                      {booking.nights} Nights
                    </p>
                  </td>

                  <td className="px-4 py-4">
                    <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[9px] font-bold ${paymentClasses[booking.payment] || paymentClasses.Pending}`}>
                      {booking.payment}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[9px] font-bold ${statusClasses[booking.status]}`}>
                      {booking.status}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <button
                      onClick={() => setSelectedBooking(booking)}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e5eaf0] text-[#03295c] transition hover:bg-[#edf2f8]"
                      title="View booking details"
                    >
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE BOOKING CARDS */}
        <div className="divide-y divide-[#edf0f4] md:hidden">
          {filteredBookings.map((booking) => (
            <div key={booking.id} className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf2f8] text-xs font-bold text-[#03295c]">
                    {booking.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-800">
                      {booking.guest}
                    </p>
                    <p className="mt-1 text-[9px] text-slate-400">
                      {booking.id}
                    </p>
                  </div>
                </div>

                <span className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-bold ${statusClasses[booking.status]}`}>
                  {booking.status}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#f8f9fb] p-3">
                <div>
                  <p className="text-[9px] text-slate-400">Room</p>
                  <p className="mt-1 text-[10px] font-semibold text-slate-700">
                    {booking.room}
                  </p>
                  <p className="mt-1 text-[9px] text-slate-400">
                    Room {booking.roomNo}
                  </p>
                </div>

                <div>
                  <p className="text-[9px] text-slate-400">Total Amount</p>
                  <p className="mt-1 text-sm font-extrabold text-[#03295c]">
                    {formatCurrency(booking.amount)}
                  </p>
                  <p className="mt-1 text-[9px] text-slate-400">
                    {booking.nights} Nights
                  </p>
                </div>

                <div>
                  <p className="text-[9px] text-slate-400">Check-in</p>
                  <p className="mt-1 text-[10px] font-semibold text-slate-700">
                    {formatDate(booking.checkIn)}
                  </p>
                </div>

                <div>
                  <p className="text-[9px] text-slate-400">Check-out</p>
                  <p className="mt-1 text-[10px] font-semibold text-slate-700">
                    {formatDate(booking.checkOut)}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-2">
                <span className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${paymentClasses[booking.payment] || paymentClasses.Pending}`}>
                  Payment: {booking.payment}
                </span>

                <button
                  onClick={() => setSelectedBooking(booking)}
                  className="flex items-center gap-1 rounded-lg border border-[#dfe5ec] px-3 py-2 text-[10px] font-bold text-[#03295c] hover:bg-[#edf2f8]"
                >
                  <Eye size={14} />
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredBookings.length === 0 && (
          <div className="px-4 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f1f3f6] text-slate-400">
              <CalendarDays size={25} />
            </div>
            <h3 className="mt-4 text-sm font-bold text-[#03295c]">
              No bookings found
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Try changing your search or filters.
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 text-xs font-bold text-[#03295c] hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>

      {/* BOOKING DETAILS MODAL */}
      {selectedBooking && !showInvoice && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[#07182b]/55 p-0 backdrop-blur-sm sm:items-center sm:p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDetails();
          }}
        >
          <div className="max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#edf0f4] bg-white p-4 sm:p-5">
              <div>
                <h2 className="text-base font-extrabold text-[#03295c]">
                  Booking Details
                </h2>
                <p className="mt-1 text-[10px] text-slate-400">
                  {selectedBooking.id}
                </p>
              </div>

              <button
                onClick={closeDetails}
                className="rounded-xl bg-[#f1f3f6] p-2 text-slate-600 hover:bg-slate-200"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5 p-4 sm:p-6">
              {/* GUEST */}
              <div className="flex flex-col gap-3 rounded-2xl bg-[#f5f7fa] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#03295c] text-sm font-bold text-white">
                    {selectedBooking.initials}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#03295c]">
                      {selectedBooking.guest}
                    </h3>
                    <p className="mt-1 text-[10px] text-slate-500">
                      Guest · {selectedBooking.guests} Persons
                    </p>
                  </div>
                </div>

                <span className={`self-start rounded-full px-3 py-1.5 text-[10px] font-bold sm:self-auto ${statusClasses[selectedBooking.status]}`}>
                  {selectedBooking.status}
                </span>
              </div>

              {/* CONTACT DETAILS */}
              <div>
                <h3 className="mb-3 text-xs font-bold text-[#03295c]">
                  Guest Information
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-xl border border-[#e9edf2] p-3">
                    <Mail size={16} className="text-[#03295c]" />
                    <div className="min-w-0">
                      <p className="text-[9px] text-slate-400">Email</p>
                      <p className="break-all text-[10px] font-semibold text-slate-700">
                        {selectedBooking.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#e9edf2] p-3">
                    <Phone size={16} className="text-[#03295c]" />
                    <div>
                      <p className="text-[9px] text-slate-400">Phone</p>
                      <p className="text-[10px] font-semibold text-slate-700">
                        {selectedBooking.phone}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* ROOM DETAILS */}
              <div>
                <h3 className="mb-3 text-xs font-bold text-[#03295c]">
                  Stay Information
                </h3>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    {
                      label: "Room Type",
                      value: selectedBooking.room,
                      icon: BedDouble,
                    },
                    {
                      label: "Room Number",
                      value: selectedBooking.roomNo,
                      icon: Hotel,
                    },
                    {
                      label: "Guests",
                      value: `${selectedBooking.adults} Adults, ${selectedBooking.children} Children`,
                      icon: Users,
                    },
                    {
                      label: "Check-in",
                      value: formatDate(selectedBooking.checkIn),
                      icon: LogIn,
                    },
                    {
                      label: "Check-out",
                      value: formatDate(selectedBooking.checkOut),
                      icon: LogOut,
                    },
                    {
                      label: "Duration",
                      value: `${selectedBooking.nights} Nights`,
                      icon: CalendarDays,
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="rounded-xl border border-[#e9edf2] p-3"
                      >
                        <Icon size={15} className="text-[#03295c]" />
                        <p className="mt-2 text-[9px] text-slate-400">
                          {item.label}
                        </p>
                        <p className="mt-1 break-words text-[10px] font-bold text-slate-700">
                          {item.value}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* PAYMENT */}
              <div>
                <h3 className="mb-3 text-xs font-bold text-[#03295c]">
                  Payment Summary
                </h3>

                <div className="rounded-xl border border-[#e9edf2] p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Total Booking Amount</span>
                    <span className="font-bold text-[#03295c]">
                      {formatCurrency(selectedBooking.amount)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Amount Paid</span>
                    <span className="font-semibold text-emerald-700">
                      {formatCurrency(selectedBooking.paid)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between text-xs">
                    <span className="text-slate-500">Payment Method</span>
                    <span className="font-semibold text-slate-700">
                      {selectedBooking.method}
                    </span>
                  </div>

                  <div className="my-3 border-t border-dashed border-[#dfe5ec]" />

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#03295c]">
                      Balance Due
                    </span>
                    <span className="text-sm font-extrabold text-[#03295c]">
                      {formatCurrency(
                        Math.max(0, selectedBooking.amount - selectedBooking.paid)
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* SPECIAL REQUEST */}
              <div className="rounded-xl border border-[#e9edf2] p-4">
                <p className="text-[10px] font-bold text-[#03295c]">
                  Special Request
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-500">
                  {selectedBooking.specialRequest}
                </p>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-col gap-2 border-t border-[#edf0f4] pt-4 sm:flex-row sm:flex-wrap sm:justify-between">
                <button
                  onClick={() => openInvoice(selectedBooking)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#dfe5ec] px-4 py-3 text-xs font-bold text-[#03295c] hover:bg-[#f5f7fa]"
                >
                  <FileText size={15} />
                  View Invoice
                </button>

                <div className="flex flex-col gap-2 sm:flex-row">
                  {selectedBooking.status === "Pending" && (
                    <>
                      <button
                        onClick={() => cancelBooking(selectedBooking)}
                        className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-xs font-bold text-red-600 hover:bg-red-50"
                      >
                        <X size={15} />
                        Reject
                      </button>

                      <button
                        onClick={() => confirmBooking(selectedBooking)}
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#03295c] px-4 py-3 text-xs font-bold text-white hover:bg-[#0b3b70]"
                      >
                        <Check size={15} />
                        Confirm Booking
                      </button>
                    </>
                  )}

                  {selectedBooking.status === "Confirmed" && (
                    <>
                      <button
                        onClick={() => cancelBooking(selectedBooking)}
                        className="flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-xs font-bold text-red-600 hover:bg-red-50"
                      >
                        <X size={15} />
                        Cancel
                      </button>

                      <button
                        onClick={() => checkInBooking(selectedBooking)}
                        className="flex items-center justify-center gap-2 rounded-xl bg-[#03295c] px-4 py-3 text-xs font-bold text-white hover:bg-[#0b3b70]"
                      >
                        <LogIn size={15} />
                        Check-in Guest
                      </button>
                    </>
                  )}

                  {selectedBooking.status === "Checked-in" && (
                    <button
                      onClick={() => checkOutBooking(selectedBooking)}
                      className="flex items-center justify-center gap-2 rounded-xl bg-[#03295c] px-4 py-3 text-xs font-bold text-white hover:bg-[#0b3b70]"
                    >
                      <LogOut size={15} />
                      Check-out Guest
                    </button>
                  )}

                  {["Completed", "Cancelled"].includes(selectedBooking.status) && (
                    <span className="flex items-center gap-2 rounded-xl bg-[#f5f7fa] px-4 py-3 text-[10px] font-semibold text-slate-500">
                      <CheckCircle2 size={15} />
                      Booking is {selectedBooking.status.toLowerCase()}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* INVOICE MODAL */}
      {showInvoice && selectedBooking && (
        <div className="fixed inset-0 z-[110] flex items-end justify-center bg-[#07182b]/60 p-0 backdrop-blur-sm sm:items-center sm:p-4">
          <div className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-2xl sm:p-7">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-extrabold text-[#03295c]">
                  Booking Invoice
                </h2>
                <p className="mt-1 text-[10px] text-slate-400">
                  Demo invoice preview
                </p>
              </div>

              <button
                onClick={() => setShowInvoice(false)}
                className="rounded-xl bg-[#f1f3f6] p-2 text-slate-600"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6 rounded-xl border border-[#e5eaf0] p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-dashed border-[#dfe5ec] pb-4">
                <div>
                  <h3 className="text-xl font-extrabold text-[#03295c]">
                    RaahiTrip
                  </h3>
                  <p className="mt-1 text-[9px] text-slate-400">
                    Hotel Booking Invoice
                  </p>
                </div>

                <span className="rounded-lg bg-[#edf2f8] px-3 py-2 text-[9px] font-bold text-[#03295c]">
                  DEMO
                </span>
              </div>

              <div className="mt-4 flex justify-between gap-3">
                <div>
                  <p className="text-[9px] text-slate-400">Invoice To</p>
                  <p className="mt-1 text-xs font-bold text-slate-800">
                    {selectedBooking.guest}
                  </p>
                  <p className="mt-1 text-[9px] text-slate-500">
                    {selectedBooking.email}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-[9px] text-slate-400">Booking ID</p>
                  <p className="mt-1 text-[10px] font-bold text-[#03295c]">
                    {selectedBooking.id}
                  </p>
                  <p className="mt-1 text-[9px] text-slate-500">
                    {formatDate(selectedBooking.bookedOn)}
                  </p>
                </div>
              </div>

              <div className="mt-6 overflow-hidden rounded-lg border border-[#e9edf2]">
                <div className="grid grid-cols-[1fr_auto] bg-[#f5f7fa] px-3 py-3 text-[9px] font-bold text-slate-500">
                  <span>DESCRIPTION</span>
                  <span>AMOUNT</span>
                </div>

                <div className="grid grid-cols-[1fr_auto] gap-2 px-3 py-4">
                  <div>
                    <p className="text-[10px] font-bold text-slate-700">
                      {selectedBooking.room}
                    </p>
                    <p className="mt-1 text-[9px] text-slate-400">
                      {selectedBooking.nights} nights · Room {selectedBooking.roomNo}
                    </p>
                    <p className="mt-1 text-[9px] text-slate-400">
                      {formatDate(selectedBooking.checkIn)} – {formatDate(selectedBooking.checkOut)}
                    </p>
                  </div>
                  <p className="text-[10px] font-bold text-[#03295c]">
                    {formatCurrency(selectedBooking.amount)}
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Total Amount</span>
                  <span className="font-bold text-[#03295c]">
                    {formatCurrency(selectedBooking.amount)}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Paid Amount</span>
                  <span className="font-semibold text-emerald-700">
                    {formatCurrency(selectedBooking.paid)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-dashed border-[#dfe5ec] pt-3 text-sm">
                  <span className="font-bold text-[#03295c]">Balance Due</span>
                  <span className="font-extrabold text-[#03295c]">
                    {formatCurrency(
                      Math.max(0, selectedBooking.amount - selectedBooking.paid)
                    )}
                  </span>
                </div>
              </div>

              <p className="mt-6 text-center text-[9px] text-slate-400">
                This is a demo invoice generated for the RaahiTrip partner portal.
              </p>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setShowInvoice(false)}
                className="flex-1 rounded-xl border border-[#dfe5ec] py-3 text-xs font-bold text-[#03295c]"
              >
                Back
              </button>
              <button
                onClick={() => window.print()}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#03295c] py-3 text-xs font-bold text-white hover:bg-[#0b3b70]"
              >
                <Download size={15} />
                Print Invoice
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BookingManagement;
