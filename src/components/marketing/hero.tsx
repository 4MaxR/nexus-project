"use client";

// File: src/components/marketing/hero.tsx
// Hero section with animated gradient background, headline, and dual CTAs.
// Uses CSS motion-safe for animations to respect prefers-reduced-motion.

import React from "react";
import Link from "next/link";
import { useLocale } from "@/lib/i18n/locale-context";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export function HeroSection() {
    const { t } = useLocale();

    return (
        <section className="relative overflow-hidden">
            {/* Animated gradient background orbs */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 start-1/4 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl motion-safe:animate-pulse" />
                <div className="absolute bottom-1/4 end-1/4 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl motion-safe:animate-pulse [animation-delay:1s]" />
                <div className="absolute top-1/2 start-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl motion-safe:animate-pulse [animation-delay:2s]" />
            </div>

            <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
                <div className="mx-auto max-w-3xl text-center">
                    {/* Badge */}
                    <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/40 bg-muted/50 px-4 py-1.5 text-sm backdrop-blur-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                        </span>
                        <span className="text-muted-foreground">Now in public beta</span>
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
                        <span className="bg-gradient-to-r from-foreground via-foreground/80 to-foreground bg-clip-text">
                            {t("landing.hero.title")}
                        </span>
                    </h1>

                    <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
                        {t("landing.hero.subtitle")}
                    </p>

                    <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                        <Link href="/auth/sign-up">
                            <Button
                                size="lg"
                                className="group min-w-[200px] bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-500/25 transition-all hover:from-blue-700 hover:to-violet-700 hover:shadow-xl hover:shadow-blue-500/30"
                            >
                                {t("landing.hero.cta")}
                                <ArrowRight className="ms-2 h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                            </Button>
                        </Link>
                        <Button variant="outline" size="lg" className="min-w-[200px] gap-2">
                            <Play className="h-4 w-4" />
                            {t("landing.hero.secondaryCta")}
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}
