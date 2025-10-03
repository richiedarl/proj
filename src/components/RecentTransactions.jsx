// src/components/RecentTransactions.jsx
"use client";

export default function RecentTransactions() {
  const rows = [
    ["Order #1123678", "02/09/2025", "Shoe", "₦10,500", "Active"],
    ["Order #1123678", "02/09/2025", "Iphone 14", "₦10,500", "Suspended"],
    ["Order #1123678", "02/09/2025", "Samsung S21", "₦23,345", "Active"],
    ["Order #1123678", "02/09/2025", "Iphone 11", "₦1,568", "Suspended"],
    ["Order #1123678", "02/09/2025", "Airtime", "₦105,009", "Pending"],
    ["Order #1123678", "02/09/2025", "Data", "₦200,000", "Pending"],
    ["Order #1123678", "02/09/2025", "Windows Laptop", "₦210,500", "Active"],
  ];

  return (
    <div className="rounded overflow-hidden">
      {/* Scrollable table on small screens */}
      <div className="overflow-x-auto hidden sm:block">
        <table className="w-full table-fixed text-sm border-collapse">
          <thead className="bg-[#083d45] text-white">
            <tr>
              <th className="p-3 text-left">Order ID</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Product</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {rows.map((r, idx) => (
              <tr
                key={idx}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                <td className="p-3 text-gray-700">{r[0]}</td>
                <td className="p-3 text-gray-500">{r[1]}</td>
                <td className="p-3 text-gray-700">{r[2]}</td>
                <td className="p-3 text-gray-700">{r[3]}</td>
                <td
                  className={`p-3 ${
                    r[4] === "Active"
                      ? "text-green-600"
                      : r[4] === "Pending"
                      ? "text-yellow-600"
                      : "text-red-600"
                  }`}
                >
                  {r[4]}
                </td>
                <td className="p-3">
                  <div className="px-2 py-1 rounded-md border border-[#003F51] bg-gray-100 text-gray-600 text-sm cursor-pointer hover:bg-gray-200 w-fit">
                    ⋮
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Card view for mobile */}
      <div className="sm:hidden space-y-4">
        {rows.map((r, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow-sm border p-4 text-sm"
          >
            <div className="flex justify-between items-center">
              <span className="font-medium">{r[0]}</span>
              <span className="text-gray-500">{r[1]}</span>
            </div>
            <div className="mt-2 text-gray-700">{r[2]}</div>
            <div className="mt-1 text-gray-700">{r[3]}</div>
            <div
              className={`mt-2 font-semibold ${
                r[4] === "Active"
                  ? "text-green-600"
                  : r[4] === "Pending"
                  ? "text-yellow-600"
                  : "text-red-600"
              }`}
            >
              {r[4]}
            </div>
            {/* Action button for mobile */}
            <div className="mt-3">
              <div className="px-2 py-1 rounded-md border border-[#003F51] bg-gray-100 text-gray-600 text-sm cursor-pointer hover:bg-gray-200 w-fit">
                ⋮
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
