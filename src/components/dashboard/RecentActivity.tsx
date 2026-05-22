// components/dashboard/RecentActivity.tsx

import { MessageCircle, Calendar, Mail, Bot, Users, RotateCw } from "lucide-react";

const iconMap = {
  reply: MessageCircle,
  meeting: Calendar,
  sent: Mail,
  ai: Bot,
  lead: Users,
  followup: RotateCw,
};

const activities = [
  { id: 1, type: "reply" as const, message: "Sarah Chen replied to your outreach", time: "2m ago", color: "bg-blue/10 text-blue" },
  { id: 2, type: "meeting" as const, message: "Meeting booked with Tom Nakamura (Loom)", time: "18m ago", color: "bg-green-500/10 text-green-400" },
  { id: 3, type: "sent" as const, message: "47 emails sent via SaaS Founders campaign", time: "1h ago", color: "bg-primary-500/10 text-primary-500" },
  { id: 4, type: "ai" as const, message: "AI personalized 12 new LinkedIn messages", time: "2h ago", color: "bg-secondary-500/10 text-secondary-500" },
  { id: 5, type: "lead" as const, message: "8 new leads imported from CSV", time: "3h ago", color: "bg-purple-500/10 text-purple-400" },
  { id: 6, type: "followup" as const, message: "Follow-up sequence triggered for 23 leads", time: "5h ago", color: "bg-orange-500/10 text-orange-400" },
];

export default function RecentActivity() {
  return (
    <div className="flex flex-col gap-4 rounded-xl bg-dark-3 p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-light-1 font-semibold text-[15px]">Recent Activity</h3>
        <button className="text-[12px] text-primary-500 hover:text-light-1 transition-colors">
          View all
        </button>
      </div>

      <div className="flex flex-col gap-1">
        {activities.map((activity) => {
          const IconComponent = iconMap[activity.type];
          return (
          <div
            key={activity.id}
            className="activity-card hover:bg-dark-4 transition-colors cursor-default"
          >
            <div className={`flex h-8 w-8 items-center justify-center rounded-lg text-[14px] flex-shrink-0 ${activity.color}`}>
              <IconComponent size={16} />
            </div>
            <div className="flex flex-1 items-center justify-between gap-2 min-w-0">
              <p className="text-[13px] text-light-2 truncate">{activity.message}</p>
              <span className="text-[11px] text-light-4 flex-shrink-0">{activity.time}</span>
            </div>
          </div>
        );
        })}
      </div>
    </div>
  );
}