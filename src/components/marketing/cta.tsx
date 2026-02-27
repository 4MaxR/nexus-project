"use client";

// File: src/components/marketing/cta.tsx
// Full-width call-to-action section with gradient background.

import React from "react";
import Link from "next/link";
import { useLocale } from "@/lib/i18n/locale-context";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
    const { t } = useLocale();

    return (
        <section className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-violet-600 to-purple-700 px-6 py-20 text-center text-white shadow-2xl sm:px-12">
                    {/* Decorative overlay circles */}
                    <div className="absolute top-0 start-0 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-2xl" />
                    <div className="absolute bottom-0 end-0 h-64 w-64 translate-x-1/2 translate-y-1/2 rounded-full bg-white/10 blur-2xl" />

                    <div className="relative">
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            {t("landing.cta.title")}
                        </h2>
                        <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
                            {t("landing.cta.subtitle")}
                        </p>
                        <Link href="/auth/sign-up" className="mt-8 inline-block">
                            <Button
                                size="lg"
                                className="group bg-white text-violet-700 shadow-lg hover:bg-white/90"
                            >
                                {t("landing.cta.button")}
                                <ArrowRight className="ms-2 h-4 w-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
