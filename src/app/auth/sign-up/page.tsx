"use client";

// File: src/app/auth/sign-up/page.tsx
// Sign-up page with name, email, password, confirm, terms checkbox.

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale } from "@/lib/i18n/locale-context";
import { signUpSchema, type SignUpFormData } from "@/lib/validations";
import { signUp } from "@/lib/api/mock-api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function SignUpPage() {
    const { t } = useLocale();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<SignUpFormData>({
        resolver: zodResolver(signUpSchema),
    });

    async function onSubmit(data: SignUpFormData) {
        setIsLoading(true);
        try {
            const response = await signUp(data.name, data.email, data.password);
            if (response.success) {
                document.cookie = "auth-token=mock-jwt-token; path=/; SameSite=Strict";
                toast.success("Account created successfully!");
                router.push("/onboarding");
            } else {
                toast.error(response.error ?? "Sign up failed");
            }
        } catch {
            toast.error("An unexpected error occurred");
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center px-4 py-12">
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/3 start-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
                <div className="absolute bottom-1/3 end-1/4 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
            </div>

            <Card className="w-full max-w-md border-border/40 bg-card/80 backdrop-blur-xl">
                <CardHeader className="text-center">
                    <Link href="/" className="mx-auto mb-4 flex items-center gap-2 text-xl font-bold">
                        <Sparkles className="h-6 w-6 text-primary" />
                        Nexus
                    </Link>
                    <CardTitle className="text-2xl">{t("auth.signUp.title")}</CardTitle>
                    <p className="text-sm text-muted-foreground">{t("auth.signUp.subtitle")}</p>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                        <div className="space-y-2">
                            <Label htmlFor="name">{t("auth.name")}</Label>
                            <Input
                                id="name"
                                autoComplete="name"
                                aria-invalid={!!errors.name}
                                aria-describedby={errors.name ? "name-error" : undefined}
                                {...register("name")}
                            />
                            {errors.name && (
                                <p id="name-error" className="text-sm text-destructive" role="alert">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email">{t("auth.email")}</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="name@example.com"
                                autoComplete="email"
                                aria-invalid={!!errors.email}
                                aria-describedby={errors.email ? "email-error" : undefined}
                                {...register("email")}
                            />
                            {errors.email && (
                                <p id="email-error" className="text-sm text-destructive" role="alert">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="password">{t("auth.password")}</Label>
                            <Input
                                id="password"
                                type="password"
                                autoComplete="new-password"
                                aria-invalid={!!errors.password}
                                aria-describedby={errors.password ? "password-error" : undefined}
                                {...register("password")}
                            />
                            {errors.password && (
                                <p id="password-error" className="text-sm text-destructive" role="alert">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="confirmPassword">{t("auth.confirmPassword")}</Label>
                            <Input
                                id="confirmPassword"
                                type="password"
                                autoComplete="new-password"
                                aria-invalid={!!errors.confirmPassword}
                                aria-describedby={errors.confirmPassword ? "confirm-error" : undefined}
                                {...register("confirmPassword")}
                            />
                            {errors.confirmPassword && (
                                <p id="confirm-error" className="text-sm text-destructive" role="alert">
                                    {errors.confirmPassword.message}
                                </p>
                            )}
                        </div>

                        <div className="flex items-start gap-2">
                            <input
                                type="checkbox"
                                id="acceptTerms"
                                className="mt-1 h-4 w-4 rounded border-border accent-primary"
                                {...register("acceptTerms")}
                            />
                            <Label htmlFor="acceptTerms" className="text-sm font-normal text-muted-foreground leading-snug">
                                {t("auth.acceptTerms")}
                            </Label>
                        </div>
                        {errors.acceptTerms && (
                            <p className="text-sm text-destructive" role="alert">
                                {errors.acceptTerms.message}
                            </p>
                        )}

                        <Button
                            type="submit"
                            className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white hover:from-blue-700 hover:to-violet-700"
                            disabled={isLoading}
                        >
                            {isLoading && <Loader2 className="me-2 h-4 w-4 animate-spin" />}
                            {t("nav.signUp")}
                        </Button>
                    </form>

                    <p className="mt-6 text-center text-sm text-muted-foreground">
                        {t("auth.hasAccount")}{" "}
                        <Link href="/auth/sign-in" className="font-medium text-primary hover:underline">
                            {t("nav.signIn")}
                        </Link>
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
