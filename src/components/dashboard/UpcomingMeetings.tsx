// components/dashboard/UpcomingMeetings.tsx

import { mockMeetings } from "@/lib/mock-data";
import { Video, Monitor, CalendarDays } from "lucide-react";

const channelIcons: Record<string, React.ReactNode> = {
  google_meet: <Video size={18} />,
  zoom: <Monitor size={18} />,
  calendly: <CalendarDays size={18} />,
};

export default function UpcomingMeetings() {
  const upcoming = mockMeetings.filter((m) => m.status === "upcoming").slice(0, 3);

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-dark-3 p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-light-1 font-semibold text-[15px]">Upcoming Meetings</h3>
        <a href="/dashboard/meetings" className="text-[12px] text-primary-500 hover:text-light-1 transition-colors">
          View all
        </a>
      </div>

      <div className="flex flex-col gap-3">
        {upcoming.map((meeting) => {
          const date = new Date(meeting.scheduledAt);
          const timeStr = date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
          const dateStr = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

          return (
            <div key={meeting.id} className="flex items-center gap-3 rounded-lg bg-dark-4 p-3">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white">
                {channelIcons[meeting.channel]}
              </div>
              <div className="flex flex-1 flex-col min-w-0">
                <p className="text-[13px] font-medium text-light-1 truncate">{meeting.leadName}</p>
                <p className="text-[11px] text-light-4">{meeting.leadCompany}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-[12px] font-medium text-secondary-500">{timeStr}</p>
                <p className="text-[11px] text-light-4">{dateStr} · {meeting.duration}m</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}