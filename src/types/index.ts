// types/index.ts

export type LeadStatus = "new" | "contacted" | "replied" | "meeting_booked" | "closed";
export type CampaignStatus = "active" | "paused" | "completed" | "draft";
export type Replysentiment = "positive" | "neutral" | "negative" | "interested";
export type OutreachChannel = "email" | "linkedin" | "whatsapp";

export interface Lead {
  id: string;
  name: string;
  company: string;
  role: string;
  email: string;
  linkedin?: string;
  status: LeadStatus;
  source: string;
  addedAt: string;
  lastContacted?: string;
  tags: string[];
}

export interface Campaign {
  id: string;
  name: string;
  channel: OutreachChannel;
  status: CampaignStatus;
  totalLeads: number;
  sent: number;
  opened: number;
  replied: number;
  meetingsBooked: number;
  createdAt: string;
  aiPersonalized: boolean;
}

export interface Reply {
  id: string;
  leadName: string;
  leadCompany: string;
  message: string;
  channel: OutreachChannel;
  sentiment: ReplysentimentType;
  receivedAt: string;
  campaignName: string;
  isRead: boolean;
}

type ReplysentimentType = Replysentiment;

export interface Meeting {
  id: string;
  leadName: string;
  leadCompany: string;
  scheduledAt: string;
  duration: number; // in minutes
  channel: "google_meet" | "zoom" | "calendly";
  status: "upcoming" | "completed" | "cancelled";
  notes?: string;
}

export interface DashboardStats {
  totalLeads: number;
  activeCAMpaigns: number;
  emailsSentToday: number;
  meetingsThisWeek: number;
  replyRate: number;
  openRate: number;
}