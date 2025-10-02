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
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-md p-10 w-full max-w-md min-h-[500px] flex flex-col justify-start">
        <h1 className="text-lg font-semibold text-teal-900 text-center mb-10">
          What would you like to do on the App
        </h1>

        <div className="space-y-6">
          {/* Buy */}
          <button
            onClick={() => handleSelect("buy")}
            className={`flex items-center w-full h-20 rounded-xl px-4 transition
              ${
                selected === "buy"
                  ? "bg-teal-900 text-white"
                  : "bg-gray-100 text-green-800 hover:bg-teal-700 hover:text-white"
              }`}
          >
            <FaShoppingBag className="text-3xl mr-3" />
            <span className="text-sm font-normal">I want to Buy Stuffs</span>
          </button>

          {/* Sell */}
          <button
            onClick={() => handleSelect("sell")}
            className={`flex items-center w-full h-20 rounded-xl px-4 transition
              ${
                selected === "sell"
                  ? "bg-teal-900 text-white"
                  : "bg-gray-100 text-green-800 hover:bg-teal-700 hover:text-white"
              }`}
          >
            <FaTag className="text-3xl mr-3" />
            <span className="text-sm font-normal">I want to Sell Stuffs</span>
          </button>

          {/* Deliver */}
          <button
            onClick={() => handleSelect("deliver")}
            className={`flex items-center w-full h-20 rounded-xl px-4 transition
              ${
                selected === "deliver"
                  ? "bg-teal-900 text-white"
                  : "bg-gray-100 text-green-800 hover:bg-teal-700 hover:text-white"
              }`}
          >
            <FaTruck className="text-3xl mr-3" />
            <span className="text-sm font-normal">I want to Deliver Stuffs</span>
          </button>
        </div>
      </div>
    </div>
  );
}
