// src/components/OrderStatusChart.jsx
"use client";

export default function OrderStatusChart() {
  const completed = 60;
  const pending = 20;
  const cancelled = 10;
  const total = completed + pending + cancelled;

  const r = 30; // donut size
  const strokeWidth = 20;
  const c = 2 * Math.PI * r;

  const completedLen = (completed / total) * c;
  const pendingLen = (pending / total) * c;
  const cancelledLen = (cancelled / total) * c;

  return (
    <div className="flex flex-col items-center justify-center gap-3 w-full">
      {/* Donut */}
      <svg
        width="110"
        height="110"
        viewBox="0 0 110 110"
        className="mx-auto"
      >
        <g transform="translate(55,55)">
          <circle r={r} fill="none" stroke="#e6eef0" strokeWidth={strokeWidth} />
          <circle
            r={r}
            fill="none"
            stroke="#4CAF50"
            strokeWidth={strokeWidth}
            strokeDasharray={`${completedLen} ${c - completedLen}`}
            strokeLinecap="round"
            transform="rotate(-90)"
          />
          <circle
            r={r}
            fill="none"
            stroke="#FFB347"
            strokeWidth={strokeWidth}
            strokeDasharray={`${pendingLen} ${c - pendingLen}`}
            strokeLinecap="round"
            transform={`rotate(${(completedLen / c) * 360 - 90})`}
          />
          <circle
            r={r}
            fill="none"
            stroke="#F56565"
            strokeWidth={strokeWidth}
            strokeDasharray={`${cancelledLen} ${c - cancelledLen}`}
            strokeLinecap="round"
            transform={`rotate(${((completedLen + pendingLen) / c) * 360 - 90})`}
          />
        </g>
      </svg>

      {/* Title */}
      <div className="text-sm sm:text-base font-semibold">Order Status</div>

      {/* Legend — stack on mobile, inline on bigger screens */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-2 sm:gap-4 mt-2">
        <Legend color="#4CAF50" text={`Completed ${completed}`} />
        <Legend color="#FFB347" text={`Pending ${pending}`} />
        <Legend color="#F56565" text={`Cancelled ${cancelled}`} />
      </div>
    </div>
  );
}

function Legend({ color, text }) {
  return (
    <div className="flex items-center gap-2">
      <span
        style={{ background: color }}
        className="w-3 h-3 rounded-full inline-block"
      />
      <span className="text-xs sm:text-sm text-gray-600">{text}</span>
    </div>
  );
}
