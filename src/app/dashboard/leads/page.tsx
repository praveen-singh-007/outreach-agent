"use client";
// app/dashboard/leads/page.tsx

import { useState } from "react";
import { Users } from "lucide-react";
import LeadTable from "@/components/leads/LeadTable";
import AddLeadModal from "@/components/leads/AddLeadModal";
import EmptyState from "@/components/ui/EmptyState";
import SearchBar from "@/components/ui/SearchBar";
import Badge from "@/components/ui/Badge";
import { mockLeads } from "@/lib/mock-data";

export default function LeadsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [leads, setLeads] = useState(mockLeads);

  const filteredLeads = leads.filter((lead) =>
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="w-full overflow-auto">
      <div className="main-container gap-6">
        {/* Header */}
        <div className="flex w-full flex-col gap-4 max-md:gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="heading-text-2">Leads</h1>
            <p className="text-light-3 text-sm">Manage and track your leads</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="action-btn"
          >
            + Add Lead
          </button>
        </div>

        {/* Search */}
        <div className="w-full">
          <SearchBar
            placeholder="Search leads by name, company, or email..."
            value={searchTerm}
            onChange={setSearchTerm}
          />
        </div>

        {/* Leads Table */}
        {filteredLeads.length > 0 ? (
          <div className="w-full rounded-xl bg-dark-3 overflow-hidden">
            <LeadTable leads={filteredLeads} />
          </div>
        ) : (
          <div className="w-full">
            <EmptyState
              icon={<Users size={48} />}
              title="No leads found"
              description={searchTerm ? "Try adjusting your search" : "Add your first lead to get started"}
            />
          </div>
        )}

        {/* Add Lead Modal */}
        {showAddModal && (
          <AddLeadModal onClose={() => setShowAddModal(false)} />
        )}
      </div>
    </div>
  );
}
