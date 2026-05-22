// components/leads/LeadTable.tsx

"use client";

import type { Lead } from "@/types";
import Badge from "@/components/ui/Badge";

interface LeadTableProps {
  leads: Lead[];
}

export default function LeadTable({ leads }: LeadTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-b-dark-4">
            <th className="px-6 py-4 text-left text-xs font-semibold text-light-3">
              Name
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-light-3">
              Company
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-light-3">
              Email
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-light-3">
              Status
            </th>
            <th className="px-6 py-4 text-left text-xs font-semibold text-light-3">
              Added
            </th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id} className="border-b border-b-dark-4 hover:bg-dark-4/50">
              <td className="px-6 py-4">
                <p className="text-sm font-medium text-light-1">{lead.name}</p>
              </td>
              <td className="px-6 py-4">
                <p className="text-sm text-light-3">{lead.company}</p>
              </td>
              <td className="px-6 py-4">
                <p className="text-sm text-light-4">{lead.email}</p>
              </td>
              <td className="px-6 py-4">
                <Badge variant={lead.status === "meeting_booked" ? "success" : "neutral"}>
                  {lead.status}
                </Badge>
              </td>
              <td className="px-6 py-4">
                <p className="text-sm text-light-4">{lead.addedAt}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
