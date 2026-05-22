"use client";
// app/dashboard/campaigns/page.tsx

import { useState } from "react";
import { Mail } from "lucide-react";
import CampaignCard from "@/components/campaigns/CampaignCard";
import NewCampaignForm from "@/components/campaigns/NewCampaignForm";
import EmptyState from "@/components/ui/EmptyState";
import { mockCampaigns } from "@/lib/mock-data";

export default function CampaignsPage() {
  const [showNewForm, setShowNewForm] = useState(false);
  const [campaigns, setCampaigns] = useState(mockCampaigns);

  return (
    <div className="w-full overflow-auto">
      <div className="main-container gap-6">
        {/* Header */}
        <div className="flex w-full flex-col gap-4 max-md:gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="heading-text-2">Campaigns</h1>
            <p className="text-light-3 text-sm">Create and manage your outreach campaigns</p>
          </div>
          <button
            onClick={() => setShowNewForm(true)}
            className="action-btn"
          >
            + New Campaign
          </button>
        </div>

        {/* Campaigns Grid */}
        {showNewForm && (
          <div className="w-full rounded-xl bg-dark-3 p-5">
            <NewCampaignForm onClose={() => setShowNewForm(false)} />
          </div>
        )}

        {campaigns.length > 0 ? (
          <div className="grid w-full gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {campaigns.map((campaign) => (
              <CampaignCard key={campaign.id} campaign={campaign} />
            ))}
          </div>
        ) : (
          <div className="w-full">
            <EmptyState
              icon={<Mail size={48} />}
              title="No campaigns yet"
              description="Create your first campaign to start reaching out"
            />
          </div>
        )}
      </div>
    </div>
  );
}
