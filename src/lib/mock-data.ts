// lib/mock-data.ts
import type { Lead, Campaign, Reply, Meeting } from "@/types";

export const mockLeads: Lead[] = [
  { id: "1", name: "Sarah Chen", company: "Vercel", role: "Head of Engineering", email: "sarah@vercel.com", linkedin: "linkedin.com/in/sarahchen", status: "meeting_booked", source: "LinkedIn", addedAt: "2025-05-10", lastContacted: "2025-05-18", tags: ["SaaS", "Engineering"] },
  { id: "2", name: "Marcus Rivera", company: "Stripe", role: "VP of Product", email: "mrivera@stripe.com", status: "replied", source: "Email", addedAt: "2025-05-11", lastContacted: "2025-05-20", tags: ["Fintech", "Product"] },
  { id: "3", name: "Priya Patel", company: "Notion", role: "Growth Lead", email: "priya@notion.so", status: "contacted", source: "LinkedIn", addedAt: "2025-05-12", lastContacted: "2025-05-21", tags: ["Productivity", "Growth"] },
  { id: "4", name: "James Okafor", company: "Linear", role: "CEO", email: "james@linear.app", status: "new", source: "Manual", addedAt: "2025-05-15", tags: ["B2B", "Startup"] },
  { id: "5", name: "Elena Vasquez", company: "Figma", role: "Design Manager", email: "elena@figma.com", status: "replied", source: "Email", addedAt: "2025-05-13", lastContacted: "2025-05-19", tags: ["Design", "SaaS"] },
  { id: "6", name: "Tom Nakamura", company: "Loom", role: "Sales Director", email: "tom@loom.com", status: "closed", source: "LinkedIn", addedAt: "2025-05-08", lastContacted: "2025-05-17", tags: ["Video", "Enterprise"] },
  { id: "7", name: "Aisha Johnson", company: "HubSpot", role: "Marketing Director", email: "aisha@hubspot.com", status: "contacted", source: "Email", addedAt: "2025-05-14", lastContacted: "2025-05-20", tags: ["CRM", "Marketing"] },
  { id: "8", name: "David Kim", company: "Canva", role: "BD Manager", email: "david@canva.com", status: "new", source: "Manual", addedAt: "2025-05-16", tags: ["Design", "Growth"] },
];

export const mockCampaigns: Campaign[] = [
  { id: "1", name: "SaaS Founders — May 2025", channel: "email", status: "active", totalLeads: 150, sent: 142, opened: 98, replied: 27, meetingsBooked: 11, createdAt: "2025-05-01", aiPersonalized: true },
  { id: "2", name: "LinkedIn Engineering Leaders", channel: "linkedin", status: "active", totalLeads: 80, sent: 60, opened: 45, replied: 14, meetingsBooked: 5, createdAt: "2025-05-05", aiPersonalized: true },
  { id: "3", name: "Fintech VPs — Q2", channel: "email", status: "paused", totalLeads: 200, sent: 130, opened: 72, replied: 19, meetingsBooked: 7, createdAt: "2025-04-20", aiPersonalized: false },
  { id: "4", name: "Growth Hackers Outreach", channel: "whatsapp", status: "completed", totalLeads: 50, sent: 50, opened: 48, replied: 22, meetingsBooked: 9, createdAt: "2025-04-10", aiPersonalized: true },
  { id: "5", name: "Product Managers — B2B", channel: "email", status: "draft", totalLeads: 0, sent: 0, opened: 0, replied: 0, meetingsBooked: 0, createdAt: "2025-05-20", aiPersonalized: true },
];

export const mockReplies: Reply[] = [
  { id: "1", leadName: "Sarah Chen", leadCompany: "Vercel", message: "Hi! This looks really interesting. I'd love to schedule a quick call to learn more.", channel: "email", sentiment: "positive", receivedAt: "2025-05-21T09:15:00", campaignName: "SaaS Founders — May 2025", isRead: true },
  { id: "2", leadName: "Marcus Rivera", leadCompany: "Stripe", message: "Thanks for reaching out. Can you share more details about the pricing?", channel: "email", sentiment: "interested", receivedAt: "2025-05-21T11:30:00", campaignName: "SaaS Founders — May 2025", isRead: false },
  { id: "3", leadName: "Priya Patel", leadCompany: "Notion", message: "We're not looking for this right now, but feel free to follow up in Q3.", channel: "linkedin", sentiment: "neutral", receivedAt: "2025-05-20T14:00:00", campaignName: "LinkedIn Engineering Leaders", isRead: true },
  { id: "4", leadName: "Elena Vasquez", leadCompany: "Figma", message: "Please remove me from your list. Not interested.", channel: "email", sentiment: "negative", receivedAt: "2025-05-20T16:45:00", campaignName: "SaaS Founders — May 2025", isRead: false },
  { id: "5", leadName: "Tom Nakamura", leadCompany: "Loom", message: "Great timing! We've been looking for exactly this. Let's talk this week.", channel: "email", sentiment: "positive", receivedAt: "2025-05-19T10:20:00", campaignName: "Fintech VPs — Q2", isRead: true },
];

export const mockMeetings: Meeting[] = [
  { id: "1", leadName: "Sarah Chen", leadCompany: "Vercel", scheduledAt: "2025-05-22T10:00:00", duration: 30, channel: "google_meet", status: "upcoming", notes: "Discuss AI personalization for their team outreach" },
  { id: "2", leadName: "Tom Nakamura", leadCompany: "Loom", scheduledAt: "2025-05-22T14:30:00", duration: 45, channel: "zoom", status: "upcoming" },
  { id: "3", leadName: "James Okafor", leadCompany: "Linear", scheduledAt: "2025-05-23T09:00:00", duration: 30, channel: "calendly", status: "upcoming", notes: "CEO intro call — be concise" },
  { id: "4", leadName: "Elena Vasquez", leadCompany: "Figma", scheduledAt: "2025-05-20T11:00:00", duration: 30, channel: "google_meet", status: "completed" },
  { id: "5", leadName: "Aisha Johnson", leadCompany: "HubSpot", scheduledAt: "2025-05-18T15:00:00", duration: 60, channel: "zoom", status: "completed" },
];

export const outreachChartData = [
  { day: "Mon", sent: 45, opened: 30, replied: 8 },
  { day: "Tue", sent: 60, opened: 41, replied: 12 },
  { day: "Wed", sent: 38, opened: 25, replied: 7 },
  { day: "Thu", sent: 72, opened: 55, replied: 18 },
  { day: "Fri", sent: 55, opened: 40, replied: 14 },
  { day: "Sat", sent: 20, opened: 14, replied: 4 },
  { day: "Sun", sent: 12, opened: 8, replied: 2 },
];

export const funnelData = [
  { stage: "Total Leads", count: 480, color: "#877eff" },
  { stage: "Contacted", count: 382, color: "#a599ff" },
  { stage: "Opened", count: 261, color: "#c3bcff" },
  { stage: "Replied", count: 82, color: "#ffb620" },
  { stage: "Meetings Booked", count: 32, color: "#ffd280" },
];  