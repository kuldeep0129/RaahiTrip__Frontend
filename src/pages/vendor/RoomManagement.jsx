
import {
    BedDouble,
    Check,
    ChevronDown,
    Eye,
    Pencil,
    Plus,
    Search,
    SlidersHorizontal,
    Trash2,
    Users,
    X
} from "lucide-react";
import { useMemo, useState } from "react";

const initialRooms = [
  {
    id: 1,
    name: "Deluxe Room",
    type: "Deluxe",
    roomNumber: "101",
    price: 2500,
    capacity: 2,
    beds: "1 King Bed",
    size: "250 sq.ft",
    status: "Available",
    amenities: ["WiFi", "TV", "AC", "Breakfast"],
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",
    description: "Comfortable deluxe room with modern interiors.",
  },
  {
    id: 2,
    name: "Premium Suite",
    type: "Suite",
    roomNumber: "201",
    price: 4500,
    capacity: 3,
    beds: "1 King Bed",
    size: "400 sq.ft",
    status: "Booked",
    amenities: ["WiFi", "TV", "AC", "Breakfast"],
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800",
    description: "Spacious premium suite with elegant interiors.",
  },
  {
    id: 3,
    name: "Standard Room",
    type: "Standard",
    roomNumber: "102",
    price: 1800,
    capacity: 2,
    beds: "1 Queen Bed",
    size: "200 sq.ft",
    status: "Available",
    amenities: ["WiFi", "AC"],
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800",
    description: "Simple and comfortable standard accommodation.",
  },
  {
    id: 4,
    name: "Family Room",
    type: "Family",
    roomNumber: "301",
    price: 3500,
    capacity: 4,
    beds: "2 Queen Beds",
    size: "450 sq.ft",
    status: "Maintenance",
    amenities: ["WiFi", "TV", "AC", "Breakfast"],
    image:
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800",
    description: "Large room suitable for families.",
  },
  {
    id: 5,
    name: "Luxury Suite",
    type: "Suite",
    roomNumber: "202",
    price: 6000,
    capacity: 3,
    beds: "1 King Bed",
    size: "500 sq.ft",
    status: "Booked",
    amenities: ["WiFi", "TV", "AC", "Breakfast"],
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800",
    description: "Luxury suite with premium facilities.",
  },
  {
    id: 6,
    name: "Single Room",
    type: "Standard",
    roomNumber: "103",
    price: 1200,
    capacity: 1,
    beds: "1 Single Bed",
    size: "150 sq.ft",
    status: "Available",
    amenities: ["WiFi", "AC"],
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800",
    description: "Affordable room for solo travellers.",
  },
];

const amenityOptions = ["WiFi", "TV", "AC", "Breakfast", "Parking", "Room Service"];

const emptyForm = {
  name: "",
  type: "Standard",
  roomNumber: "",
  price: "",
  capacity: "2",
  beds: "1 Queen Bed",
  size: "",
  status: "Available",
  amenities: [],
  image: "",
  description: "",
};

