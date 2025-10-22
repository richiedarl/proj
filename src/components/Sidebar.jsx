"use client";
import { useState } from "react";
import {
  FaBars,
  FaChevronDown,
  FaTachometerAlt,
  FaUsers,
  FaWrench,
  FaTruck,
  FaBox,
  FaHandsHelping,
  FaBullhorn,
  FaMoneyBillWave,
  FaHeadset,
  FaUserShield,
  FaSignOutAlt,
} from "react-icons/fa";
import Link from "next/link";

export default function Sidebar({ isOpen, toggleSidebar }) {
  const [openMenu, setOpenMenu] = useState(null);
  const toggleMenu = (menu) => setOpenMenu(openMenu === menu ? null : menu);

  return (
    <>
      {/* Mobile toggle button */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-white shadow-md">
        <h1
          className="font-extrabold text-lg text-[var(--primary)]"
          style={{ fontFamily: "Gotham Black, sans-serif" }}
        >
          BUYONE LOGO
        </h1>
        <button onClick={toggleSidebar}>
          <FaBars size={20} />
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 h-full bg-white shadow-md lg:w-64 w-64 z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4">
            <h1
              className="font-extrabold text-xl text-[var(--primary)]"
              style={{ fontFamily: "Gotham Black, sans-serif" }}
            >
              BUYONE LOGO
            </h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto font-[Manrope]">
            <ul>
              <li>
                <Link
                  href="#"
                  className="flex items-center gap-3 px-6 py-2 hover:bg-gray-100 text-gray-700"
                >
                  <FaTachometerAlt /> Dashboard
                </Link>
              </li>

              {/* Active Sidebar Item */}
              <li>
                <button
                  onClick={() => toggleMenu("system")}
                  className={`w-full text-left px-6 py-2 flex justify-between items-center ${
                    openMenu === "system"
                      ? "bg-[var(--primary)] text-white"
                      : "hover:bg-gray-100 text-gray-700"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <FaUserShield /> System Admin
                  </span>
                  <FaChevronDown
                    className={`transition-transform ${
                      openMenu === "system" ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openMenu === "system" && (
                  <ul className="pl-10 text-sm bg-white">
                    <li className="py-1 text-gray-600 hover:text-[var(--primary)]">
                      Admin Analytics
                    </li>
                    <li className="py-1 text-gray-600 hover:text-[var(--primary)]">
                      Admin User Management
                    </li>
                    <li className="py-1 text-gray-600 hover:text-[var(--primary)]">
                      Password Management
                    </li>
                    <li className="py-1 text-gray-600 hover:text-[var(--primary)]">
                      Roles & Permission
                    </li>
                  </ul>
                )}
              </li>

              <li className="flex items-center gap-3 px-6 py-2 text-gray-700 hover:bg-gray-100">
                <FaUsers /> User Management
              </li>
              <li className="flex items-center gap-3 px-6 py-2 text-gray-700 hover:bg-gray-100">
                <FaWrench /> Utilities
              </li>
              <li className="flex items-center gap-3 px-6 py-2 text-gray-700 hover:bg-gray-100">
                <FaTruck /> Orders & Deliveries
              </li>
              <li className="flex items-center gap-3 px-6 py-2 text-gray-700 hover:bg-gray-100">
                <FaBox /> Product Mgt
              </li>
              <li className="flex items-center gap-3 px-6 py-2 text-gray-700 hover:bg-gray-100">
                <FaHandsHelping /> Product Care
              </li>
              <li className="flex items-center gap-3 px-6 py-2 text-gray-700 hover:bg-gray-100">
                <FaBullhorn /> Promotion & Ads
              </li>
              <li className="flex items-center gap-3 px-6 py-2 text-gray-700 hover:bg-gray-100">
                <FaMoneyBillWave /> Finances
              </li>
              <li className="flex items-center gap-3 px-6 py-2 text-gray-700 hover:bg-gray-100">
                <FaHeadset /> Support
              </li>
            </ul>
          </nav>

          {/* Logout */}
          <div className="p-4 border-t">
            <button className="flex items-center gap-3 text-gray-600 hover:text-[var(--primary)] transition-colors">
              <FaSignOutAlt />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
