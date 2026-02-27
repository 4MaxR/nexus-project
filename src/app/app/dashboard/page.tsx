"use client";

// File: src/app/app/dashboard/page.tsx
// Dashboard page with KPIs, activity feed, chart, and recent projects table.
// Demonstrates loading, error, and success states.

import React from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import { useAsync } from "@/hooks/use-async";
import { fetchKPIs, fetchActivity, fetchChartData, fetchProjects } from "@/lib/api/mock-api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { DollarSign, Users, FolderOpen, CheckCircle, TrendingUp, TrendingDown, AlertCircle, RefreshCw } from "lucide-react";
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from "recharts";
import type { KPI, ProjectStatus } from "@/types";

const iconMap: Record<string, React.ElementType> = {
    "dollar-sign": DollarSign,
    users: Users,
    "folder-open": FolderOpen,
    "check-circle": CheckCircle,
};

const statusVariants: Record<ProjectStatus, string> = {
    active: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    paused: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    completed: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    archived: "bg-gray-500/10 text-gray-600 dark:text-gray-400",
};

function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 py-8 text-center">
            <AlertCircle className="h-8 w-8 text-destructive" />
            <p className="text-sm text-muted-foreground">{message}</p>
            <Button variant="outline" size="sm" onClick={onRetry}>
                <RefreshCw className="me-2 h-3 w-3" />
                Try Again
            </Button>
        </div>
    );
}

function KPICard({ kpi, loading }: { kpi?: KPI; loading: boolean }) {
    if (loading || !kpi) {
        return (
            <Card className="border-border/40">
                <CardContent className="p-6">
                    <Skeleton className="h-4 w-24 mb-2" />
                    <Skeleton className="h-8 w-32 mb-2" />
                    <Skeleton className="h-3 w-20" />
                </CardContent>
            </Card>
        );
    }

    const Icon = iconMap[kpi.icon] ?? CheckCircle;
    const isPositive = kpi.change >= 0;

    return (
        <Card className="border-border/40 transition-all hover:shadow-md">
            <CardContent className="p-6">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-muted-foreground">{kpi.label}</p>
                    <div className="rounded-lg bg-primary/10 p-2">
                        <Icon className="h-4 w-4 text-primary" />
                    </div>
                </div>
                <p className="mt-2 text-3xl font-bold">{kpi.value}</p>
                <div className="mt-1 flex items-center gap-1 text-xs">
                    {isPositive ? (
                        <TrendingUp className="h-3 w-3 text-emerald-500" />
                    ) : (
                        <TrendingDown className="h-3 w-3 text-destructive" />
                    )}
                    <span className={isPositive ? "text-emerald-500" : "text-destructive"}>
                        {isPositive ? "+" : ""}
                        {kpi.change}%
                    </span>
                    <span className="text-muted-foreground">{kpi.changeLabel}</span>
                </div>
            </CardContent>
        </Card>
    );
}

export default function DashboardPage() {
    const { t } = useLocale();
    const kpis = useAsync(fetchKPIs, []);
    const activity = useAsync(fetchActivity, []);
    const chart = useAsync(fetchChartData, []);
    const projects = useAsync(fetchProjects, []);

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">{t("dashboard.welcome")}, Ahmed 👋</h2>
                <p className="text-muted-foreground">Here&apos;s what&apos;s happening with your workspace today.</p>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {kpis.error ? (
                    <div className="col-span-full">
                        <ErrorState message={kpis.error} onRetry={kpis.refetch} />
                    </div>
                ) : (
                    (kpis.data ?? Array(4).fill(undefined)).map((kpi: KPI | undefined, i: number) => (
                        <KPICard key={kpi?.id ?? i} kpi={kpi} loading={kpis.loading} />
                    ))
                )}
            </div>

            <div className="grid gap-6 lg:grid-cols-5">
                {/* Chart */}
                <Card className="border-border/40 lg:col-span-3">
                    <CardHeader>
                        <CardTitle className="text-base">{t("dashboard.chart.title")}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {chart.loading ? (
                            <Skeleton className="h-64 w-full" />
                        ) : chart.error ? (
                            <ErrorState message={chart.error} onRetry={chart.refetch} />
                        ) : (
                            <ResponsiveContainer width="100%" height={260}>
                                <AreaChart data={chart.data ?? []}>
                                    <defs>
                                        <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="hsl(220, 90%, 56%)" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="hsl(220, 90%, 56%)" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" className="stroke-border/30" />
                                    <XAxis dataKey="date" className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                                    <YAxis className="text-xs" tick={{ fill: "hsl(var(--muted-foreground))" }} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: "hsl(var(--card))",
                                            border: "1px solid hsl(var(--border))",
                                            borderRadius: "8px",
                                        }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="revenue"
                                        stroke="hsl(220, 90%, 56%)"
                                        fill="url(#revenueGradient)"
                                        strokeWidth={2}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        )}
                    </CardContent>
                </Card>

                {/* Activity Feed */}
                <Card className="border-border/40 lg:col-span-2">
                    <CardHeader>
                        <CardTitle className="text-base">{t("dashboard.activity.title")}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {activity.loading ? (
                            <div className="space-y-4">
                                {Array(4).fill(0).map((_, i) => (
                                    <div key={i} className="flex gap-3">
                                        <Skeleton className="h-8 w-8 rounded-full shrink-0" />
                                        <div className="space-y-1 flex-1">
                                            <Skeleton className="h-3 w-full" />
                                            <Skeleton className="h-3 w-20" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : activity.error ? (
                            <ErrorState message={activity.error} onRetry={activity.refetch} />
                        ) : (
                            <div className="space-y-4">
                                {activity.data?.map((item) => (
                                    <div key={item.id} className="flex items-start gap-3">
                                        <div className="shrink-0 h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-[10px] font-bold text-white">
                                            {item.user.split(" ").map((n) => n[0]).join("")}
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm">
                                                <span className="font-medium">{item.user}</span>{" "}
                                                <span className="text-muted-foreground">{item.action}</span>{" "}
                                                <span className="font-medium">{item.target}</span>
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {new Date(item.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Recent Projects Table */}
            <Card className="border-border/40">
                <CardHeader className="flex-row items-center justify-between">
                    <CardTitle className="text-base">{t("dashboard.table.title")}</CardTitle>
                    <Button variant="ghost" size="sm" asChild>
                        <a href="/app/projects">{t("common.viewAll")}</a>
                    </Button>
                </CardHeader>
                <CardContent>
                    {projects.loading ? (
                        <div className="space-y-3">
                            {Array(3).fill(0).map((_, i) => (
                                <Skeleton key={i} className="h-12 w-full" />
                            ))}
                        </div>
                    ) : projects.error ? (
                        <ErrorState message={projects.error} onRetry={projects.refetch} />
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Progress</TableHead>
                                    <TableHead className="hidden sm:table-cell">Updated</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {projects.data?.slice(0, 5).map((project) => (
                                    <TableRow key={project.id}>
                                        <TableCell className="font-medium">{project.name}</TableCell>
                                        <TableCell>
                                            <Badge variant="secondary" className={statusVariants[project.status]}>
                                                {project.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <div className="h-1.5 w-16 rounded-full bg-muted">
                                                    <div
                                                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                                                        style={{ width: `${project.progress}%` }}
                                                    />
                                                </div>
                                                <span className="text-xs text-muted-foreground">{project.progress}%</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="hidden sm:table-cell text-muted-foreground text-sm">
                                            {new Date(project.updatedAt).toLocaleDateString()}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
