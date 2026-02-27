// File: src/hooks/use-async.ts
// Generic hook for managing async operations with loading, error, and data states.
// Prevents boilerplate in every component that fetches data.

"use client";

import { useState, useEffect, useCallback } from "react";
import type { ApiResponse } from "@/types";

interface AsyncState<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
    refetch: () => void;
}

export function useAsync<T>(
    asyncFn: () => Promise<ApiResponse<T>>,
    deps: React.DependencyList = []
): AsyncState<T> {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const execute = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await asyncFn();
            if (response.success) {
                setData(response.data);
            } else {
                setError(response.error ?? "An unknown error occurred");
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : "An unexpected error occurred");
        } finally {
            setLoading(false);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);

    useEffect(() => {
        execute();
    }, [execute]);

    return { data, loading, error, refetch: execute };
}
