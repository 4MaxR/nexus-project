"use client";

// File: src/components/layout/app-header.tsx
// Dashboard top header bar with mobile menu trigger, breadcrumb area, and user actions.

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useLocale } from "@/lib/i18n/locale-context";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import {
    Menu,
    Sun,
    Moon,
    Globe,
    LayoutDashboard,
    FolderKanban,
    Users,
    Settings,
    CreditCard,
    Sparkles,
    LogOut,
} from "lucide-react";

const navItems = [
    { icon: LayoutDashboard, labelKey: "nav.dashboard" as const, href: "/app/dashboard" },
    { icon: FolderKanban, labelKey: "nav.projects" as const, href: "/app/projects" },
    { icon: Users, labelKey: "nav.team" as const, href: "/app/team" },
    { icon: CreditCard, labelKey: "nav.billing" as const, href: "/app/billing" },
    { icon: Settings, labelKey: "nav.settings" as const, href: "/app/settings" },
];

export function AppHeader() {
    const pathname = usePathname();
    const { t, locale, setLocale } = useLocale();
    const { setTheme, resolvedTheme } = useTheme();
    const [mobileOpen, setMobileOpen] = useState(false);

    // Derive page title from route
    const pageTitle = navItems.find(
        (item) => pathname === item.href || pathname.startsWith(item.href + "/")
    );

    return (
        <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border/40 bg-background/80 px-4 backdrop-blur-xl sm:px-6">
            {/* Mobile menu button */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open sidebar">
                        <Menu className="h-5 w-5" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72 p-0">
                    <SheetTitle className="sr-only">Dashboard Navigation</SheetTitle>
                    <SheetDescription className="sr-only">
                        Sidebar navigation menu for the dashboard.
                    </SheetDescription>
                    <div className="flex h-16 items-center gap-2 px-6 border-b border-border/40">
                        <Sparkles className="h-6 w-6 text-primary" />
                        <span className="text-lg font-bold">Nexus</span>
                    </div>
                    <ScrollArea className="flex-1 px-3 py-4">
                        <nav className="space-y-1">
                            {navItems.map((item) => {
                                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                                            isActive
                                                ? "bg-primary/10 text-primary"
                                                : "text-muted-foreground hover:bg-accent"
                                        )}
                                        onClick={() => setMobileOpen(false)}
                                        aria-current={isActive ? "page" : undefined}
                                    >
                                        <item.icon className="h-4 w-4" />
                                        {t(item.labelKey)}
                                    </Link>
                                );
                            })}
                        </nav>
                    </ScrollArea>
                </SheetContent>
            </Sheet>

            {/* Page title */}
            <h1 className="text-lg font-semibold">
                {pageTitle ? t(pageTitle.labelKey) : ""}
            </h1>

            <div className="ms-auto flex items-center gap-2">
                {/* Locale toggle */}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setLocale(locale === "ar" ? "en" : "ar")}
                    aria-label="Change language"
                >
                    <Globe className="h-4 w-4" />
                </Button>

                {/* Theme toggle */}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                    aria-label="Toggle theme"
                >
                    <Sun className="h-4 w-4 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
                    <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
                </Button>

                {/* User menu */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="relative h-9 w-9 rounded-full" aria-label="User menu">
                            <Avatar className="h-9 w-9">
                                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-violet-500 text-white text-xs">
                                    AH
                                </AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                        <div className="px-2 py-1.5">
                            <p className="text-sm font-medium">Ahmed Hassan</p>
                            <p className="text-xs text-muted-foreground">ahmed@acme.io</p>
                        </div>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                            <Link href="/app/settings">{t("nav.settings")}</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <Link href="/app/billing">{t("nav.billing")}</Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                            <LogOut className="h-4 w-4 me-2" />
                            {t("nav.logout")}
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
