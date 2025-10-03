// src/components/WalletStats.jsx
"use client";
import { FaArrowUp } from "react-icons/fa";

export default function WalletStats() {
  const cards = [
    { title: "Total Balance", amount: "₦105,000", note: "Analytics for last month" },
    { title: "Last Top-Up", amount: "₦10,500", note: "Analytics for last month" },
    { title: "Last Debit", amount: "₦1,000", note: "Analytics for last month" },
  ];

  return (
    <div className="w-full">
      {/* Responsive grid */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((c, i) => (
          <div
        key={i}
        className="bg-white rounded-lg p-6 border border-gray-100 shadow-sm flex flex-col items-center text-center h-full"
        >
            {/* Title */}
            <p className="font-[Manrope] font-normal text-[16px] leading-6 text-black">
              {c.title}
            </p>

            {/* Amount + Change */}
            <div className="flex items-center justify-center gap-2 mt-3">
              <h3 className="text-2xl font-bold font-[Manrope]">{c.amount}</h3>

              {/* +5% with arrow */}
              <div className="flex items-center gap-1">
                <span className="font-[Manrope] font-bold text-[12.19px] leading-4 text-[#4CAF50]">
                  +5%
                </span>
                <div className="w-4 h-4 border border-[#4CAF50] rounded flex items-center justify-center">
                  <FaArrowUp className="text-[#4CAF50] text-[10px]" />
                </div>
              </div>
            </div>

            {/* Note */}
            <p className="mt-2 font-[Manrope] font-normal text-[10px] leading-[14px] text-[#4CAF50]">
              {c.note}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
