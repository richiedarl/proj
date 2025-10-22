"use client";
import { FaArrowUp } from "react-icons/fa";
import OrderStatusChart from "./OrderStatusChart";

export default function WalletStats() {
  const cards = [
    { title: "Total Balance", amount: "₦105,000", note: "Analytics for last month" },
    { title: "Last Top-Up", amount: "₦10,500", note: "Analytics for last month" },
    { title: "Last Debit", amount: "₦1,000", note: "Analytics for last month" },
  ];

  return (
    <div className="w-full">
      {/* GRID WRAPPER */}
      <div
        className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-[repeat(3,1fr)_minmax(250px,0.8fr)] 
          gap-6 
          w-full
        "
      >
        {/* STAT CARDS */}
        {cards.map((c, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm flex flex-col items-center text-center"
          >
            {/* Title */}
            <p className="font-[Manrope] text-[15px] text-gray-800">{c.title}</p>

            {/* Amount + Growth */}
            <div className="flex items-center justify-center gap-2 mt-3">
              <h3 className="text-2xl font-bold font-[Manrope] text-black">{c.amount}</h3>

              <div className="flex items-center gap-1">
                <span className="font-[Manrope] font-bold text-[12px] text-[#4CAF50]">
                  +5%
                </span>
                <div className="w-4 h-4 border border-[#4CAF50] rounded flex items-center justify-center">
                  <FaArrowUp className="text-[#4CAF50] text-[10px]" />
                </div>
              </div>
            </div>

            {/* Note */}
            <p className="mt-2 text-[10px] text-[#4CAF50]">{c.note}</p>
          </div>
        ))}

        {/* CHART CARD */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm flex flex-col justify-center">
          <OrderStatusChart />
        </div>
      </div>
    </div>
  );
}
