// src/app/admin/page.js
"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import Topbar from "../../components/Topbar";
import WalletStats from "../../components/WalletStats";
import OrderStatusChart from "../../components/OrderStatusChart";
import UserInfoCard from "../../components/UserInfoCard";
import RecentTransactions from "../../components/RecentTransactions";

export default function AdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="min-h-screen bg-[#f1f3f4]">
      <div className="flex">
        {/* Sidebar with mobile toggle */}
        <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

        <div className="flex-1 flex flex-col">
          {/* Topbar with hamburger button */}
          <Topbar toggleSidebar={toggleSidebar} />

        {/* Header */}
        <div className="px-4 sm:px-8 pt-6">
          <div className="bg-white rounded-xl shadow-sm p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Left Section (Back + Title) */}
            <div className="flex items-center gap-3">
              <button className="text-xl sm:text-2xl p-2 rounded-full bg-white border border-gray-200">
                ◀
              </button>
              <h1 className="text-lg sm:text-2xl font-bold text-[#0f4b4a]">
                Grey Sussan
              </h1>
            </div>

            {/* Right Section (Action Buttons) */}
            <div className="flex flex-wrap gap-2 sm:gap-3">
              <button className="px-3 sm:px-4 py-2 rounded-md border border-gray-200 bg-gray-50 text-gray-700 text-sm sm:text-base">
                Disable
              </button>
              <button className="px-3 sm:px-4 py-2 rounded-md bg-[#f6c37a] text-[#7a4b00] font-semibold text-sm sm:text-base">
                Flag
              </button>
              <button className="px-3 sm:px-4 py-2 rounded-md bg-[#083d45] text-white text-sm sm:text-base">
                Edit User
              </button>
            </div>
          </div>
        </div>


          {/* Main content */}
          <div className="px-4 sm:px-8 py-6 space-y-6">
            <div className="grid grid-cols-12 gap-6">
              {/* Wallet Section */}
              <div className="col-span-12 lg:col-span-8">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <h3 className="text-sm font-medium text-gray-500 mb-4">Wallet</h3>
                  <WalletStats />
                </div>
              </div>

              {/* Sidebar widgets */}
              <div className="col-span-12 lg:col-span-4">
                <div className="bg-white p-4 rounded-xl shadow-sm">
                  <h3 className="font-medium mb-4">Order Status Breakdown</h3>
                  <OrderStatusChart />
                </div>
              </div>

              {/* Recent Transactions */}
              <div className="col-span-12">
                <div className="mt-6 bg-white rounded-xl shadow-sm overflow-hidden">
                  <div className="p-5 border-b">
                    <h3 className="font-semibold">Recent Transactions</h3>
                  </div>
                  <div className="p-5">
                    <div className="grid grid-cols-12 gap-6">
                      <div className="col-span-12 md:col-span-4">
                        <UserInfoCard />
                      </div>
                      <div className="col-span-12 md:col-span-8">
                        <RecentTransactions />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
