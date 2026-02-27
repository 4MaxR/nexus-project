"use client";

// File: src/app/app/projects/[id]/page.tsx
// Project detail page showing project info, members, and progress.

import React from "react";
import { useParams } from "next/navigation";
import { useAsync } from "@/hooks/use-async";
import { fetchProject } from "@/lib/api/mock-api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Calendar, Users, AlertCircle, RefreshCw } from "lucide-react";
import Link from "next/link";
import type { ProjectStatus } from "@/types";

const statusColors: Record<ProjectStatus, string> = {
    active: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    paused: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    completed: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    archived: "bg-gray-500/10 text-gray-600 dark:text-gray-400",
};

export default function ProjectDetailPage() {
    const params = useParams();
    const id = params.id as string;
    const { data: project, loading, error, refetch } = useAsync(
        () => fetchProject(id),
        [id]
    );

    if (loading) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-8 w-64" />
                <Skeleton className="h-4 w-96" />
                <Skeleton className="h-64 w-full" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center gap-3 py-16">
                <AlertCircle className="h-10 w-10 text-destructive" />
                <p className="text-muted-foreground">{error}</p>
                <Button variant="outline" onClick={refetch}>
                    <RefreshCw className="me-2 h-4 w-4" /> Try Again
                </Button>
            </div>
        );
    }

    if (!project) {
        return (
            <div className="flex flex-col items-center justify-center gap-3 py-16">
                <p className="text-muted-foreground">Project not found</p>
                <Link href="/app/projects">
                    <Button variant="outline">
                        <ArrowLeft className="me-2 h-4 w-4" /> Back to Projects
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/app/projects">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <div className="flex items-center gap-3">
                        <h2 className="text-2xl font-bold tracking-tight">{project.name}</h2>
                        <Badge variant="secondary" className={statusColors[project.status]}>
                            {project.status}
                        </Badge>
                    </div>
                    <p className="text-muted-foreground mt-1">{project.description}</p>
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <Card className="border-border/40">
                    <CardContent className="flex items-center gap-3 p-4">
                        <div className="rounded-lg bg-primary/10 p-2">
                            <Calendar className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Due Date</p>
                            <p className="text-sm font-medium">
                                {project.dueDate ? new Date(project.dueDate).toLocaleDateString() : "No deadline"}
                            </p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-border/40">
                    <CardContent className="flex items-center gap-3 p-4">
                        <div className="rounded-lg bg-primary/10 p-2">
                            <Users className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Members</p>
                            <p className="text-sm font-medium">{project.members.length} people</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="border-border/40">
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-xs text-muted-foreground">Progress</p>
                            <p className="text-sm font-medium">{project.progress}%</p>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                    </CardContent>
                </Card>
            </div>

            <Tabs defaultValue="overview">
                <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="tasks">Tasks</TabsTrigger>
                    <TabsTrigger value="files">Files</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="mt-6">
                    <Card className="border-border/40">
                        <CardHeader>
                            <CardTitle className="text-base">Project Details</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4 text-sm">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <p className="text-muted-foreground">Created</p>
                                    <p className="font-medium">{new Date(project.createdAt).toLocaleDateString()}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground">Last Updated</p>
                                    <p className="font-medium">{new Date(project.updatedAt).toLocaleDateString()}</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="tasks" className="mt-6">
                    <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                        <p className="text-muted-foreground">Task management coming soon</p>
                    </div>
                </TabsContent>
                <TabsContent value="files" className="mt-6">
                    <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                        <p className="text-muted-foreground">File management coming soon</p>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
