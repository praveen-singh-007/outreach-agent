// components/dashboard/PipelineFunnel.tsx

import { funnelData } from "@/lib/mock-data";

export default function PipelineFunnel() {
  const maxCount = funnelData[0].count;

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-dark-3 p-5">
      <div>
        <h3 className="text-light-1 font-semibold text-[15px]">Lead Pipeline</h3>
        <p className="text-light-3 text-[13px] mt-0.5">Conversion funnel</p>
      </div>

      <div className="flex flex-col gap-2 mt-1">
        {funnelData.map((item, i) => {
          const width = (item.count / maxCount) * 100;
          const conversionRate =
            i > 0 ? ((item.count / funnelData[i - 1].count) * 100).toFixed(0) : null;

          return (
            <div key={item.stage} className="flex flex-col gap-1">
              <div className="flex items-center justify-between text-[12px]">
                <span className="text-light-3">{item.stage}</span>
                <div className="flex items-center gap-2">
                  {conversionRate && (
                    <span className="text-light-4">{conversionRate}% conv.</span>
                  )}
                  <span className="text-light-1 font-semibold">{item.count}</span>
                </div>
              </div>
              <div className="h-2 w-full rounded-full bg-dark-4">
                <div
                  className="h-2 rounded-full transition-all duration-500"
                  style={{ width: `${width}%`, backgroundColor: item.color }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-dark-4">
        <span className="text-light-3 text-[12px]">Overall conversion</span>
        <span className="text-secondary-500 font-semibold text-[14px]">
          {((funnelData[funnelData.length - 1].count / maxCount) * 100).toFixed(1)}%
        </span>
      </div>
    </div>
  );
}