const RoomManagement = () => {
  const [rooms, setRooms] = useState(initialRooms);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [viewRoom, setViewRoom] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const stats = [
    {
      title: "Total Rooms",
      value: rooms.length,
      icon: BedDouble,
      color: "navy",
    },
    {
      title: "Available Rooms",
      value: rooms.filter((r) => r.status === "Available").length,
      icon: Check,
      color: "green",
    },
    {
      title: "Booked Rooms",
      value: rooms.filter((r) => r.status === "Booked").length,
      icon: Users,
      color: "orange",
    },
    {
      title: "Maintenance",
      value: rooms.filter((r) => r.status === "Maintenance").length,
      icon: SlidersHorizontal,
      color: "red",
    },
  ];

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const matchesSearch =
        room.name.toLowerCase().includes(search.toLowerCase()) ||
        room.roomNumber.toLowerCase().includes(search.toLowerCase()) ||
        room.type.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || room.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [rooms, search, filter]);

  const openAddModal = () => {
    setEditingRoom(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (room) => {
    setEditingRoom(room);
    setForm({
      ...room,
      price: String(room.price),
      capacity: String(room.capacity),
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingRoom(null);
    setForm(emptyForm);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleAmenity = (amenity) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((item) => item !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.roomNumber.trim() || !form.price) {
      return;
    }

    const roomData = {
      ...form,
      price: Number(form.price),
      capacity: Number(form.capacity),
      image:
        form.image ||
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800",
    };

    if (editingRoom) {
      setRooms((prev) =>
        prev.map((room) =>
          room.id === editingRoom.id
            ? { ...roomData, id: editingRoom.id }
            : room
        )
      );
    } else {
      setRooms((prev) => [
        { ...roomData, id: Date.now() },
        ...prev,
      ]);
    }

    closeModal();
  };

  const deleteRoom = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this room?"
    );

    if (confirmDelete) {
      setRooms((prev) => prev.filter((room) => room.id !== id));
    }
  };

  const statusStyle = (status) => {
    if (status === "Available") {
      return "bg-green-50 text-green-700";
    }
    if (status === "Booked") {
      return "bg-orange-50 text-[#FD8502]";
    }
    return "bg-red-50 text-red-600";
  };

  return (
    <div className="space-y-7">
      {/* Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Hotel Management
          </p>
          <h1 className="mt-1 text-2xl font-extrabold text-[#061F48] sm:text-3xl">
            Room Management
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage your room inventory, pricing and availability.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#FD8502] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#e97800]"
        >
          <Plus size={19} />
          Add New Room
        </button>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    stat.color === "green"
                      ? "bg-green-50 text-green-600"
                      : stat.color === "red"
                      ? "bg-red-50 text-red-500"
                      : "bg-orange-50 text-[#FD8502]"
                  }`}
                >
                  <Icon size={22} />
                </div>
                <span className="text-xs font-semibold text-slate-400">
                  Room Inventory
                </span>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {stat.title}
              </p>
              <h3 className="mt-1 text-3xl font-extrabold text-[#061F48]">
                {stat.value}
              </h3>
            </div>
          );
        })}
      </section>

      {/* Search and Filters */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#061F48]">
              All Rooms
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              {filteredRooms.length} rooms found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search room or number..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm text-[#061F48] outline-none transition focus:border-[#FD8502] sm:w-64"
              />
            </div>

            <div className="relative">
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white py-3 pl-4 pr-10 text-sm font-semibold text-[#061F48] outline-none focus:border-[#FD8502] sm:w-44"
              >
                <option value="All">All Rooms</option>
                <option value="Available">Available</option>
                <option value="Booked">Booked</option>
                <option value="Maintenance">Maintenance</option>
              </select>
              <ChevronDown
                size={17}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Room Cards */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {filteredRooms.map((room) => (
          <div
            key={room.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="relative h-48 bg-slate-100">
              <img
                src={room.image}
                alt={room.name}
                className="h-full w-full object-cover"
              />

              <span
                className={`absolute right-3 top-3 rounded-full px-3 py-1.5 text-xs font-bold ${statusStyle(
                  room.status
                )}`}
              >
                {room.status}
              </span>

              <span className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-bold text-[#061F48]">
                Room #{room.roomNumber}
              </span>
            </div>

            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#FD8502]">
                    {room.type}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-[#061F48]">
                    {room.name}
                  </h3>
                </div>

                <div className="text-right">
                  <p className="text-xl font-extrabold text-[#061F48]">
                    ₹{room.price.toLocaleString("en-IN")}
                  </p>
                  <p className="text-xs text-slate-400">per night</p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-slate-100 pb-4 text-xs text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Users size={15} className="text-[#FD8502]" />
                  {room.capacity} Guests
                </span>
                <span className="flex items-center gap-1.5">
                  <BedDouble size={15} className="text-[#FD8502]" />
                  {room.beds}
                </span>
                <span>{room.size}</span>
              </div>

              <div className="mt-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-400">
                  Amenities
                </p>

                <div className="flex flex-wrap gap-2">
                  {room.amenities.slice(0, 4).map((amenity) => (
                    <span
                      key={amenity}
                      className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-[#061F48]"
                    >
                      {amenity}
                    </span>
                  ))}
                  {room.amenities.length > 4 && (
                    <span className="rounded-lg bg-orange-50 px-2.5 py-1.5 text-xs font-bold text-[#FD8502]">
                      +{room.amenities.length - 4}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2">
                <button
                  onClick={() => setViewRoom(room)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 py-2.5 text-sm font-semibold text-[#061F48] transition hover:border-[#FD8502] hover:bg-orange-50"
                >
                  <Eye size={16} />
                  View
                </button>

                <button
                  onClick={() => openEditModal(room)}
                  className="flex items-center justify-center rounded-xl bg-orange-50 p-2.5 text-[#FD8502] transition hover:bg-[#FD8502] hover:text-white"
                  title="Edit Room"
                >
                  <Pencil size={17} />
                </button>

                <button
                  onClick={() => deleteRoom(room.id)}
                  className="flex items-center justify-center rounded-xl bg-red-50 p-2.5 text-red-500 transition hover:bg-red-500 hover:text-white"
                  title="Delete Room"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {filteredRooms.length === 0 && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <BedDouble className="mx-auto text-slate-300" size={45} />
          <h3 className="mt-4 text-lg font-bold text-[#061F48]">
            No rooms found
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Try another search or add a new room.
          </p>
        </div>
      )}

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#061F48]/50 p-3 sm:p-5">
          <div className="flex max-h-[95vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5 sm:px-7">
              <div>
                <h2 className="text-xl font-extrabold text-[#061F48]">
                  {editingRoom ? "Edit Room" : "Add New Room"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Enter your room details below.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={21} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="overflow-y-auto p-5 sm:p-7"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#061F48]">
                    Room Name *
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Deluxe Room"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#FD8502]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#061F48]">
                    Room Number *
                  </label>
                  <input
                    name="roomNumber"
                    value={form.roomNumber}
                    onChange={handleChange}
                    required
                    placeholder="e.g. 101"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#FD8502]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#061F48]">
                    Room Type
                  </label>
                  <select
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#FD8502]"
                  >
                    <option>Standard</option>
                    <option>Deluxe</option>
                    <option>Suite</option>
                    <option>Family</option>
                    <option>Luxury</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#061F48]">
                    Price Per Night (₹) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    name="price"
                    value={form.price}
                    onChange={handleChange}
                    required
                    placeholder="2500"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#FD8502]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#061F48]">
                    Guest Capacity
                  </label>
                  <input
                    type="number"
                    min="1"
                    name="capacity"
                    value={form.capacity}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#FD8502]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#061F48]">
                    Bed Type
                  </label>
                  <select
                    name="beds"
                    value={form.beds}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#FD8502]"
                  >
                    <option>1 Single Bed</option>
                    <option>1 Queen Bed</option>
                    <option>1 King Bed</option>
                    <option>2 Single Beds</option>
                    <option>2 Queen Beds</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#061F48]">
                    Room Size
                  </label>
                  <input
                    name="size"
                    value={form.size}
                    onChange={handleChange}
                    placeholder="250 sq.ft"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#FD8502]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-[#061F48]">
                    Room Status
                  </label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#FD8502]"
                  >
                    <option>Available</option>
                    <option>Booked</option>
                    <option>Maintenance</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-[#061F48]">
                    Room Image URL
                  </label>
                  <input
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                    placeholder="https://example.com/room.jpg"
                    className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#FD8502]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-3 block text-sm font-semibold text-[#061F48]">
                    Room Amenities
                  </label>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {amenityOptions.map((amenity) => (
                      <label
                        key={amenity}
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm font-medium transition ${
                          form.amenities.includes(amenity)
                            ? "border-[#FD8502] bg-orange-50 text-[#FD8502]"
                            : "border-slate-200 text-[#061F48]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={form.amenities.includes(amenity)}
                          onChange={() => toggleAmenity(amenity)}
                          className="accent-[#FD8502]"
                        />
                        {amenity}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold text-[#061F48]">
                    Room Description
                  </label>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows="3"
                    placeholder="Describe your room..."
                    className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#FD8502]"
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-[#061F48] hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#FD8502] px-6 py-3 text-sm font-bold text-white hover:bg-[#e97800]"
                >
                  <Check size={18} />
                  {editingRoom ? "Update Room" : "Save Room"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Room Details Modal */}
      {viewRoom && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#061F48]/50 p-3">
          <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="relative h-56">
              <img
                src={viewRoom.image}
                alt={viewRoom.name}
                className="h-full w-full object-cover"
              />
              <button
                onClick={() => setViewRoom(null)}
                className="absolute right-4 top-4 rounded-full bg-white p-2 text-[#061F48] shadow"
              >
                <X size={19} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase text-[#FD8502]">
                    {viewRoom.type} · Room {viewRoom.roomNumber}
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold text-[#061F48]">
                    {viewRoom.name}
                  </h2>
                </div>

                <p className="text-xl font-extrabold text-[#061F48]">
                  ₹{viewRoom.price.toLocaleString("en-IN")}
                  <span className="text-xs font-normal text-slate-400">
                    {" "} / night
                  </span>
                </p>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-500">
                {viewRoom.description || "No description available."}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">Guest Capacity</p>
                  <p className="mt-1 font-bold text-[#061F48]">
                    {viewRoom.capacity} Guests
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-400">Bed Type</p>
                  <p className="mt-1 font-bold text-[#061F48]">
                    {viewRoom.beds}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="mb-2 text-sm font-bold text-[#061F48]">
                  Amenities
                </p>
                <div className="flex flex-wrap gap-2">
                  {viewRoom.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="rounded-lg bg-orange-50 px-3 py-2 text-xs font-semibold text-[#FD8502]"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setViewRoom(null)}
                className="mt-6 w-full rounded-xl bg-[#061F48] py-3 text-sm font-bold text-white hover:bg-[#0b326d]"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RoomManagement;
