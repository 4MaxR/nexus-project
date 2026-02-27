"use client";

// File: src/components/layout/header.tsx
// Marketing site header with navigation, locale toggle, theme toggle, and auth CTAs.
// Uses Sheet (slide-over) for mobile navigation.

import React, { useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useLocale } from "@/lib/i18n/locale-context";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, Sun, Moon, Globe, Sparkles } from "lucide-react";

export function Header() {
    const { t, locale, setLocale } = useLocale();
    const { setTheme, resolvedTheme } = useTheme();
    const [mobileOpen, setMobileOpen] = useState(false);

    const navLinks = [
        { href: "/", label: t("nav.home") },
        { href: "/pricing", label: t("nav.pricing") },
        { href: "/docs", label: t("nav.docs") },
    ];

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
            <nav
                className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
                aria-label="Main navigation"
            >
                {/* Logo */}
                <Link
                    href="/"
                    className="flex items-center gap-2 text-xl font-bold tracking-tight"
                >
                    <Sparkles className="h-6 w-6 text-primary" />
                    <span>Nexus</span>
                </Link>

                {/* Desktop nav */}
                <div className="hidden items-center gap-1 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Desktop actions */}
                <div className="hidden items-center gap-2 md:flex">
                    {/* Locale toggle */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" aria-label="Change language">
                                <Globe className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => setLocale("ar")}>
                                العربية {locale === "ar" && "✓"}
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => setLocale("en")}>
                                English {locale === "en" && "✓"}
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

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

                    {/* Auth links */}
                    <Link href="/auth/sign-in">
                        <Button variant="ghost" size="sm">
                            {t("nav.signIn")}
                        </Button>
                    </Link>
                    <Link href="/auth/sign-up">
                        <Button size="sm" className="bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-700 hover:to-violet-700">
                            {t("nav.signUp")}
                        </Button>
                    </Link>
                </div>

                {/* Mobile menu */}
                <div className="flex items-center gap-2 md:hidden">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
                        aria-label="Toggle theme"
                    >
                        <Sun className="h-4 w-4 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
                        <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
                    </Button>

                    <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" aria-label="Open menu">
                                <Menu className="h-5 w-5" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-72">
                            <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                            <SheetDescription className="sr-only">
                                Main navigation links and actions for the site.
                            </SheetDescription>
                            <div className="flex flex-col gap-4 pt-8">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="rounded-lg px-3 py-2 text-lg font-medium transition-colors hover:bg-accent"
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                                <hr className="my-2" />
                                <div className="flex items-center gap-2 px-3">
                                    <Globe className="h-4 w-4" />
                                    <button
                                        onClick={() => setLocale(locale === "ar" ? "en" : "ar")}
                                        className="text-sm font-medium"
                                    >
                                        {locale === "ar" ? "English" : "العربية"}
                                    </button>
                                </div>
                                <hr className="my-2" />
                                <Link href="/auth/sign-in" onClick={() => setMobileOpen(false)}>
                                    <Button variant="outline" className="w-full">
                                        {t("nav.signIn")}
                                    </Button>
                                </Link>
                                <Link href="/auth/sign-up" onClick={() => setMobileOpen(false)}>
                                    <Button className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white">
                                        {t("nav.signUp")}
                                    </Button>
                                </Link>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </nav>
        </header>
    );
}
