// components/leads/AddLeadModal.tsx

"use client";

import { useState } from "react";

interface AddLeadModalProps {
  onClose: () => void;
}

export default function AddLeadModal({ onClose }: AddLeadModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    role: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="rounded-lg bg-dark-2 p-6 w-96 max-h-96 overflow-auto">
        <h2 className="text-xl font-semibold text-light-1 mb-4">Add New Lead</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm text-light-3">Name</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="input-field"
              placeholder="Lead name"
            />
          </div>
          <div>
            <label className="text-sm text-light-3">Company</label>
            <input
              type="text"
              required
              value={formData.company}
              onChange={(e) =>
                setFormData({ ...formData, company: e.target.value })
              }
              className="input-field"
              placeholder="Company name"
            />
          </div>
          <div>
            <label className="text-sm text-light-3">Email</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="input-field"
              placeholder="Email address"
            />
          </div>
          <div>
            <label className="text-sm text-light-3">Role</label>
            <input
              type="text"
              required
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
              className="input-field"
              placeholder="Job title"
            />
          </div>
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 rounded-lg bg-primary-500 px-4 py-2 text-sm font-medium text-light-1 hover:bg-primary-600"
            >
              Add Lead
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-dark-4 px-4 py-2 text-sm font-medium text-light-3 hover:bg-dark-3"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
