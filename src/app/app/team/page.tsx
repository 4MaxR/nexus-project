"use client";

// File: src/app/app/team/page.tsx
// Team members page with member list, role badges, invite modal, and status indicators.

import React, { useState } from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import { useAsync } from "@/hooks/use-async";
import { fetchTeamMembers } from "@/lib/api/mock-api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogDescription,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Plus, Search, AlertCircle, RefreshCw, MoreHorizontal } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import type { TeamRole } from "@/types";

const roleColors: Record<TeamRole, string> = {
    owner: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    admin: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    member: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    viewer: "bg-gray-500/10 text-gray-600 dark:text-gray-400",
};

const gradients = [
    "from-blue-500 to-cyan-500",
    "from-violet-500 to-purple-500",
    "from-emerald-500 to-teal-500",
    "from-amber-500 to-orange-500",
    "from-pink-500 to-rose-500",
    "from-indigo-500 to-blue-500",
];

export default function TeamPage() {
    const { t } = useLocale();
    const { data, loading, error, refetch } = useAsync(fetchTeamMembers, []);
    const [search, setSearch] = useState("");
    const [inviteOpen, setInviteOpen] = useState(false);

    const filtered = data?.filter((m) =>
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.email.toLowerCase().includes(search.toLowerCase())
    );

    function handleInvite() {
        toast.success("Invitation sent successfully!");
        setInviteOpen(false);
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-2xl font-bold tracking-tight">{t("team.title")}</h2>
                <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
                    <DialogTrigger asChild>
                        <Button className="bg-gradient-to-r from-blue-600 to-violet-600 text-white">
                            <Plus className="me-2 h-4 w-4" />
                            {t("team.invite")}
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>{t("team.invite")}</DialogTitle>
                            <DialogDescription className="sr-only">
                                Invite a new team member to your workspace by providing their email address and selecting a role.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 pt-4">
                            <div className="space-y-2">
                                <Label>{t("auth.email")}</Label>
                                <Input type="email" placeholder="colleague@company.com" />
                            </div>
                            <div className="space-y-2">
                                <Label>Role</Label>
                                <Select defaultValue="member">
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="admin">{t("team.role.admin")}</SelectItem>
                                        <SelectItem value="member">{t("team.role.member")}</SelectItem>
                                        <SelectItem value="viewer">{t("team.role.viewer")}</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <Button onClick={handleInvite} className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white">
                                Send Invitation
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="relative max-w-sm">
                <Search className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                    placeholder={t("team.search")}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="ps-9"
                />
            </div>

            {loading && (
                <div className="space-y-3">
                    {Array(4).fill(0).map((_, i) => (
                        <Card key={i} className="border-border/40">
                            <CardContent className="flex items-center gap-4 p-4">
                                <Skeleton className="h-10 w-10 rounded-full" />
                                <div className="space-y-1 flex-1">
                                    <Skeleton className="h-4 w-32" />
                                    <Skeleton className="h-3 w-48" />
                                </div>
                                <Skeleton className="h-6 w-16" />
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {error && (
                <div className="flex flex-col items-center justify-center gap-3 py-16">
                    <AlertCircle className="h-10 w-10 text-destructive" />
                    <p className="text-muted-foreground">{error}</p>
                    <Button variant="outline" onClick={refetch}>
                        <RefreshCw className="me-2 h-4 w-4" /> {t("common.retry")}
                    </Button>
                </div>
            )}

            {!loading && !error && (
                <Card className="border-border/40">
                    <CardHeader>
                        <CardTitle className="text-base">
                            {filtered?.length ?? 0} members
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="divide-y divide-border/40">
                            {filtered?.map((member, index) => (
                                <div
                                    key={member.id}
                                    className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-muted/30"
                                >
                                    <Avatar className="h-10 w-10">
                                        <AvatarFallback
                                            className={`bg-gradient-to-br ${gradients[index % gradients.length]} text-white text-xs`}
                                        >
                                            {member.name.split(" ").map((n) => n[0]).join("")}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <p className="text-sm font-medium truncate">{member.name}</p>
                                            {member.status === "invited" && (
                                                <Badge variant="outline" className="text-xs">
                                                    Invited
                                                </Badge>
                                            )}
                                        </div>
                                        <p className="text-xs text-muted-foreground truncate">{member.email}</p>
                                    </div>
                                    <Badge variant="secondary" className={roleColors[member.role]}>
                                        {t(`team.role.${member.role}` as "team.role.owner")}
                                    </Badge>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="shrink-0">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem>Change Role</DropdownMenuItem>
                                            <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
