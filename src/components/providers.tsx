"use client";

// File: src/components/providers.tsx
// Wraps the entire app with all necessary context providers.
// Order matters: ThemeProvider must be outside LocaleProvider
// because theme class needs to be on <html> first for Tailwind.

import React from "react";
import { ThemeProvider } from "next-themes";
import { LocaleProvider } from "@/lib/i18n/locale-context";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
        >
            <LocaleProvider>
                {children}
                <Toaster position="bottom-right" richColors closeButton />
            </LocaleProvider>
        </ThemeProvider>
    );
}
