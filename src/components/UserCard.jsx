"use client";

export default function UserProfile() {
  const user = {
    name: "Ini Isaac",
    email: "iniisaac07@gmail.com",
    phone: "09021353948",
    lastOrder: "02/09/2025",
    status: "Active",
    image: "/images/avatar.png", // 👈 Replace with your actual image path
  };

  return (
    <div className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6 w-full max-w-[280px] mx-auto flex flex-col items-center text-center">
      {/* Profile Image */}
      <img
        src={user.image}
        alt={user.name}
        className="w-40 h-40 rounded-full object-cover mb-4 border-2 border-gray-100"
      />

      {/* Info Section */}
      <div className="w-full text-left space-y-3">
        <div>
          <p className="text-xs text-gray-500">Name</p>
          <p className="font-semibold text-gray-800 text-sm">{user.name}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Email</p>
          <p className="font-medium text-gray-800 text-sm break-words">{user.email}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Phone Number</p>
          <p className="font-medium text-gray-800 text-sm">{user.phone}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Last Order</p>
          <p className="font-medium text-gray-800 text-sm">{user.lastOrder}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Status</p>
          <p className="font-semibold text-green-600 text-sm">{user.status}</p>
        </div>
      </div>
    </div>
  );
}
