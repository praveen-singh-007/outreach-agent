// components/dashboard/StatsCard.tsx

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  changePositive?: boolean;
  icon: React.ReactNode;
}

export default function StatsCard({
  title,
  value,
  change,
  changePositive = true,
  icon,
}: StatsCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-xl p-5 bg-dark-3">
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-dark-4">
          <span className="text-primary-500">{icon}</span>
        </div>

        {change && (
          <span
            className={`text-[12px] font-medium px-2 py-0.5 rounded-full ${
              changePositive
                ? "bg-green-500/10 text-green-400"
                : "bg-red-500/10 text-red-400"
            }`}
          >
            {change}
          </span>
        )}
      </div>

      <div>
        <p className="text-[28px] font-bold leading-tight text-light-1">
          {value}
        </p>

        <p className="text-[13px] mt-1 text-light-3">
          {title}
        </p>
      </div>
    </div>
  );
}