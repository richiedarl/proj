"use client";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

export default function OverviewCard({ title, value, positive, percent }) {
  return (
    <div className="bg-white rounded-xl shadow p-4 text-center border border-gray-100 font-[Manrope]">
      <h3 className="text-gray-500 text-sm font-medium">{title}</h3>

      <p
        className="text-[32px] font-bold leading-[42px] text-center"
        style={{ fontFamily: "Manrope, sans-serif" }}
      >
        {value}
      </p>

      <div
        className={`inline-flex items-center justify-center gap-1 rounded-full px-2 py-1 mt-1 text-[10px] leading-[14px] font-normal ${
          positive
            ? "bg-[#4CAF50]/10 text-[#4CAF50]"
            : "bg-red-100 text-red-600"
        }`}
      >
        Analytics for last month
        <span
          className={`flex items-center gap-1 font-bold text-[12.19px] ${
            positive ? "text-[#4CAF50]" : "text-red-600"
          }`}
        >
          {positive ? <FaArrowUp /> : <FaArrowDown />}
          {positive ? `+${percent}%` : `-${percent}%`}
        </span>
      </div>
    </div>
  );
}
