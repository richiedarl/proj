"use client";
import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import { FaAngleLeft } from "react-icons/fa";
import OverviewCard from "../../components/OverviewCard";
import Topbar from "../../components/Topbar";


export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen font-[Manrope]">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-gray-50">
        {/* Header */}
        {/* <div className="hidden lg:flex justify-between items-center p-4 bg-white shadow-sm">
          <input
            type="text"
            placeholder="Search..."
            className="w-1/3 border rounded-full px-4 py-2 focus:outline-none"
          />
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-gray-200 rounded-full" />
            <div className="w-8 h-8 bg-gray-200 rounded-full" />
          </div>
        </div> */}

        <Topbar/>

        {/* Content */}
        <div className="p-4 sm:p-6">
          {/* Header Title */}
        <h2 className="text-2xl font-semibold text-[var(--primary)] mb-4 flex items-center gap-3">
        {/* <button className="lg:hidden text-gray-600" onClick={toggleSidebar}>
            ☰
        </button> */}
        <FaAngleLeft className="cursor-pointer text-[var(--primary)] hover:opacity-70" />
      Grey Sussan
      </h2>


          {/* Overview Cards */}
{/* Overview Cards */}
<div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
  <OverviewCard title="Total Actions" value="103" positive={true} percent={5} />
  <OverviewCard title="Transactions Approved" value="177" positive={true} percent={5} />
  <OverviewCard title="Refunds Issued" value="110" positive={true} percent={5} />
  <OverviewCard title="Session" value="1h 20m" positive={false} percent={3} />
</div>


          {/* Activity Log Table */}
          <div className="bg-white rounded-xl shadow overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-[var(--secondary)] text-left text-gray-700 text-white">
                <tr>
                  <th className="p-3">Timestamp</th>
                  <th className="p-3">Action Performed</th>
                  <th className="p-3">Duration</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["12:30 am", "₦15,000 payment for Airtime", "30m 2s", "Done"],
                  ["12:30 am", "₦5,000 refund to Ada Somto", "30m 2s", "Pending"],
                  ["12:30 am", "₦2,000 adjustment", "10m 9s", "Done"],
                  ["12:30 am", "Duplicate transaction", "30m 2s", "Pending"],
                  ["12:30 am", "Duplicate transaction", "30m 2s", "Pending"],
                  ["12:30 am", "Duplicate transaction", "30m 2s", "Done"],
                ].map(([time, action, duration, status], i) => (
                  <tr
                    key={i}
                    className="hover:bg-gray-50 text-gray-700 border-b border-gray-100"
                  >
                    <td className="p-3 whitespace-nowrap">{time}</td>
                    <td className="p-3 min-w-[180px]">{action}</td>
                    <td className="p-3">{duration}</td>
                    <td
                      className={`p-3 font-medium ${
                        status === "Done" ? "text-green-600" : "text-orange-500"
                      }`}
                    >
                      {status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
