// File: src/lib/api/mock-api.ts
// Mock API layer that simulates network latency and occasional errors.
// Every function returns a typed ApiResponse<T> with realistic delays.
// Error rate is configurable — defaults to 10% to demonstrate error states.

import type { ApiResponse, Project, TeamMember, KPI, ActivityItem, ChartDataPoint, Invoice, Subscription, User } from "@/types";
import { currentUser, projects, teamMembers, kpis, activityItems, chartData, invoices, currentSubscription } from "./seed-data";

const ERROR_RATE = 0.1; // 10% chance of simulated error
const MIN_DELAY = 200;
const MAX_DELAY = 800;

// Simulates network latency with a random delay between MIN and MAX
function randomDelay(): Promise<void> {
    const ms = Math.floor(Math.random() * (MAX_DELAY - MIN_DELAY)) + MIN_DELAY;
    return new Promise((resolve) => setTimeout(resolve, ms));
}

// Wraps a response with simulated delay and optional random failure
async function mockResponse<T>(data: T): Promise<ApiResponse<T>> {
    await randomDelay();

    if (Math.random() < ERROR_RATE) {
        return {
            data: data, // still provide data shape for type safety
            success: false,
            error: "A simulated network error occurred. Please try again.",
        };
    }

    return { data, success: true };
}

// --- Auth ---
export async function signIn(_email: string, _password: string): Promise<ApiResponse<User>> {
    return mockResponse(currentUser);
}

export async function signUp(_name: string, _email: string, _password: string): Promise<ApiResponse<User>> {
    return mockResponse({ ...currentUser, name: _name, email: _email });
}

// --- Dashboard ---
export async function fetchKPIs(): Promise<ApiResponse<KPI[]>> {
    return mockResponse(kpis);
}

export async function fetchActivity(): Promise<ApiResponse<ActivityItem[]>> {
    return mockResponse(activityItems);
}

export async function fetchChartData(): Promise<ApiResponse<ChartDataPoint[]>> {
    return mockResponse(chartData);
}

// --- Projects ---
export async function fetchProjects(): Promise<ApiResponse<Project[]>> {
    return mockResponse(projects);
}

export async function fetchProject(id: string): Promise<ApiResponse<Project | null>> {
    const project = projects.find((p) => p.id === id) ?? null;
    return mockResponse(project);
}

// --- Team ---
export async function fetchTeamMembers(): Promise<ApiResponse<TeamMember[]>> {
    return mockResponse(teamMembers);
}

// --- Billing ---
export async function fetchSubscription(): Promise<ApiResponse<Subscription>> {
    return mockResponse(currentSubscription);
}

export async function fetchInvoices(): Promise<ApiResponse<Invoice[]>> {
    return mockResponse(invoices);
}

// --- Settings ---
export async function fetchCurrentUser(): Promise<ApiResponse<User>> {
    return mockResponse(currentUser);
}

export async function updateProfile(_data: Partial<User>): Promise<ApiResponse<User>> {
    return mockResponse({ ...currentUser, ..._data });
}
