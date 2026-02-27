"use client";

// File: src/components/marketing/trusted-by.tsx
// Social proof strip showing logos of companies that "trust" the product.

import React from "react";
import { useLocale } from "@/lib/i18n/locale-context";

const companies = [
    "Acme Corp", "GlobalTech", "InnovateCo", "PixelWorks",
    "CloudNest", "DataFlow",
];

export function TrustedBySection() {
    const { t } = useLocale();

    return (
        <section className="border-y border-border/40 bg-muted/20 py-10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <p className="mb-8 text-center text-sm font-medium text-muted-foreground">
                    {t("landing.trustedBy")}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
                    {companies.map((name) => (
                        <div
                            key={name}
                            className="text-lg font-bold tracking-tight text-muted-foreground/50 transition-colors hover:text-muted-foreground"
                        >
                            {name}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
