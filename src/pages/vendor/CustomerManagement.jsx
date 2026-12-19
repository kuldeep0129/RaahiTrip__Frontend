
import {
    BedDouble,
    CalendarDays,
    ChevronDown,
    Clock,
    Eye,
    Filter,
    IndianRupee,
    Mail,
    MapPin,
    Phone,
    Search,
    Trash2,
    UserCheck,
    Users,
    X
} from "lucide-react";
import { useMemo, useState } from "react";

const initialCustomers = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "+91 9876543210",
    city: "Delhi",
    joined: "12 Dec 2026",
    bookings: 5,
    spent: 42500,
    status: "Active",
    image: "https://i.pravatar.cc/150?img=12",
    lastBooking: "18 Dec 2026",
    address: "Connaught Place, New Delhi",
    history: [
      { id: "BK-1001", hotel: "Mountain View Resort", date: "18 Dec 2026", amount: 12500, status: "Confirmed" },
      { id: "BK-0982", hotel: "Royal Palace Hotel", date: "10 Dec 2026", amount: 8500, status: "Completed" },
      { id: "BK-0911", hotel: "Green Valley Stay", date: "02 Dec 2026", amount: 21500, status: "Completed" },
    ],
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    phone: "+91 9876501234",
    city: "Mumbai",
    joined: "05 Dec 2026",
    bookings: 3,
    spent: 28600,
    status: "Active",
    image: "https://i.pravatar.cc/150?img=47",
    lastBooking: "17 Dec 2026",
    address: "Andheri West, Mumbai",
    history: [
      { id: "BK-1002", hotel: "Ocean Breeze Resort", date: "17 Dec 2026", amount: 9600, status: "Confirmed" },
      { id: "BK-0872", hotel: "City Comfort Hotel", date: "08 Dec 2026", amount: 19000, status: "Completed" },
    ],
  },
  {
    id: 3,
    name: "Amit Patel",
    email: "amit.patel@gmail.com",
    phone: "+91 9988776655",
    city: "Ahmedabad",
    joined: "28 Nov 2026",
    bookings: 2,
    spent: 15400,
    status: "Active",
    image: "https://i.pravatar.cc/150?img=13",
    lastBooking: "15 Dec 2026",
    address: "Navrangpura, Ahmedabad",
    history: [
      { id: "BK-1003", hotel: "Royal Palace Hotel", date: "15 Dec 2026", amount: 15400, status: "Completed" },
    ],
  },
  {
    id: 4,
    name: "Sneha Gupta",
    email: "sneha.gupta@gmail.com",
    phone: "+91 9123456780",
    city: "Jaipur",
    joined: "20 Nov 2026",
    bookings: 0,
    spent: 0,
    status: "Inactive",
    image: "https://i.pravatar.cc/150?img=44",
    lastBooking: "No bookings",
    address: "Malviya Nagar, Jaipur",
    history: [],
  },
  {
    id: 5,
    name: "Vikram Singh",
    email: "vikram.singh@gmail.com",
    phone: "+91 9090909090",
    city: "Chandigarh",
    joined: "15 Nov 2026",
    bookings: 4,
    spent: 36200,
    status: "Active",
    image: "https://i.pravatar.cc/150?img=14",
    lastBooking: "19 Dec 2026",
    address: "Sector 17, Chandigarh",
    history: [
      { id: "BK-1004", hotel: "Mountain View Resort", date: "19 Dec 2026", amount: 12000, status: "Confirmed" },
      { id: "BK-0842", hotel: "Lake Side Retreat", date: "09 Dec 2026", amount: 24200, status: "Completed" },
    ],
  },
  {
    id: 6,
    name: "Neha Kapoor",
    email: "neha.kapoor@gmail.com",
    phone: "+91 9812345678",
    city: "Gurugram",
    joined: "10 Nov 2026",
    bookings: 1,
    spent: 7800,
    status: "Active",
    image: "https://i.pravatar.cc/150?img=45",
    lastBooking: "12 Dec 2026",
    address: "Sector 56, Gurugram",
    history: [
      { id: "BK-1005", hotel: "City Comfort Hotel", date: "12 Dec 2026", amount: 7800, status: "Completed" },
    ],
  },
];

const formatCurrency = (amount) =>
  `₹${Number(amount || 0).toLocaleString("en-IN")}`;

