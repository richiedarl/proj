"use client";

export default function OrderStatusChart() {
  const completed = 60;
  const pending = 20;
  const cancelled = 10;
  const total = completed + pending + cancelled;

  const r = 32;
  const strokeWidth = 16;
  const c = 2 * Math.PI * r;

  const completedLen = (completed / total) * c;
  const pendingLen = (pending / total) * c;
  const cancelledLen = (cancelled / total) * c;

  return (
    <div className="flex flex-col items-center justify-center w-full">
      {/* Title */}
      <h3 className="text-sm font-semibold text-gray-800 mb-2">
        Order Status Breakdown
      </h3>

      <div className="flex items-center justify-center w-full">
        {/* Donut */}
        <div className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28">
          <svg viewBox="0 0 110 110" className="w-full h-full max-w-[100px] max-h-[100px]">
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
        </div>

        {/* Legend */}
        <ul className="flex flex-col items-start justify-center ml-2 space-y-1">
          <Legend color="#4CAF50" text={`Completed ${completed}`} />
          <Legend color="#FFB347" text={`Pending ${pending}`} />
          <Legend color="#F56565" text={`Cancelled ${cancelled}`} />
        </ul>
      </div>
    </div>
  );
}

function Legend({ color, text }) {
  return (
    <li className="flex items-center gap-[4px]">
      <span
        style={{ background: color }}
        className="w-2 h-2 rounded-full inline-block"
      />
      <span className="text-[10px] text-gray-600 leading-none tracking-tight">
        {text}
      </span>
    </li>
  );
}
