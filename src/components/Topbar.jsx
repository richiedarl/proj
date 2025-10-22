"use client";

import Image from "next/image";
import { FaBell, FaBars } from "react-icons/fa";

export default function Topbar({ toggleSidebar }) {
  return (
    <header className="bg-white shadow-sm w-full">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 py-3">
        {/* Left side: Hamburger + Search */}
        <div className="flex items-center gap-3 flex-1">
          {/* Hamburger (mobile only) */}
          {/* <button
            onClick={toggleSidebar}
            className="p-2 rounded-md hover:bg-gray-100 md:hidden"
          >
            <FaBars className="text-[#003F51]" size={18} />
          </button> */}

          {/* Search input */}
          <input
        type="search"
        placeholder="Search..."
        className="w-[60%] sm:w-[45%] md:w-[40%] lg:w-[30%] bg-[#F3F4F6] border border-gray-200 rounded-[5%] px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#003F51]/30"
      />

        </div>

        {/* Right side: Bell + Avatar */}
        <div className="flex items-center gap-4">
          <div className="p-2 rounded-full bg-[#E7F4F3] cursor-pointer">
            <FaBell className="text-[#6C8F8E]" size={16} />
          </div>

          <div className="w-9 h-9 rounded-full overflow-hidden border border-gray-200">
            <Image
              src="/images/avatar.png"
              alt="Admin Avatar"
              width={36}
              height={36}
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
