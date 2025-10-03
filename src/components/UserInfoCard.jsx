"use client";

import { useState } from "react";
import Image from "next/image";

export default function UserInfoCard() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white p-6 rounded-xl shadow-md flex flex-col items-center sm:items-start h-full">
      {/* Avatar + Bubble side by side */}
      <div className="flex items-center gap-3">
        {/* Avatar */}
        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#003F51]">
          <Image
            src="/images/avatar.png"
            alt="User avatar"
            width={96}
            height={96}
            className="object-cover"
          />
        </div>

        {/* Message bubble with triangle pointer */}
        <button
          onClick={() => setOpen(true)}
          className="relative flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full border border-[#003F51] shadow hover:bg-gray-200"
        >
          {/* Preview image inside bubble */}
          <Image
            src="/images/avatar.png"
            alt="Message preview"
            width={28}
            height={28}
            className="rounded-full"
          />

          {/* Triangle pointer */}
          <span className="absolute -left-2 top-1/2 -translate-y-1/2 
                           w-0 h-0 
                           border-t-8 border-b-8 border-r-8 
                           border-transparent border-r-[#003F51]" />
        </button>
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

      {/* Dialog Box (unchanged) */}
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
          <div className="bg-white w-80 rounded-lg shadow-lg p-4 relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute top-2 right-2 text-gray-500 hover:text-black"
            >
              ✕
            </button>
            <div className="flex items-center gap-3 mb-3">
              <Image
                src="/images/avatar.png"
                alt="User"
                width={40}
                height={40}
                className="rounded-full"
              />
              <div>
                <div className="text-sm font-semibold text-[#003F51]">
                  ias.ini
                </div>
                <div className="text-xs text-gray-400">25 days ago</div>
              </div>
            </div>
            <p className="text-sm text-gray-700">make the image a preview</p>
            <div className="mt-3 flex items-center gap-2">
              <div className="w-8 h-8 bg-red-500 text-white flex items-center justify-center rounded-full">
                D
              </div>
              <input
                type="text"
                placeholder="Reply"
                className="flex-1 border rounded-full px-3 py-1 text-sm focus:outline-none focus:ring focus:ring-[#003F51]/30"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
