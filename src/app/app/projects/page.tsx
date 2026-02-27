"use client";

// File: src/app/app/projects/page.tsx
// Projects list page with card grid, search, status filter, and empty state.

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useLocale } from "@/lib/i18n/locale-context";
import { useAsync } from "@/hooks/use-async";
import { fetchProjects } from "@/lib/api/mock-api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Plus, Search, FolderOpen, AlertCircle, RefreshCw, Users, Calendar } from "lucide-react";
import type { ProjectStatus } from "@/types";

const statusColors: Record<ProjectStatus, string> = {
    active: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    paused: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    completed: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    archived: "bg-gray-500/10 text-gray-600 dark:text-gray-400",
};

export default function ProjectsPage() {
    const { t } = useLocale();
    const { data, loading, error, refetch } = useAsync(fetchProjects, []);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("all");

    const filtered = useMemo(() => {
        if (!data) return [];
        return data.filter((p) => {
            const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
            const matchesStatus = statusFilter === "all" || p.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [data, search, statusFilter]);

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-2xl font-bold tracking-tight">{t("projects.title")}</h2>
                <Button className="bg-gradient-to-r from-blue-600 to-violet-600 text-white">
                    <Plus className="me-2 h-4 w-4" />
                    {t("projects.new")}
                </Button>
            </div>

            {/* Filters */}
            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                    <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder={t("projects.search")}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="ps-9"
                    />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-full sm:w-40">
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="active">{t("projects.status.active")}</SelectItem>
                        <SelectItem value="paused">{t("projects.status.paused")}</SelectItem>
                        <SelectItem value="completed">{t("projects.status.completed")}</SelectItem>
                        <SelectItem value="archived">{t("projects.status.archived")}</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Loading */}
            {loading && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {Array(6).fill(0).map((_, i) => (
                        <Card key={i} className="border-border/40">
                            <CardContent className="p-6 space-y-3">
                                <Skeleton className="h-5 w-3/4" />
                                <Skeleton className="h-3 w-full" />
                                <Skeleton className="h-3 w-2/3" />
                                <Skeleton className="h-2 w-full mt-4" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Error */}
            {error && (
                <div className="flex flex-col items-center justify-center gap-3 py-16">
                    <AlertCircle className="h-10 w-10 text-destructive" />
                    <p className="text-muted-foreground">{error}</p>
                    <Button variant="outline" onClick={refetch}>
                        <RefreshCw className="me-2 h-4 w-4" />
                        {t("common.retry")}
                    </Button>
                </div>
            )}

            {/* Empty state */}
            {!loading && !error && filtered.length === 0 && (
                <div className="flex flex-col items-center justify-center gap-4 py-16">
                    <div className="rounded-2xl bg-muted/50 p-6">
                        <FolderOpen className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold">{t("projects.empty.title")}</h3>
                    <p className="text-sm text-muted-foreground">{t("projects.empty.description")}</p>
                    <Button className="bg-gradient-to-r from-blue-600 to-violet-600 text-white">
                        <Plus className="me-2 h-4 w-4" />
                        {t("projects.new")}
                    </Button>
                </div>
            )}

            {/* Project Cards */}
            {!loading && !error && filtered.length > 0 && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filtered.map((project) => (
                        <Link key={project.id} href={`/app/projects/${project.id}`}>
                            <Card className="border-border/40 transition-all hover:border-border hover:shadow-md cursor-pointer h-full">
                                <CardHeader className="pb-3">
                                    <div className="flex items-start justify-between">
                                        <CardTitle className="text-base">{project.name}</CardTitle>
                                        <Badge variant="secondary" className={statusColors[project.status]}>
                                            {t(`projects.status.${project.status}` as "projects.status.active")}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <p className="text-sm text-muted-foreground line-clamp-2">
                                        {project.description}
                                    </p>

                                    <div>
                                        <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
                                            <span>Progress</span>
                                            <span>{project.progress}%</span>
                                        </div>
                                        <Progress value={project.progress} className="h-1.5" />
                                    </div>

                                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                                        <div className="flex items-center gap-1">
                                            <Users className="h-3 w-3" />
                                            <span>{project.members.length}</span>
                                        </div>
                                        {project.dueDate && (
                                            <div className="flex items-center gap-1">
                                                <Calendar className="h-3 w-3" />
                                                <span>{new Date(project.dueDate).toLocaleDateString()}</span>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
