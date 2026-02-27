"use client";

// File: src/components/marketing/how-it-works.tsx
// Three-step process section with numbered steps and connecting visual.

import React from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import { UserPlus, Settings2, Rocket } from "lucide-react";

const steps = [
    {
        icon: UserPlus,
        step: "01",
        title: "Create Your Account",
        description: "Sign up in seconds with email or SSO. No credit card required for the free tier.",
    },
    {
        icon: Settings2,
        step: "02",
        title: "Configure Your Workspace",
        description: "Set up your team, create projects, and customize your workflow to match how you work.",
    },
    {
        icon: Rocket,
        step: "03",
        title: "Launch & Grow",
        description: "Start collaborating immediately. Track progress, analyze results, and scale as you grow.",
    },
];

export function HowItWorksSection() {
    const { t } = useLocale();

    return (
        <section className="bg-muted/30 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                        {t("landing.howItWorks.title")}
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        {t("landing.howItWorks.subtitle")}
                    </p>
                </div>

                <div className="mt-16 grid gap-8 md:grid-cols-3">
                    {steps.map((step, index) => (
                        <div key={step.step} className="relative text-center">
                            {/* Connector line (hidden on mobile and after last item) */}
                            {index < steps.length - 1 && (
                                <div className="absolute top-12 start-1/2 hidden h-0.5 w-full bg-gradient-to-r from-border to-transparent md:block" />
                            )}

                            <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/10 to-violet-500/10 ring-1 ring-border/40">
                                <step.icon className="h-8 w-8 text-primary" />
                                <span className="absolute -top-2 -end-2 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-violet-600 text-xs font-bold text-white">
                                    {step.step}
                                </span>
                            </div>

                            <h3 className="text-lg font-semibold">{step.title}</h3>
                            <p className="mt-2 text-sm text-muted-foreground mx-auto max-w-xs">
                                {step.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
