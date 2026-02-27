"use client";

// File: src/components/marketing/testimonials.tsx
// Testimonial cards with avatars, quotes, and star ratings.

import React from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Sarah Chen",
        role: "CTO, TechFlow",
        initials: "SC",
        gradient: "from-blue-500 to-cyan-500",
        quote: "Nexus transformed how our engineering team collaborates. We shipped 40% faster in the first quarter.",
        rating: 5,
    },
    {
        name: "Marcus Williams",
        role: "Product Lead, DesignHub",
        initials: "MW",
        gradient: "from-violet-500 to-purple-500",
        quote: "The analytics dashboard alone saved us from needing two other tools. Clean, fast, and exactly what we needed.",
        rating: 5,
    },
    {
        name: "Aisha Khalid",
        role: "Founder, LaunchPad",
        initials: "AK",
        gradient: "from-emerald-500 to-teal-500",
        quote: "Moving from spreadsheets to Nexus was the best decision we made this year. Our team loves it.",
        rating: 5,
    },
];

export function TestimonialsSection() {
    const { t } = useLocale();

    return (
        <section className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
                    {t("landing.testimonials.title")}
                </h2>

                <div className="mt-16 grid gap-8 md:grid-cols-3">
                    {testimonials.map((testimonial) => (
                        <Card
                            key={testimonial.name}
                            className="border-border/40 bg-card/50 backdrop-blur-sm"
                        >
                            <CardContent className="p-6">
                                {/* Stars */}
                                <div className="mb-4 flex gap-0.5">
                                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className="h-4 w-4 fill-amber-400 text-amber-400"
                                        />
                                    ))}
                                </div>

                                <blockquote className="text-sm leading-relaxed text-muted-foreground">
                                    &ldquo;{testimonial.quote}&rdquo;
                                </blockquote>

                                <div className="mt-6 flex items-center gap-3">
                                    <Avatar className="h-10 w-10">
                                        <AvatarFallback
                                            className={`bg-gradient-to-br ${testimonial.gradient} text-white text-xs`}
                                        >
                                            {testimonial.initials}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="text-sm font-semibold">{testimonial.name}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {testimonial.role}
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}
