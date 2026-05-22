"use client";
// app/dashboard/meetings/page.tsx

import { useState } from "react";
import { Calendar } from "lucide-react";
import { mockMeetings } from "@/lib/mock-data";
import Badge from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState(mockMeetings);

  const upcomingMeetings = meetings.filter((m) => m.status === "upcoming");
  const completedMeetings = meetings.filter((m) => m.status === "completed");

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="w-full overflow-auto">
      <div className="main-container gap-6">
        {/* Header */}
        <div className="flex w-full flex-col gap-2">
          <h1 className="heading-text-2">Meetings</h1>
          <p className="text-light-3 text-sm">Track your scheduled meetings and calls</p>
        </div>

        {/* Upcoming Meetings */}
        <div className="w-full space-y-4">
          <h2 className="text-lg font-semibold text-light-1">Upcoming</h2>
          {upcomingMeetings.length > 0 ? (
            <div className="space-y-3">
              {upcomingMeetings.map((meeting) => (
                <div key={meeting.id} className="rounded-lg bg-dark-3 p-4 flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-light-1 font-semibold">{meeting.leadName}</h3>
                    <p className="text-light-3 text-sm">{meeting.leadCompany}</p>
                    <p className="text-light-4 text-xs mt-2">{formatDate(meeting.scheduledAt)}</p>
                  </div>
                  <Badge variant="success">{meeting.channel}</Badge>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState icon={<Calendar size={48} />} title="No upcoming meetings" />
          )}
        </div>

        {/* Completed Meetings */}
        {completedMeetings.length > 0 && (
          <div className="w-full space-y-4 mt-6">
            <h2 className="text-lg font-semibold text-light-1">Completed</h2>
            <div className="space-y-3">
              {completedMeetings.map((meeting) => (
                <div key={meeting.id} className="rounded-lg bg-dark-3 p-4 flex items-center justify-between opacity-75">
                  <div className="flex-1">
                    <h3 className="text-light-1 font-semibold">{meeting.leadName}</h3>
                    <p className="text-light-3 text-sm">{meeting.leadCompany}</p>
                    <p className="text-light-4 text-xs mt-2">{formatDate(meeting.scheduledAt)}</p>
                  </div>
                  <Badge variant="success">Completed</Badge>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
