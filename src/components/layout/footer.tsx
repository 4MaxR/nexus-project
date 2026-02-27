"use client";

// File: src/components/layout/footer.tsx
// Marketing site footer with multi-column links and copyright.

import React from "react";
import Link from "next/link";
import { useLocale } from "@/lib/i18n/locale-context";
import { Sparkles } from "lucide-react";

export function Footer() {
    const { t } = useLocale();

    const columns = [
        {
            title: t("footer.product"),
            links: [
                { label: t("nav.pricing"), href: "/pricing" },
                { label: t("nav.docs"), href: "/docs" },
                { label: "Changelog", href: "#" },
                { label: "Integrations", href: "#" },
            ],
        },
        {
            title: t("footer.company"),
            links: [
                { label: t("footer.about"), href: "#" },
                { label: t("footer.blog"), href: "#" },
                { label: t("footer.careers"), href: "#" },
                { label: t("footer.support"), href: "#" },
            ],
        },
        {
            title: t("footer.legal"),
            links: [
                { label: t("footer.privacy"), href: "#" },
                { label: t("footer.terms"), href: "#" },
                { label: "Cookies", href: "#" },
            ],
        },
    ];

    return (
        <footer className="border-t border-border/40 bg-muted/30">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
                    {/* Brand column */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
                            <Sparkles className="h-5 w-5 text-primary" />
                            Nexus
                        </Link>
                        <p className="mt-3 text-sm text-muted-foreground max-w-xs">
                            The modern platform for teams who build great products.
                        </p>
                    </div>

                    {/* Link columns */}
                    {columns.map((col) => (
                        <div key={col.title}>
                            <h3 className="text-sm font-semibold">{col.title}</h3>
                            <ul className="mt-3 space-y-2">
                                {col.links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                                            {...(link.href.startsWith("http")
                                                ? { target: "_blank", rel: "noopener noreferrer" }
                                                : {})}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mt-10 border-t border-border/40 pt-6 text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Nexus. {t("footer.copyright")}
                </div>
            </div>
        </footer>
    );
}
