"use client";
// app/dashboard/replies/page.tsx

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import ReplyCard from "@/components/replies/ReplyCard";
import ReplyFilter from "@/components/replies/ReplyFilter";
import EmptyState from "@/components/ui/EmptyState";
import { mockReplies } from "@/lib/mock-data";

export default function RepliesPage() {
  const [replies, setReplies] = useState(mockReplies);
  const [filter, setFilter] = useState<"all" | "unread" | "positive" | "negative">("all");

  const filteredReplies = replies.filter((reply) => {
    if (filter === "unread") return !reply.isRead;
    if (filter === "positive") return reply.sentiment === "positive";
    if (filter === "negative") return reply.sentiment === "negative";
    return true;
  });

  return (
    <div className="w-full overflow-auto">
      <div className="main-container gap-6">
        {/* Header */}
        <div className="flex w-full flex-col gap-2">
          <h1 className="heading-text-2">Replies</h1>
          <p className="text-light-3 text-sm">View and manage incoming replies</p>
        </div>

        {/* Filter */}
        <div className="w-full">
          <ReplyFilter currentFilter={filter} onFilterChange={setFilter} />
        </div>

        {/* Replies List */}
        {filteredReplies.length > 0 ? (
          <div className="w-full space-y-4">
            {filteredReplies.map((reply) => (
              <ReplyCard key={reply.id} reply={reply} />
            ))}
          </div>
        ) : (
          <div className="w-full">
            <EmptyState
              icon={<MessageCircle size={48} />}
              title="No replies yet"
              description="Replies to your outreach will appear here"
            />
          </div>
        )}
      </div>
    </div>
  );
}