const CustomerManagement = () => {
  const [customers, setCustomers] = useState(initialCustomers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [customerToDelete, setCustomerToDelete] = useState(null);

  const stats = useMemo(() => {
    const total = customers.length;
    const active = customers.filter((c) => c.status === "Active").length;
    const bookings = customers.reduce((sum, c) => sum + c.bookings, 0);
    const revenue = customers.reduce((sum, c) => sum + c.spent, 0);

    return { total, active, bookings, revenue };
  }, [customers]);

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const searchMatch =
        customer.name.toLowerCase().includes(search.toLowerCase()) ||
        customer.email.toLowerCase().includes(search.toLowerCase()) ||
        customer.phone.includes(search) ||
        customer.city.toLowerCase().includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "All" || customer.status === statusFilter;

      return searchMatch && statusMatch;
    });
  }, [customers, search, statusFilter]);

  const openDeleteModal = (customer) => {
    setCustomerToDelete(customer);
    setShowDeleteModal(true);
  };

  const deleteCustomer = () => {
    if (!customerToDelete) return;

    setCustomers((prev) =>
      prev.filter((customer) => customer.id !== customerToDelete.id)
    );

    setShowDeleteModal(false);
    setCustomerToDelete(null);
  };

  const statCards = [
    {
      title: "Total Customers",
      value: stats.total,
      icon: Users,
      subtitle: "Registered customers",
    },
    {
      title: "Active Customers",
      value: stats.active,
      icon: UserCheck,
      subtitle: "Currently active",
    },
    {
      title: "Total Bookings",
      value: stats.bookings,
      icon: CalendarDays,
      subtitle: "Customer bookings",
    },
    {
      title: "Total Revenue",
      value: formatCurrency(stats.revenue),
      icon: IndianRupee,
      subtitle: "From these customers",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-[#061F48] sm:text-3xl">
            Customer Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your customers and view their booking activity.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon;

          return (
            <div
              key={index}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-500">
                    {stat.title}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-[#061F48]">
                    {stat.value}
                  </h2>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-[#FD8502]">
                  <Icon size={23} />
                </div>
              </div>
              <p className="mt-3 text-xs text-gray-400">{stat.subtitle}</p>
            </div>
          );
        })}
      </div>

      {/* Customer List */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-[#061F48]">
              All Customers
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {filteredCustomers.length} customers found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search name, email, phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#FD8502] sm:w-64"
              />
            </div>

            <div className="relative">
              <Filter
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-11 w-full appearance-none rounded-xl border border-gray-200 bg-white pl-9 pr-9 text-sm text-[#061F48] outline-none focus:border-[#FD8502] sm:w-40"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full min-w-[850px]">
            <thead className="bg-gray-50">
              <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Bookings</th>
                <th className="px-6 py-4">Total Spent</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="transition hover:bg-gray-50/70">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={customer.image}
                        alt={customer.name}
                        className="h-11 w-11 rounded-full border border-gray-100 object-cover"
                      />
                      <div>
                        <p className="font-semibold text-[#061F48]">
                          {customer.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {customer.city}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-sm text-gray-700">{customer.email}</p>
                    <p className="mt-1 text-xs text-gray-400">
                      {customer.phone}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <span className="font-semibold text-[#061F48]">
                      {customer.bookings}
                    </span>
                  </td>

                  <td className="px-6 py-4 font-semibold text-[#061F48]">
                    {formatCurrency(customer.spent)}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        customer.status === "Active"
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-500"
                      }`}
                    >
                      {customer.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedCustomer(customer)}
                        title="View details"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-[#FD8502] transition hover:bg-[#FD8502] hover:text-white"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        onClick={() => openDeleteModal(customer)}
                        title="Delete customer"
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-500 transition hover:bg-red-500 hover:text-white"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="grid gap-3 p-4 md:hidden">
          {filteredCustomers.map((customer) => (
            <div
              key={customer.id}
              className="rounded-xl border border-gray-100 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={customer.image}
                    alt={customer.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-[#061F48]">
                      {customer.name}
                    </p>
                    <p className="text-xs text-gray-500">{customer.city}</p>
                  </div>
                </div>

                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                    customer.status === "Active"
                      ? "bg-green-50 text-green-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {customer.status}
                </span>
              </div>

              <div className="mt-4 space-y-2 text-sm text-gray-500">
                <p className="flex items-center gap-2">
                  <Mail size={15} /> {customer.email}
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={15} /> {customer.phone}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                <div>
                  <p className="text-xs text-gray-400">Bookings / Spent</p>
                  <p className="mt-1 font-semibold text-[#061F48]">
                    {customer.bookings} / {formatCurrency(customer.spent)}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedCustomer(customer)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 text-[#FD8502]"
                  >
                    <Eye size={17} />
                  </button>
                  <button
                    onClick={() => openDeleteModal(customer)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-500"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredCustomers.length === 0 && (
          <div className="px-5 py-16 text-center">
            <Users className="mx-auto text-gray-300" size={42} />
            <h3 className="mt-3 font-semibold text-[#061F48]">
              No customers found
            </h3>
            <p className="mt-1 text-sm text-gray-400">
              Try changing your search or filter.
            </p>
          </div>
        )}
      </div>

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-5"
          onClick={() => setSelectedCustomer(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="text-xl font-bold text-[#061F48]">
                  Customer Details
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Customer profile and booking history
                </p>
              </div>
              <button
                onClick={() => setSelectedCustomer(null)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5">
              <div className="flex flex-col gap-4 rounded-xl bg-orange-50/60 p-4 sm:flex-row sm:items-center">
                <img
                  src={selectedCustomer.image}
                  alt={selectedCustomer.name}
                  className="h-20 w-20 rounded-full border-4 border-white object-cover shadow-sm"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-[#061F48]">
                    {selectedCustomer.name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Customer ID: #{selectedCustomer.id}
                  </p>
                  <span className="mt-2 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                    {selectedCustomer.status}
                  </span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex gap-3 rounded-xl border border-gray-100 p-3">
                  <Mail className="mt-1 text-[#FD8502]" size={18} />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Email Address</p>
                    <p className="break-all text-sm font-medium text-[#061F48]">
                      {selectedCustomer.email}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 rounded-xl border border-gray-100 p-3">
                  <Phone className="mt-1 text-[#FD8502]" size={18} />
                  <div>
                    <p className="text-xs text-gray-400">Phone Number</p>
                    <p className="text-sm font-medium text-[#061F48]">
                      {selectedCustomer.phone}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 rounded-xl border border-gray-100 p-3">
                  <MapPin className="mt-1 text-[#FD8502]" size={18} />
                  <div>
                    <p className="text-xs text-gray-400">Address</p>
                    <p className="text-sm font-medium text-[#061F48]">
                      {selectedCustomer.address}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 rounded-xl border border-gray-100 p-3">
                  <Clock className="mt-1 text-[#FD8502]" size={18} />
                  <div>
                    <p className="text-xs text-gray-400">Joined Date</p>
                    <p className="text-sm font-medium text-[#061F48]">
                      {selectedCustomer.joined}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-gray-100 p-4">
                  <p className="text-xs text-gray-500">Total Bookings</p>
                  <p className="mt-2 text-2xl font-bold text-[#061F48]">
                    {selectedCustomer.bookings}
                  </p>
                </div>
                <div className="rounded-xl border border-gray-100 p-4">
                  <p className="text-xs text-gray-500">Total Spent</p>
                  <p className="mt-2 text-2xl font-bold text-[#FD8502]">
                    {formatCurrency(selectedCustomer.spent)}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <h3 className="mb-4 font-bold text-[#061F48]">
                  Booking History
                </h3>

                {selectedCustomer.history.length > 0 ? (
                  <div className="space-y-3">
                    {selectedCustomer.history.map((booking) => (
                      <div
                        key={booking.id}
                        className="flex flex-col justify-between gap-3 rounded-xl border border-gray-100 p-4 sm:flex-row sm:items-center"
                      >
                        <div>
                          <p className="font-semibold text-[#061F48]">
                            {booking.hotel}
                          </p>
                          <p className="mt-1 text-xs text-gray-400">
                            {booking.id} · {booking.date}
                          </p>
                          <span className="mt-2 inline-block rounded-full bg-green-50 px-2.5 py-1 text-xs font-medium text-green-700">
                            {booking.status}
                          </span>
                        </div>
                        <p className="font-bold text-[#061F48]">
                          {formatCurrency(booking.amount)}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="rounded-xl bg-gray-50 py-8 text-center">
                    <BedDouble
                      size={32}
                      className="mx-auto text-gray-300"
                    />
                    <p className="mt-2 text-sm text-gray-500">
                      No booking history available.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex justify-end border-t border-gray-100 p-5">
              <button
                onClick={() => setSelectedCustomer(null)}
                className="rounded-xl bg-[#061F48] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0b326d]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && customerToDelete && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
              <Trash2 size={25} />
            </div>

            <h3 className="mt-4 text-center text-lg font-bold text-[#061F48]">
              Delete Customer?
            </h3>
            <p className="mt-2 text-center text-sm text-gray-500">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-[#061F48]">
                {customerToDelete.name}
              </span>
              ?
            </p>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setCustomerToDelete(null);
                }}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={deleteCustomer}
                className="flex-1 rounded-xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerManagement;
