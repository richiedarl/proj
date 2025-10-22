"use client";
import { FaEllipsisV } from "react-icons/fa";

export default function RecentTransactions() {
  const transactions = [
    { id: "#1123678", date: "02/09/2025", product: "Shoe", amount: "₦10,500", status: "Active" },
    { id: "#1123678", date: "02/09/2025", product: "Iphone 14", amount: "₦10,500", status: "Suspended" },
    { id: "#1123678", date: "02/09/2025", product: "Samsung s21", amount: "₦2,345", status: "Active" },
    { id: "#1123678", date: "02/09/2025", product: "Iphone 11", amount: "₦1,568", status: "Suspended" },
    { id: "#1123678", date: "02/09/2025", product: "Airtime", amount: "₦105,009", status: "Pending" },
    { id: "#1123678", date: "02/09/2025", product: "Data", amount: "₦200,000", status: "Pending" },
    { id: "#1123678", date: "02/09/2025", product: "Windows Laptop", amount: "₦210,500", status: "Active" },
  ];

  const getStatusColor = (status) => {
    if (status === "Active") return "text-[#4CAF50]";
    if (status === "Suspended") return "text-[#E53935]";
    if (status === "Pending") return "text-[#FF9800]";
    return "text-gray-600";
  };

  return (
    <div className="bg-white rounded-lg border border-gray-100 shadow-sm">
      <h3 className="text-lg md:text-xl font-semibold p-4 pb-0 text-[#003F51]">
        Recent Transactions
      </h3>

      {/* ---------- Desktop / Tablet Table (md and up) ---------- */}
      <div className="hidden md:block p-4">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#003F51] text-white">
              <tr>
                <th className="py-3 px-4 text-left">Order ID</th>
                <th className="py-3 px-4 text-left">Date</th>
                <th className="py-3 px-4 text-left">Product</th>
                <th className="py-3 px-4 text-left">Amount</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-left">Action</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((t, i) => (
                <tr key={i} className="border-b hover:bg-gray-50 transition">
                  <td className="py-3 px-4">{t.id}</td>
                  <td className="py-3 px-4">{t.date}</td>
                  <td className="py-3 px-4">{t.product}</td>
                  <td className="py-3 px-4">{t.amount}</td>
                  <td className={`py-3 px-4 font-semibold ${getStatusColor(t.status)}`}>
                    {t.status}
                  </td>
                  <td className="py-3 px-4">
                    <button className="p-2 hover:bg-gray-100 rounded-full">
                      <FaEllipsisV size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ---------- Mobile Card List (sm and below) ---------- */}
      <div className="md:hidden p-3 space-y-3">
        {transactions.map((t, i) => (
          <div
            key={i}
            className="bg-white border border-gray-100 rounded-lg p-3 shadow-sm flex items-start justify-between"
          >
            {/* Left: content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-xs text-gray-500">Order</p>
                <span className="text-[11px] text-gray-400">{t.date}</span>
              </div>

              <p className="font-semibold text-sm truncate">{t.id} • {t.product}</p>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-[12px] font-medium">{t.amount}</span>
                <span className={`text-[12px] font-semibold ${getStatusColor(t.status)}`}>
                  {t.status}
                </span>
              </div>
            </div>

            {/* Right: action */}
            <div className="ml-3 flex items-center">
              <button className="p-2 rounded-full hover:bg-gray-100">
                <FaEllipsisV size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
