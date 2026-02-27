"use client";

// File: src/lib/i18n/locale-context.tsx
// React context for locale management with RTL/LTR support.
// Persists locale choice to localStorage and updates the document dir attribute.

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import {
    type Locale,
    type Direction,
    type TranslationKey,
    localeConfig,
    translations,
} from "./translations";

interface LocaleContextValue {
    locale: Locale;
    dir: Direction;
    setLocale: (locale: Locale) => void;
    t: (key: TranslationKey) => string;
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

const LOCALE_STORAGE_KEY = "saas-locale";

export function LocaleProvider({ children }: { children: React.ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>("ar");

    // Hydrate from localStorage on mount
    useEffect(() => {
        const stored = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
        if (stored && localeConfig[stored]) {
            setLocaleState(stored);
        }
    }, []);

    // Sync dir attribute and localStorage when locale changes
    useEffect(() => {
        const dir = localeConfig[locale].dir;
        document.documentElement.dir = dir;
        document.documentElement.lang = locale;
        localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    }, [locale]);

    const setLocale = useCallback((newLocale: Locale) => {
        setLocaleState(newLocale);
    }, []);

    // Translation function — returns the key itself if translation is missing
    const t = useCallback(
        (key: TranslationKey): string => {
            return translations[locale]?.[key] ?? key;
        },
        [locale]
    );

    return (
        <LocaleContext.Provider value={{ locale, dir: localeConfig[locale].dir, setLocale, t }}>
            {children}
        </LocaleContext.Provider>
    );
}

export function useLocale() {
    const context = useContext(LocaleContext);
    if (!context) {
        throw new Error("useLocale must be used within a LocaleProvider");
    }
    return context;
}
