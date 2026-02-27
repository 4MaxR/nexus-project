"use client";

// File: src/app/pricing/page.tsx
// Pricing page with 3-tier cards and feature comparison.

import React from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useLocale } from "@/lib/i18n/locale-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { plans } from "@/lib/api/seed-data";
import Link from "next/link";

export default function PricingPage() {
    const { t } = useLocale();

    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main id="main-content" className="flex-1">
                <section className="py-24 sm:py-32">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto max-w-2xl text-center">
                            <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                                {t("nav.pricing")}
                            </h1>
                            <p className="mt-4 text-lg text-muted-foreground">
                                Simple, transparent pricing. No hidden fees.
                            </p>
                        </div>

                        <div className="mt-16 grid gap-8 md:grid-cols-3">
                            {plans.map((plan) => (
                                <Card
                                    key={plan.id}
                                    className={`relative flex flex-col border-border/40 ${plan.highlighted
                                            ? "scale-105 border-blue-500/50 shadow-xl shadow-blue-500/10 ring-1 ring-blue-500/20"
                                            : ""
                                        }`}
                                >
                                    {plan.highlighted && (
                                        <Badge className="absolute -top-3 start-1/2 -translate-x-1/2 bg-gradient-to-r from-blue-600 to-violet-600 text-white">
                                            Most Popular
                                        </Badge>
                                    )}
                                    <CardHeader className="pb-4">
                                        <CardTitle className="text-lg">{plan.name}</CardTitle>
                                        <div className="mt-2">
                                            <span className="text-4xl font-bold">${plan.price}</span>
                                            {plan.price > 0 && (
                                                <span className="text-muted-foreground">/{plan.interval}</span>
                                            )}
                                        </div>
                                    </CardHeader>
                                    <CardContent className="flex flex-1 flex-col">
                                        <ul className="flex-1 space-y-3">
                                            {plan.features.map((feature) => (
                                                <li key={feature} className="flex items-start gap-2 text-sm">
                                                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <Link href="/auth/sign-up" className="mt-8 block">
                                            <Button
                                                className={`w-full ${plan.highlighted
                                                        ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-700 hover:to-violet-700"
                                                        : ""
                                                    }`}
                                                variant={plan.highlighted ? "default" : "outline"}
                                            >
                                                {plan.price === 0 ? "Get Started Free" : "Start Free Trial"}
                                            </Button>
                                        </Link>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
