// src/components/UserInfoCard.jsx
"use client";

import Image from "next/image";

export default function UserInfoCard() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center sm:items-start h-full">
      {/* Avatar with overlay */}
      <div className="relative">
        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#003F51]">
          <Image
            src="/images/avatar.png"
            alt="User avatar"
            width={96}
            height={96}
            className="object-cover"
          />
        </div>

        {/* Overlay smaller image */}
        <div className="absolute -right-2 top-8 w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-md">
          <Image
            src="/images/avatar.png"
            alt="Badge"
            width={40}
            height={40}
            className="object-cover"
          />
        </div>
      </div>

      {/* Info fields */}
      <div className="mt-6 w-full space-y-4">
        <div>
          <div className="text-xs text-gray-500">Name</div>
          <div className="font-semibold text-[#003F51]">Ini Isaac</div>
        </div>
        <div>
          <div className="text-xs text-gray-500">Email</div>
          <div className="text-[#003F51] font-medium break-all">
            iniisaac07@gmail.com
          </div>
        </div>
        <div>
          <div className="text-xs text-gray-500">Phone Number</div>
          <div className="font-semibold text-[#003F51]">09021353948</div>
        </div>
        <div>
          <div className="text-xs text-gray-500">Last Order</div>
          <div className="font-semibold text-[#003F51]">02/09/2025</div>
        </div>
        <div>
          <div className="text-xs text-gray-500">Status</div>
          <div className="font-semibold text-green-600">Active</div>
        </div>
      </div>
    </div>
  );
}
