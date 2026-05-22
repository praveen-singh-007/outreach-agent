"use client";
// app/dashboard/page.tsx

import StatsCard from "@/components/dashboard/StatsCard";
import OutreachChart from "@/components/dashboard/OutreachChart";
import PipelineFunnel from "@/components/dashboard/PipelineFunnel";
import RecentActivity from "@/components/dashboard/RecentActivity";
import UpcomingMeetings from "@/components/dashboard/UpcomingMeetings";
import { mockLeads, mockCampaigns, mockMeetings } from "@/lib/mock-data";
import { Users, Mail, Send, Calendar } from "lucide-react";

export default function DashboardPage() {
  const totalLeads = mockLeads.length;
  const activeCampaigns = mockCampaigns.filter((c) => c.status === "active").length;
  const emailsSentToday = 142;
  const meetingsThisWeek = mockMeetings.filter(
    (m) => m.status === "upcoming"
  ).length;

  return (
    <div className="w-full overflow-auto">
      <div className="main-container gap-8">
        {/* Header */}
        <div className="flex w-full flex-col gap-3">
          <h1 className="heading-text-2">Dashboard</h1>
          <p className="text-light-3">Welcome back! Here's your outreach overview.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid w-full grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Leads"
            value={totalLeads}
            icon={<Users size={20} />}
          />
          <StatsCard
            title="Active Campaigns"
            value={activeCampaigns}
            icon={<Mail size={20} />}
            accent
          />
          <StatsCard
            title="Emails Today"
            value={emailsSentToday}
            change="+12%"
            changePositive
            icon={<Send size={20} />}
          />
          <StatsCard
            title="Meetings This Week"
            value={meetingsThisWeek}
            icon={<Calendar size={20} />}
          />
        </div>

        {/* Charts Section */}
        <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <OutreachChart />
          </div>
          <PipelineFunnel />
        </div>

        {/* Activity Section */}
        <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
          <RecentActivity />
          <UpcomingMeetings />
        </div>
      </div>
    </div>
  );
}
