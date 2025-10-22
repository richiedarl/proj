// src/components/Sidebar.jsx
"use client";

import { useState } from "react";
import {
  FaTachometerAlt,
  FaUsers,
  FaTruck,
  FaTag,
  FaFileAlt,
  FaChevronLeft,
  FaChevronRight,
  FaCog,
  FaQuestionCircle,
  FaSignOutAlt,
} from "react-icons/fa";

export default function Sidebar({ isOpen, toggleSidebar }) {
  const [open, setOpen] = useState(true);
  const [userOpen, setUserOpen] = useState(true);

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      <aside
        className={`
          fixed lg:static top-0 left-0 h-full bg-white border-r font-[Manrope] z-50
          transition-all duration-300
          ${open ? "w-64" : "w-20"}
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0  /* ✅ Always visible on desktop */
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-4 py-5 border-b">
          <div
            className={`flex items-center gap-2 ${
              !open && "justify-center w-full"
            }`}
          >
            <div className="w-8 h-8 bg-teal-800 rounded flex items-center justify-center text-white font-bold">
              B
            </div>
            {open && <div className="text-[#003F51] font-bold">BUYONE LOGO</div>}
          </div>

          {/* Collapse button (desktop only) */}
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-md hover:bg-gray-100 hidden lg:block"
            aria-label="Toggle sidebar width"
          >
            {open ? <FaChevronLeft /> : <FaChevronRight />}
          </button>
        </div>

        {/* Nav */}
        <nav className="px-2 py-4 space-y-1">
          <NavItem icon={<FaTachometerAlt />} label="Dashboard" open={open} />

          {/* User Management */}
          <div>
            <div
              onClick={() => setUserOpen(!userOpen)}
              className="flex items-center gap-3 p-2 rounded-md cursor-pointer bg-[#003F51] text-white"
            >
              <FaUsers className="text-lg" />
              {open && <div className="text-sm font-medium">User Management</div>}
            </div>

            {open && userOpen && (
              <div className="ml-10 mt-1 text-xs text-gray-500 space-y-1">
                <div>• Merchant</div>
                <div>• Vendors</div>
                <div>• Dispatcher</div>
                <div>• Reviews</div>
                <div>• KYC</div>
              </div>
            )}
          </div>

          <NavItem icon={<FaCog />} label="System Admin" open={open} />
          <NavItem icon={<FaQuestionCircle />} label="Support" open={open} />
          <NavItem icon={<FaTruck />} label="Orders & Deliveries" open={open} />
          <NavItem icon={<FaTag />} label="Promotion & Ads" open={open} />
          <NavItem icon={<FaFileAlt />} label="Analytics & Report" open={open} />
        </nav>

        {/* Logout */}
        <div className="mt-auto p-4">
          <button className="flex items-center gap-2 px-3 py-2 rounded-md w-full hover:bg-[#003F51] hover:text-white text-[#003F51] transition-colors">
            <FaSignOutAlt /> {open && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}

function NavItem({ icon, label, open }) {
  return (
    <div
      className="flex items-center gap-3 p-2 rounded-md cursor-pointer transition-colors text-[#003F51] hover:bg-[#003F51] hover:text-white"
    >
      <div className="text-lg">{icon}</div>
      {open && <div className="text-sm font-medium">{label}</div>}
    </div>
  );
}
