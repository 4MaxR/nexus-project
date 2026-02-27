// File: src/types/index.ts
// Central type definitions for the entire application.
// Keeping types in one place ensures consistency and avoids circular imports.

// --- User & Auth ---
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: "owner" | "admin" | "member" | "viewer";
  createdAt: string;
  onboardingComplete: boolean;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface SignUpData extends AuthCredentials {
  name: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

// --- Projects ---
export type ProjectStatus = "active" | "paused" | "completed" | "archived";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  progress: number;
  members: string[];
  createdAt: string;
  updatedAt: string;
  dueDate?: string;
}

// --- Team ---
export type TeamRole = "owner" | "admin" | "member" | "viewer";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: TeamRole;
  joinedAt: string;
  lastActive: string;
  status: "active" | "invited" | "inactive";
}

// --- Dashboard ---
export interface KPI {
  id: string;
  label: string;
  value: string;
  change: number; // percentage change
  changeLabel: string;
  icon: string;
}

export interface ActivityItem {
  id: string;
  user: string;
  avatar?: string;
  action: string;
  target: string;
  timestamp: string;
}

export interface ChartDataPoint {
  date: string;
  revenue: number;
  users: number;
}

// --- Billing ---
export type PlanTier = "free" | "pro" | "enterprise";
export type InvoiceStatus = "paid" | "pending" | "overdue" | "cancelled";

export interface Plan {
  id: PlanTier;
  name: string;
  price: number;
  currency: string;
  interval: "month" | "year";
  features: string[];
  highlighted?: boolean;
}

export interface Invoice {
  id: string;
  date: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  description: string;
}

export interface Subscription {
  plan: Plan;
  status: "active" | "cancelled" | "past_due";
  currentPeriodEnd: string;
  usage: {
    projects: { used: number; limit: number };
    members: { used: number; limit: number };
    storage: { used: number; limit: number; unit: string };
  };
}

// --- API ---
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  error?: string;
}

// --- Onboarding ---
export interface OnboardingStep {
  id: number;
  title: string;
  description: string;
}

export interface OnboardingData {
  profile: {
    displayName: string;
    company: string;
    role: string;
  };
  workspace: {
    name: string;
    url: string;
    type: "startup" | "agency" | "enterprise" | "personal";
  };
  invite: {
    emails: string[];
  };
}
