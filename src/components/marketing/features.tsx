"use client";

// File: src/components/marketing/features.tsx
// Feature grid with icon cards highlighting the platform's key capabilities.

import React from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import { Card, CardContent } from "@/components/ui/card";
import {
    BarChart3,
    Shield,
    Zap,
    Users,
    Globe2,
    Layers,
} from "lucide-react";

const features = [
    {
        icon: Zap,
        title: "Lightning Fast",
        description: "Optimized for speed with edge computing and smart caching. Your team moves fast — your tools should too.",
        gradient: "from-amber-500 to-orange-500",
    },
    {
        icon: Shield,
        title: "Enterprise Security",
        description: "SOC2 compliant with end-to-end encryption, SSO, and granular access controls. Your data stays safe.",
        gradient: "from-emerald-500 to-teal-500",
    },
    {
        icon: BarChart3,
        title: "Real-time Analytics",
        description: "Track every metric that matters with customizable dashboards and automated reports.",
        gradient: "from-blue-500 to-cyan-500",
    },
    {
        icon: Users,
        title: "Team Collaboration",
        description: "Built-in messaging, shared workspaces, and real-time editing. Collaborate without context switching.",
        gradient: "from-violet-500 to-purple-500",
    },
    {
        icon: Globe2,
        title: "Global Scale",
        description: "Multi-region deployment with 99.99% uptime SLA. Serve teams across every timezone.",
        gradient: "from-pink-500 to-rose-500",
    },
    {
        icon: Layers,
        title: "API First",
        description: "Extensible REST & GraphQL APIs with webhooks. Integrate with your existing stack in minutes.",
        gradient: "from-indigo-500 to-blue-500",
    },
];

export function FeaturesSection() {
    const { t } = useLocale();

    return (
        <section className="py-24 sm:py-32" id="features">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        {t("landing.features.title")}
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        {t("landing.features.subtitle")}
                    </p>
                </div>

                <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature) => (
                        <Card
                            key={feature.title}
                            className="group relative overflow-hidden border-border/40 bg-card/50 backdrop-blur-sm transition-all hover:border-border hover:shadow-lg"
                        >
                            <CardContent className="p-6">
                                <div
                                    className={`inline-flex rounded-xl bg-gradient-to-br ${feature.gradient} p-3 text-white shadow-lg`}
                                >
                                    <feature.icon className="h-5 w-5" />
                                </div>
                                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    {feature.description}
                                </p>
                            </CardContent>

                            {/* Subtle hover glow effect */}
                            <div className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-br from-blue-500/5 to-violet-500/5 opacity-0 transition-opacity group-hover:opacity-100" />
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
