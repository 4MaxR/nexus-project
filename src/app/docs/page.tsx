"use client";

// File: src/app/docs/page.tsx
// Simple docs page with sidebar navigation and content area.

import React, { useState } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { useLocale } from "@/lib/i18n/locale-context";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { BookOpen, Rocket, Shield, Code2, Puzzle, HelpCircle } from "lucide-react";

const docsNav = [
    { id: "getting-started", label: "Getting Started", icon: Rocket },
    { id: "authentication", label: "Authentication", icon: Shield },
    { id: "api-reference", label: "API Reference", icon: Code2 },
    { id: "integrations", label: "Integrations", icon: Puzzle },
    { id: "faq", label: "FAQ", icon: HelpCircle },
];

const docsContent: Record<string, { title: string; content: string[] }> = {
    "getting-started": {
        title: "Getting Started",
        content: [
            "Welcome to the Nexus documentation. This guide will walk you through the basics of setting up your workspace and getting started with the platform.",
            "## Prerequisites\n\nBefore you begin, make sure you have:\n- An active Nexus account (free or paid)\n- A modern web browser (Chrome, Firefox, Safari, Edge)\n- Your team members' email addresses for invitations",
            "## Quick Start\n\n1. **Create your account** — Sign up at nexus.app/sign-up\n2. **Set up your workspace** — Follow the onboarding wizard to configure your team\n3. **Create your first project** — Navigate to Projects and click 'New Project'\n4. **Invite your team** — Go to Team settings and send invitations",
            "## Core Concepts\n\n**Workspaces** are the top-level container for your organization. Each workspace has its own billing, team, and projects.\n\n**Projects** are where your work happens. Each project can have tasks, milestones, and team members assigned.\n\n**Roles** control access levels: Owner, Admin, Member, and Viewer.",
        ],
    },
    authentication: {
        title: "Authentication",
        content: [
            "Nexus supports multiple authentication methods to keep your account secure.",
            "## Email & Password\n\nThe default authentication method. Passwords must be at least 8 characters and include an uppercase letter and a number.",
            "## Single Sign-On (SSO)\n\nEnterprise plans support SAML 2.0 SSO. Supported providers include:\n- Google Workspace\n- Microsoft Azure AD\n- Okta\n- OneLogin",
            "## Two-Factor Authentication\n\nAdd an extra layer of security with TOTP-based 2FA. Enable it in Settings → Security.",
        ],
    },
    "api-reference": {
        title: "API Reference",
        content: [
            "The Nexus REST API gives you full programmatic access to your workspace data.",
            "## Base URL\n\n```\nhttps://api.nexus.app/v1\n```",
            "## Authentication\n\nAll API requests require a Bearer token in the Authorization header:\n\n```\nAuthorization: Bearer YOUR_API_KEY\n```",
            "## Rate Limits\n\n- Free: 100 requests/minute\n- Pro: 1,000 requests/minute\n- Enterprise: Custom limits",
        ],
    },
    integrations: {
        title: "Integrations",
        content: [
            "Connect Nexus with the tools your team already uses.",
            "## Available Integrations\n\n- **Slack** — Get notifications in your channels\n- **GitHub** — Link commits and PRs to tasks\n- **Jira** — Sync issues bidirectionally\n- **Figma** — Embed designs in projects\n- **Zapier** — Connect to 5,000+ apps",
        ],
    },
    faq: {
        title: "Frequently Asked Questions",
        content: [
            "Find answers to commonly asked questions about the Nexus platform.",
            "## Can I export my data?\n\nYes, you can export all your data at any time from Settings → Data Export. We support JSON and CSV formats.",
            "## Is there a mobile app?\n\nWe're working on native iOS and Android apps. In the meantime, our web app is fully responsive and works great on mobile browsers.",
            "## How do I delete my account?\n\nGo to Settings → Security → Delete Account. This action is irreversible and will permanently delete all your data after a 30-day grace period.",
        ],
    },
};

export default function DocsPage() {
    const { t } = useLocale();
    const [activeSection, setActiveSection] = useState("getting-started");
    const content = docsContent[activeSection];

    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main id="main-content" className="flex-1">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex gap-8 py-12">
                        {/* Sidebar */}
                        <aside className="hidden w-56 shrink-0 md:block">
                            <div className="sticky top-24">
                                <div className="flex items-center gap-2 mb-4">
                                    <BookOpen className="h-5 w-5 text-primary" />
                                    <h2 className="font-semibold">{t("nav.docs")}</h2>
                                </div>
                                <ScrollArea className="h-[calc(100vh-12rem)]">
                                    <nav className="space-y-1" aria-label="Documentation navigation">
                                        {docsNav.map((item) => (
                                            <button
                                                key={item.id}
                                                onClick={() => setActiveSection(item.id)}
                                                className={cn(
                                                    "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors text-start",
                                                    activeSection === item.id
                                                        ? "bg-primary/10 text-primary"
                                                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                                                )}
                                                aria-current={activeSection === item.id ? "page" : undefined}
                                            >
                                                <item.icon className="h-4 w-4 shrink-0" />
                                                {item.label}
                                            </button>
                                        ))}
                                    </nav>
                                </ScrollArea>
                            </div>
                        </aside>

                        {/* Content */}
                        <article className="min-w-0 flex-1">
                            <h1 className="text-3xl font-bold tracking-tight">{content.title}</h1>
                            <div className="mt-8 space-y-6">
                                {content.content.map((block, i) => (
                                    <div
                                        key={i}
                                        className="prose prose-neutral dark:prose-invert max-w-none text-muted-foreground [&_h2]:text-foreground [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_strong]:text-foreground [&_code]:rounded [&_code]:bg-muted [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-sm"
                                    >
                                        {/* Render markdown-like content as plain text with basic formatting */}
                                        {block.split("\n").map((line, j) => {
                                            if (line.startsWith("## ")) {
                                                return <h2 key={j}>{line.replace("## ", "")}</h2>;
                                            }
                                            if (line.startsWith("- ")) {
                                                return (
                                                    <li key={j} className="ms-4 list-disc">
                                                        {line.replace("- ", "")}
                                                    </li>
                                                );
                                            }
                                            if (line.startsWith("```")) return null;
                                            if (line.match(/^\d+\./)) {
                                                return (
                                                    <li key={j} className="ms-4 list-decimal">
                                                        {line.replace(/^\d+\.\s*/, "")}
                                                    </li>
                                                );
                                            }
                                            if (line.trim() === "") return <br key={j} />;
                                            return <p key={j}>{line}</p>;
                                        })}
                                    </div>
                                ))}
                            </div>
                        </article>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
