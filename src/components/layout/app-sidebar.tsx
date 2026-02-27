"use client";

// File: src/components/layout/app-sidebar.tsx
// Dashboard sidebar with navigation links, user menu, and collapse state.
// Uses shadcn Sheet on mobile, persistent sidebar on desktop.

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/lib/i18n/locale-context";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    FolderKanban,
    Users,
    Settings,
    CreditCard,
    Sparkles,
    LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

const navItems = [
    { icon: LayoutDashboard, labelKey: "nav.dashboard" as const, href: "/app/dashboard" },
    { icon: FolderKanban, labelKey: "nav.projects" as const, href: "/app/projects" },
    { icon: Users, labelKey: "nav.team" as const, href: "/app/team" },
    { icon: CreditCard, labelKey: "nav.billing" as const, href: "/app/billing" },
    { icon: Settings, labelKey: "nav.settings" as const, href: "/app/settings" },
];

export function AppSidebar() {
    const pathname = usePathname();
    const { t } = useLocale();

    return (
        <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:border-e lg:border-border/40 lg:bg-card">
            <div className="flex h-16 items-center gap-2 px-6 border-b border-border/40">
                <Sparkles className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold">Nexus</span>
            </div>

            <ScrollArea className="flex-1 px-3 py-4">
                <nav className="space-y-1" aria-label="Dashboard navigation">
                    {navItems.map((item) => {
                        const isActive =
                            pathname === item.href || pathname.startsWith(item.href + "/");
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                )}
                                aria-current={isActive ? "page" : undefined}
                            >
                                <item.icon className="h-4 w-4 shrink-0" />
                                {t(item.labelKey)}
                            </Link>
                        );
                    })}
                </nav>
            </ScrollArea>

            <Separator />
            <div className="p-4">
                <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-violet-500 text-white text-xs">
                            AH
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 truncate">
                        <p className="text-sm font-medium truncate">Ahmed Hassan</p>
                        <p className="text-xs text-muted-foreground truncate">ahmed@acme.io</p>
                    </div>
                    <Button variant="ghost" size="icon" className="shrink-0" aria-label={t("nav.logout")}>
                        <LogOut className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </aside>
    );
}
