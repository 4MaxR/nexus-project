// File: src/lib/api/seed-data.ts
// Realistic seed data for the mock API layer.
// All data is typed and mirrors what a real backend would return.

import type {
    User,
    Project,
    TeamMember,
    KPI,
    ActivityItem,
    ChartDataPoint,
    Plan,
    Invoice,
    Subscription,
} from "@/types";

export const currentUser: User = {
    id: "usr_1",
    name: "Ahmed Hassan",
    email: "ahmed@acme.io",
    avatar: undefined,
    role: "owner",
    createdAt: "2025-06-15T10:30:00Z",
    onboardingComplete: true,
};

export const projects: Project[] = [
    {
        id: "proj_1",
        name: "Mobile App Redesign",
        description: "Complete redesign of the mobile application with new design system and improved UX flows.",
        status: "active",
        progress: 72,
        members: ["usr_1", "usr_2", "usr_3"],
        createdAt: "2025-11-01T08:00:00Z",
        updatedAt: "2026-02-20T14:30:00Z",
        dueDate: "2026-04-15T00:00:00Z",
    },
    {
        id: "proj_2",
        name: "API v3 Migration",
        description: "Migrate all endpoints to v3 with improved rate limiting and authentication.",
        status: "active",
        progress: 45,
        members: ["usr_1", "usr_4"],
        createdAt: "2025-12-10T09:00:00Z",
        updatedAt: "2026-02-19T16:00:00Z",
        dueDate: "2026-03-30T00:00:00Z",
    },
    {
        id: "proj_3",
        name: "Analytics Dashboard",
        description: "Build real-time analytics dashboard with customizable widgets and export capabilities.",
        status: "paused",
        progress: 30,
        members: ["usr_2", "usr_5"],
        createdAt: "2026-01-05T10:00:00Z",
        updatedAt: "2026-02-10T11:00:00Z",
        dueDate: "2026-05-01T00:00:00Z",
    },
    {
        id: "proj_4",
        name: "Security Audit 2026",
        description: "Annual security audit including penetration testing and compliance review.",
        status: "completed",
        progress: 100,
        members: ["usr_1", "usr_3", "usr_4", "usr_5"],
        createdAt: "2025-10-15T08:00:00Z",
        updatedAt: "2026-01-20T17:00:00Z",
    },
    {
        id: "proj_5",
        name: "Onboarding Flow v2",
        description: "Redesigned onboarding experience with interactive tutorials and progress tracking.",
        status: "active",
        progress: 88,
        members: ["usr_1", "usr_2"],
        createdAt: "2026-01-20T09:00:00Z",
        updatedAt: "2026-02-21T10:00:00Z",
        dueDate: "2026-02-28T00:00:00Z",
    },
    {
        id: "proj_6",
        name: "Payment Gateway Integration",
        description: "Integrate Stripe and PayPal for subscription management and invoice generation.",
        status: "archived",
        progress: 100,
        members: ["usr_4"],
        createdAt: "2025-08-01T08:00:00Z",
        updatedAt: "2025-11-15T16:00:00Z",
    },
];

export const teamMembers: TeamMember[] = [
    {
        id: "usr_1",
        name: "Ahmed Hassan",
        email: "ahmed@acme.io",
        role: "owner",
        joinedAt: "2025-06-15T10:30:00Z",
        lastActive: "2026-02-21T09:00:00Z",
        status: "active",
    },
    {
        id: "usr_2",
        name: "Sara Al-Rashid",
        email: "sara@acme.io",
        role: "admin",
        joinedAt: "2025-07-20T14:00:00Z",
        lastActive: "2026-02-21T08:45:00Z",
        status: "active",
    },
    {
        id: "usr_3",
        name: "Omar Khalil",
        email: "omar@acme.io",
        role: "member",
        joinedAt: "2025-09-01T09:00:00Z",
        lastActive: "2026-02-20T17:30:00Z",
        status: "active",
    },
    {
        id: "usr_4",
        name: "Lina Mansour",
        email: "lina@acme.io",
        role: "member",
        joinedAt: "2025-10-15T11:00:00Z",
        lastActive: "2026-02-21T07:00:00Z",
        status: "active",
    },
    {
        id: "usr_5",
        name: "Youssef Nader",
        email: "youssef@acme.io",
        role: "viewer",
        joinedAt: "2026-01-10T13:00:00Z",
        lastActive: "2026-02-18T15:00:00Z",
        status: "active",
    },
    {
        id: "usr_6",
        name: "Mona Farid",
        email: "mona@acme.io",
        role: "member",
        joinedAt: "2026-02-01T10:00:00Z",
        lastActive: "never",
        status: "invited",
    },
];

