// components/campaigns/NewCampaignForm.tsx

"use client";

import { useState } from "react";

interface NewCampaignFormProps {
  onClose: () => void;
}

export default function NewCampaignForm({ onClose }: NewCampaignFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    channel: "email",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-sm text-light-3">Campaign Name</label>
        <input
          type="text"
          required
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="input-field"
          placeholder="e.g., SaaS Founders May 2025"
        />
      </div>
      <div>
        <label className="text-sm text-light-3">Channel</label>
        <select
          value={formData.channel}
          onChange={(e) => setFormData({ ...formData, channel: e.target.value })}
          className="input-field"
        >
          <option value="email">Email</option>
          <option value="linkedin">LinkedIn</option>
          <option value="whatsapp">WhatsApp</option>
        </select>
      </div>
      <div>
        <label className="text-sm text-light-3">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="input-field"
          rows={3}
          placeholder="Campaign description and targeting details"
        />
      </div>
      <div className="flex gap-3">
        <button
          type="submit"
          className="flex-1 rounded-lg bg-primary-500 px-4 py-2 text-sm font-medium text-light-1 hover:bg-primary-600"
        >
          Create Campaign
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 rounded-lg border border-dark-4 px-4 py-2 text-sm font-medium text-light-3 hover:bg-dark-4"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
