// components/replies/ReplyCard.tsx

"use client";

import type { Reply } from "@/types";
import Badge from "@/components/ui/Badge";

interface ReplyCardProps {
  reply: Reply;
}

export default function ReplyCard({ reply }: ReplyCardProps) {
  return (
    <div className={`rounded-lg p-4 border border-dark-4 ${reply.isRead ? "bg-dark-3" : "bg-dark-4"}`}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-light-1 font-semibold">{reply.leadName}</h3>
            <p className="text-light-4 text-xs">{reply.leadCompany}</p>
          </div>
          <p className="text-light-2 text-sm mb-3">{reply.message}</p>
          <div className="flex items-center gap-3 text-xs text-light-4">
            <span>{reply.campaignName}</span>
            <span>•</span>
            <span>{new Date(reply.receivedAt).toLocaleDateString()}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Badge variant={reply.sentiment === "positive" ? "success" : reply.sentiment === "negative" ? "error" : "neutral"}>
            {reply.sentiment}
          </Badge>
          {!reply.isRead && (
            <div className="h-2 w-2 rounded-full bg-primary-500" />
          )}
        </div>
      </div>
    </div>
  );
}
