// src/components/Topbar.jsx
"use client";

import Image from "next/image";
import { FaBell, FaBars } from "react-icons/fa";

export default function Topbar({ toggleSidebar }) {
  return (
    <header className="bg-white shadow-sm">
      <div className="flex items-center justify-between px-4 sm:px-8 py-4">
        {/* Left side (Hamburger + Search) */}
        <div className="flex items-center gap-3 w-full sm:w-1/2">
          {/* Hamburger (mobile only) */}
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-md hover:bg-gray-100 md:hidden"
          >
            <FaBars className="text-[#003F51]" />
          </button>

          <input
            type="search"
            placeholder="Search..."
            className="flex-1 bg-[#eef2f2] px-4 py-2 rounded-full text-sm focus:outline-none"
          />
        </div>

        {/* Right side (bell + avatar) */}
        <div className="flex items-center gap-4 ml-4 sm:ml-0">
          <div className="p-2 rounded-full bg-[#e7f4f3]">
            <FaBell className="text-[#6c8f8e]" />
          </div>

          <div className="w-10 h-10 rounded-full overflow-hidden border">
            <Image src="/images/avatar.png" alt="Admin" width={40} height={40} />
          </div>
        </div>
      </div>
    </header>
  );
}
