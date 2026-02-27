"use client";

// File: src/app/app/billing/page.tsx
// Billing page with current plan, usage meters, and invoice history.

import React from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import { useAsync } from "@/hooks/use-async";
import { fetchSubscription, fetchInvoices } from "@/lib/api/mock-api";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { AlertCircle, RefreshCw, Check, Crown, Download } from "lucide-react";
import { plans } from "@/lib/api/seed-data";
import type { InvoiceStatus } from "@/types";

const invoiceStatusColors: Record<InvoiceStatus, string> = {
    paid: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    pending: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    overdue: "bg-red-500/10 text-red-600 dark:text-red-400",
    cancelled: "bg-gray-500/10 text-gray-600 dark:text-gray-400",
};

export default function BillingPage() {
    const { t } = useLocale();
    const sub = useAsync(fetchSubscription, []);
    const inv = useAsync(fetchInvoices, []);

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">{t("billing.title")}</h2>

            {/* Current Plan */}
            <Card className="border-border/40">
                <CardHeader>
                    <CardTitle className="text-base">{t("billing.currentPlan")}</CardTitle>
                </CardHeader>
                <CardContent>
                    {sub.loading ? (
                        <div className="space-y-3">
                            <Skeleton className="h-8 w-48" />
                            <Skeleton className="h-4 w-96" />
                        </div>
                    ) : sub.error ? (
                        <div className="flex flex-col items-center gap-3 py-4">
                            <AlertCircle className="h-8 w-8 text-destructive" />
                            <Button variant="outline" size="sm" onClick={sub.refetch}>
                                <RefreshCw className="me-2 h-3 w-3" /> {t("common.retry")}
                            </Button>
                        </div>
                    ) : sub.data && (
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <div className="flex items-center gap-2">
                                    <Crown className="h-5 w-5 text-amber-500" />
                                    <span className="text-2xl font-bold">{sub.data.plan.name}</span>
                                    <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                        {sub.data.status}
                                    </Badge>
                                </div>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    ${sub.data.plan.price}/{sub.data.plan.interval} · Renews{" "}
                                    {new Date(sub.data.currentPeriodEnd).toLocaleDateString()}
                                </p>
                            </div>
                            <Button className="bg-gradient-to-r from-blue-600 to-violet-600 text-white">
                                {t("billing.upgrade")}
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Usage */}
            {sub.data && (
                <Card className="border-border/40">
                    <CardHeader>
                        <CardTitle className="text-base">{t("billing.usage")}</CardTitle>
                        <CardDescription>Your current resource usage</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-6 sm:grid-cols-3">
                            {[
                                {
                                    label: "Projects",
                                    used: sub.data.usage.projects.used,
                                    limit: sub.data.usage.projects.limit,
                                },
                                {
                                    label: "Team Members",
                                    used: sub.data.usage.members.used,
                                    limit: sub.data.usage.members.limit,
                                },
                                {
                                    label: `Storage (${sub.data.usage.storage.unit})`,
                                    used: sub.data.usage.storage.used,
                                    limit: sub.data.usage.storage.limit,
                                },
                            ].map((item) => {
                                const isUnlimited = item.limit === -1;
                                const percentage = isUnlimited ? 0 : (item.used / item.limit) * 100;
                                return (
                                    <div key={item.label}>
                                        <div className="flex items-center justify-between mb-2">
                                            <p className="text-sm font-medium">{item.label}</p>
                                            <p className="text-sm text-muted-foreground">
                                                {item.used} / {isUnlimited ? "∞" : item.limit}
                                            </p>
                                        </div>
                                        <Progress value={isUnlimited ? 0 : percentage} className="h-2" />
                                    </div>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Plan Comparison */}
            <Card className="border-border/40">
                <CardHeader>
                    <CardTitle className="text-base">Available Plans</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 sm:grid-cols-3">
                        {plans.map((plan) => {
                            const isCurrent = sub.data?.plan.id === plan.id;
                            return (
                                <div
                                    key={plan.id}
                                    className={`rounded-xl border p-4 ${plan.highlighted
                                            ? "border-blue-500/30 bg-blue-500/5"
                                            : "border-border/40"
                                        }`}
                                >
                                    <h3 className="font-semibold">{plan.name}</h3>
                                    <p className="mt-1 text-2xl font-bold">
                                        ${plan.price}
                                        <span className="text-sm font-normal text-muted-foreground">
                                            /{plan.interval}
                                        </span>
                                    </p>
                                    <ul className="mt-4 space-y-2">
                                        {plan.features.slice(0, 4).map((f) => (
                                            <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <Check className="h-3 w-3 text-emerald-500 shrink-0" />
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                    <Button
                                        variant={isCurrent ? "outline" : plan.highlighted ? "default" : "outline"}
                                        size="sm"
                                        className={`mt-4 w-full ${plan.highlighted && !isCurrent
                                                ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white"
                                                : ""
                                            }`}
                                        disabled={isCurrent}
                                    >
                                        {isCurrent ? "Current Plan" : "Upgrade"}
                                    </Button>
                                </div>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            {/* Invoice History */}
            <Card className="border-border/40">
                <CardHeader>
                    <CardTitle className="text-base">{t("billing.invoices")}</CardTitle>
                </CardHeader>
                <CardContent>
                    {inv.loading ? (
                        <div className="space-y-3">
                            {Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
                        </div>
                    ) : inv.error ? (
                        <div className="flex flex-col items-center gap-3 py-4">
                            <AlertCircle className="h-8 w-8 text-destructive" />
                            <Button variant="outline" size="sm" onClick={inv.refetch}>
                                <RefreshCw className="me-2 h-3 w-3" /> {t("common.retry")}
                            </Button>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Amount</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="w-10" />
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {inv.data?.map((invoice) => (
                                    <TableRow key={invoice.id}>
                                        <TableCell className="text-sm">
                                            {new Date(invoice.date).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="text-sm">{invoice.description}</TableCell>
                                        <TableCell className="text-sm font-medium">
                                            ${invoice.amount.toFixed(2)}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="secondary" className={invoiceStatusColors[invoice.status]}>
                                                {invoice.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            <Button variant="ghost" size="icon" aria-label="Download invoice">
                                                <Download className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
