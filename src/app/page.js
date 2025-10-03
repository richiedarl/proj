"use client";
import { FaShoppingBag, FaTag, FaTruck } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const [selected, setSelected] = useState(null);

  const handleSelect = (choice) => {
    setSelected(choice);

    setTimeout(() => {
      router.push(`/register?choice=${choice}`);
    }, 200);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-lg w-full max-w-sm min-h-[650px] flex flex-col justify-start p-8">
        {/* Header */}
        <h1 className="text-lg font-semibold text-teal-900 text-center mb-10">
          What would you like to do on the App
        </h1>

        {/* Options */}
        <div className="space-y-6 flex-1">
          {/* Buy */}
          <button
            onClick={() => handleSelect("buy")}
            className={`flex items-center w-full h-20 rounded-2xl px-4 transition-colors duration-300
              ${
                selected === "buy"
                  ? "bg-[#003F51] text-white"
                  : "bg-gray-100 text-[#97B088] hover:bg-[#003F51] hover:text-white"
              }`}
          >
            <FaShoppingBag className="text-3xl mr-3" />
            <span className="text-base font-medium">I want to Buy Stuffs</span>
          </button>

          {/* Sell */}
          <button
            onClick={() => handleSelect("sell")}
            className={`flex items-center w-full h-20 rounded-2xl px-4 transition-colors duration-300
              ${
                selected === "sell"
                  ? "bg-[#003F51] text-white"
                  : "bg-gray-100 text-[#97B088] hover:bg-[#003F51] hover:text-white"
              }`}
          >
            <FaTag className="text-3xl mr-3" />
            <span className="text-base font-medium">I want to Sell Stuffs</span>
          </button>

          {/* Deliver */}
          <button
            onClick={() => handleSelect("deliver")}
            className={`flex items-center w-full h-20 rounded-2xl px-4 transition-colors duration-300
              ${
                selected === "deliver"
                  ? "bg-[#003F51] text-white"
                  : "bg-gray-100 text-[#97B088] hover:bg-[#003F51] hover:text-white"
              }`}
          >
            <FaTruck className="text-3xl mr-3" />
            <span className="text-base font-medium">I want to Deliver Stuffs</span>
          </button>
        </div>

        {/* Footer (optional) */}
        <div className="mt-10 text-center text-sm text-gray-400">
          © BUYONE
        </div>
      </div>
    </div>
  );
}
