"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import { FaAngleLeft } from "react-icons/fa";
import Topbar from "../../components/Topbar";
import WalletStats from "../../components/WalletStats";
import UserCard from "../../components/UserCard";
import RecentTransactions from "../../components/RecentTransactions";

export default function UserManagement() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen font-[Manrope] bg-gray-50">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <Topbar toggleSidebar={toggleSidebar} />

        {/* Page Content */}
        <div className="p-4 sm:p-6 flex-1 overflow-y-auto">
          {/* Header Title */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <h2 className="text-2xl font-semibold text-[var(--primary)] flex items-center gap-3">
              <FaAngleLeft className="cursor-pointer text-[var(--primary)] hover:opacity-70" />
              Grey Sussan
            </h2>

            <div className="flex flex-wrap gap-2">
              <button className="px-4 py-2 bg-gray-100 rounded-md text-gray-700 text-sm font-medium w-full sm:w-auto">
                Disable
              </button>
              <button className="px-4 py-2 bg-[#FFE4CC] text-[#E65100] rounded-md text-sm font-medium w-full sm:w-auto">
                Flag
              </button>
              <button className="px-4 py-2 bg-[#003F51] text-white rounded-md text-sm font-medium w-full sm:w-auto">
                Edit User
              </button>
            </div>
          </div>

          {/* Wallet Overview */}
          <div className="mb-6">
            <WalletStats />
          </div>

          {/* Two-column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - User Info */}
            <div className="col-span-1 order-2 lg:order-1">
              <UserCard />
            </div>

            {/* Right Column - Transactions */}
            <div className="col-span-2 order-1 lg:order-2 overflow-x-auto">
              <RecentTransactions />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
