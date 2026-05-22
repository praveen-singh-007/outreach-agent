// components/campaigns/CampaignCard.tsx

"use client";

import type { Campaign } from "@/types";
import Badge from "@/components/ui/Badge";

interface CampaignCardProps {
  campaign: Campaign;
}

export default function CampaignCard({ campaign }: CampaignCardProps) {
  const conversionRate = campaign.sent > 0 
    ? Math.round((campaign.replied / campaign.sent) * 100)
    : 0;

  return (
    <div className="rounded-xl bg-dark-3 p-5 space-y-4 hover:bg-dark-4 transition-colors">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-light-1 font-semibold">{campaign.name}</h3>
          <p className="text-light-4 text-xs mt-1">{campaign.channel}</p>
        </div>
        <Badge variant={campaign.status === "active" ? "success" : "neutral"}>
          {campaign.status}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <p className="text-light-4 text-xs">Sent</p>
          <p className="text-light-1 font-semibold text-sm">{campaign.sent}</p>
        </div>
        <div>
          <p className="text-light-4 text-xs">Opened</p>
          <p className="text-light-1 font-semibold text-sm">{campaign.opened}</p>
        </div>
        <div>
          <p className="text-light-4 text-xs">Replied</p>
          <p className="text-light-1 font-semibold text-sm">{campaign.replied}</p>
        </div>
        <div>
          <p className="text-light-4 text-xs">Meetings</p>
          <p className="text-light-1 font-semibold text-sm">{campaign.meetingsBooked}</p>
        </div>
      </div>

      <div className="border-t border-t-dark-4 pt-3">
        <p className="text-light-3 text-xs">Conversion Rate: <span className="text-primary-500 font-semibold">{conversionRate}%</span></p>
      </div>
    </div>
  );
}