export const kpis: KPI[] = [
    {
        id: "kpi_1",
        label: "Total Revenue",
        value: "$48,250",
        change: 12.5,
        changeLabel: "from last month",
        icon: "dollar-sign",
    },
    {
        id: "kpi_2",
        label: "Active Users",
        value: "2,420",
        change: 8.2,
        changeLabel: "from last month",
        icon: "users",
    },
    {
        id: "kpi_3",
        label: "Active Projects",
        value: "18",
        change: -3.1,
        changeLabel: "from last month",
        icon: "folder-open",
    },
    {
        id: "kpi_4",
        label: "Tasks Completed",
        value: "1,847",
        change: 22.4,
        changeLabel: "from last month",
        icon: "check-circle",
    },
];

export const activityItems: ActivityItem[] = [
    {
        id: "act_1",
        user: "Sara Al-Rashid",
        action: "completed task",
        target: "Design System Tokens",
        timestamp: "2026-02-21T09:30:00Z",
    },
    {
        id: "act_2",
        user: "Omar Khalil",
        action: "pushed 3 commits to",
        target: "Mobile App Redesign",
        timestamp: "2026-02-21T09:15:00Z",
    },
    {
        id: "act_3",
        user: "Lina Mansour",
        action: "commented on",
        target: "API v3 Migration",
        timestamp: "2026-02-21T08:45:00Z",
    },
    {
        id: "act_4",
        user: "Ahmed Hassan",
        action: "merged pull request in",
        target: "Security Audit 2026",
        timestamp: "2026-02-20T17:00:00Z",
    },
    {
        id: "act_5",
        user: "Youssef Nader",
        action: "uploaded files to",
        target: "Analytics Dashboard",
        timestamp: "2026-02-20T15:30:00Z",
    },
];

export const chartData: ChartDataPoint[] = [
    { date: "Sep", revenue: 28000, users: 1800 },
    { date: "Oct", revenue: 32000, users: 1950 },
    { date: "Nov", revenue: 35500, users: 2100 },
    { date: "Dec", revenue: 38000, users: 2200 },
    { date: "Jan", revenue: 42000, users: 2350 },
    { date: "Feb", revenue: 48250, users: 2420 },
];

export const plans: Plan[] = [
    {
        id: "free",
        name: "Free",
        price: 0,
        currency: "USD",
        interval: "month",
        features: [
            "Up to 3 projects",
            "5 team members",
            "1 GB storage",
            "Basic analytics",
            "Community support",
        ],
    },
    {
        id: "pro",
        name: "Pro",
        price: 29,
        currency: "USD",
        interval: "month",
        features: [
            "Unlimited projects",
            "25 team members",
            "50 GB storage",
            "Advanced analytics",
            "Priority support",
            "Custom integrations",
            "API access",
        ],
        highlighted: true,
    },
    {
        id: "enterprise",
        name: "Enterprise",
        price: 99,
        currency: "USD",
        interval: "month",
        features: [
            "Unlimited everything",
            "Unlimited team members",
            "500 GB storage",
            "Real-time analytics",
            "Dedicated support",
            "SSO & SAML",
            "Custom SLA",
            "Audit logs",
        ],
    },
];

export const invoices: Invoice[] = [
    { id: "inv_1", date: "2026-02-01", amount: 29, currency: "USD", status: "paid", description: "Pro Plan - February 2026" },
    { id: "inv_2", date: "2026-01-01", amount: 29, currency: "USD", status: "paid", description: "Pro Plan - January 2026" },
    { id: "inv_3", date: "2025-12-01", amount: 29, currency: "USD", status: "paid", description: "Pro Plan - December 2025" },
    { id: "inv_4", date: "2025-11-01", amount: 29, currency: "USD", status: "paid", description: "Pro Plan - November 2025" },
    { id: "inv_5", date: "2025-10-01", amount: 0, currency: "USD", status: "paid", description: "Free Plan - October 2025" },
];

export const currentSubscription: Subscription = {
    plan: plans[1], // Pro plan
    status: "active",
    currentPeriodEnd: "2026-03-01T00:00:00Z",
    usage: {
        projects: { used: 18, limit: -1 }, // -1 = unlimited
        members: { used: 6, limit: 25 },
        storage: { used: 12.4, limit: 50, unit: "GB" },
    },
};
