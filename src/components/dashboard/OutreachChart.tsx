"use client";
// components/dashboard/OutreachChart.tsx

import { outreachChartData } from "@/lib/mock-data";

export default function OutreachChart() {
  const maxValue = Math.max(...outreachChartData.map((d) => d.sent));

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-dark-3 p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-light-1 font-semibold text-[15px]">Weekly Outreach</h3>
          <p className="text-light-3 text-[13px] mt-0.5">Sent · Opened · Replied</p>
        </div>
        <div className="flex items-center gap-4 text-[12px]">
          <span className="flex items-center gap-1.5 text-light-3">
            <span className="h-2 w-2 rounded-full bg-primary-500" /> Sent
          </span>
          <span className="flex items-center gap-1.5 text-light-3">
            <span className="h-2 w-2 rounded-full bg-secondary-500" /> Replied
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="flex items-end gap-3 h-36 mt-2">
        {outreachChartData.map((d) => (
          <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex w-full items-end gap-1 h-28">
              {/* Sent bar */}
              <div
                className="flex-1 rounded-t-sm bg-primary-500 opacity-80 transition-all duration-300"
                style={{ height: `${(d.sent / maxValue) * 100}%` }}
              />
              {/* Opened bar */}
              <div
                className="flex-1 rounded-t-sm bg-primary-500 opacity-40 transition-all duration-300"
                style={{ height: `${(d.opened / maxValue) * 100}%` }}
              />
              {/* Replied bar */}
              <div
                className="flex-1 rounded-t-sm bg-secondary-500 transition-all duration-300"
                style={{ height: `${(d.replied / maxValue) * 100}%` }}
              />
            </div>
            <span className="text-[11px] text-light-4">{d.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}