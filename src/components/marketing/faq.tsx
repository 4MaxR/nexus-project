"use client";

// File: src/components/marketing/faq.tsx
// Accordion FAQ section using shadcn Accordion for accessible expand/collapse.

import React from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

const faqItems = [
    {
        question: "Is there a free plan?",
        answer: "Yes! Our free plan includes up to 3 projects, 5 team members, and 1 GB of storage. No credit card required.",
    },
    {
        question: "Can I change plans at any time?",
        answer: "Absolutely. You can upgrade, downgrade, or cancel your plan at any time. Changes take effect at the start of your next billing cycle.",
    },
    {
        question: "What happens to my data if I cancel?",
        answer: "Your data is retained for 90 days after cancellation. You can export everything at any time, and we'll never hold your data hostage.",
    },
    {
        question: "Do you support SSO and SAML?",
        answer: "SSO with SAML 2.0 is available on our Enterprise plan. We also support Google Workspace and Microsoft Azure AD out of the box.",
    },
    {
        question: "Is my data secure?",
        answer: "We take security very seriously. All data is encrypted at rest and in transit. We're SOC2 Type II certified and GDPR compliant.",
    },
    {
        question: "Can I self-host Nexus?",
        answer: "Self-hosting is available on our Enterprise plan. Contact our sales team for a custom deployment setup.",
    },
];

export function FAQSection() {
    const { t } = useLocale();

    return (
        <section className="bg-muted/30 py-24 sm:py-32">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
                <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
                    {t("landing.faq.title")}
                </h2>

                <Accordion type="single" collapsible className="mt-12">
                    {faqItems.map((item, index) => (
                        <AccordionItem key={index} value={`faq-${index}`}>
                            <AccordionTrigger className="text-start text-base">
                                {item.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-muted-foreground">
                                {item.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
