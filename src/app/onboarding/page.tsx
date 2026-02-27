"use client";

// File: src/app/onboarding/page.tsx
// 3-step onboarding wizard: Profile → Workspace → Invite Team
// Uses a stepped form with progress indicator and back/next navigation.

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale } from "@/lib/i18n/locale-context";
import { profileSchema, workspaceSchema, type ProfileFormData, type WorkspaceFormData } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Sparkles, ArrowRight, ArrowLeft, Plus, X, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function OnboardingPage() {
    const { t } = useLocale();
    const router = useRouter();
    const [step, setStep] = useState(1);
    const [inviteEmails, setInviteEmails] = useState<string[]>([]);
    const [emailInput, setEmailInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const steps = [
        { id: 1, title: t("onboarding.step1.title"), description: t("onboarding.step1.description") },
        { id: 2, title: t("onboarding.step2.title"), description: t("onboarding.step2.description") },
        { id: 3, title: t("onboarding.step3.title"), description: t("onboarding.step3.description") },
    ];

    const profileForm = useForm<ProfileFormData>({
        resolver: zodResolver(profileSchema),
        defaultValues: { displayName: "", company: "", role: "" },
    });

    const workspaceForm = useForm<WorkspaceFormData>({
        resolver: zodResolver(workspaceSchema),
        defaultValues: { name: "", url: "", type: "startup" },
    });

    async function handleNext() {
        if (step === 1) {
            const valid = await profileForm.trigger();
            if (valid) setStep(2);
        } else if (step === 2) {
            const valid = await workspaceForm.trigger();
            if (valid) setStep(3);
        }
    }

    async function handleFinish() {
        setIsLoading(true);
        // Simulate API call
        await new Promise((r) => setTimeout(r, 1000));
        toast.success("Workspace created successfully!");
        router.push("/app/dashboard");
        setIsLoading(false);
    }

    function addEmail() {
        const trimmed = emailInput.trim();
        if (trimmed && !inviteEmails.includes(trimmed)) {
            setInviteEmails([...inviteEmails, trimmed]);
            setEmailInput("");
        }
    }

    function removeEmail(email: string) {
        setInviteEmails(inviteEmails.filter((e) => e !== email));
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-1/4 start-1/4 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
                <div className="absolute bottom-1/4 end-1/4 h-96 w-96 rounded-full bg-violet-500/10 blur-3xl" />
            </div>

            <div className="mb-8 flex items-center gap-2 text-xl font-bold">
                <Sparkles className="h-6 w-6 text-primary" />
                Nexus
            </div>

            <Card className="w-full max-w-lg border-border/40 bg-card/80 backdrop-blur-xl">
                <CardHeader>
                    <div className="mb-4">
                        <Progress value={(step / 3) * 100} className="h-1.5" />
                        <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                            {steps.map((s) => (
                                <span key={s.id} className={step >= s.id ? "text-primary font-medium" : ""}>
                                    {s.title}
                                </span>
                            ))}
                        </div>
                    </div>
                    <CardTitle>{steps[step - 1].title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{steps[step - 1].description}</p>
                </CardHeader>
                <CardContent>
                    {/* Step 1: Profile */}
                    {step === 1 && (
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="displayName">Display Name</Label>
                                <Input
                                    id="displayName"
                                    {...profileForm.register("displayName")}
                                    aria-invalid={!!profileForm.formState.errors.displayName}
                                />
                                {profileForm.formState.errors.displayName && (
                                    <p className="text-sm text-destructive" role="alert">
                                        {profileForm.formState.errors.displayName.message}
                                    </p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="company">Company</Label>
                                <Input
                                    id="company"
                                    {...profileForm.register("company")}
                                    aria-invalid={!!profileForm.formState.errors.company}
                                />
                                {profileForm.formState.errors.company && (
                                    <p className="text-sm text-destructive" role="alert">
                                        {profileForm.formState.errors.company.message}
                                    </p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="role">Your Role</Label>
                                <Input
                                    id="role"
                                    placeholder="e.g. Product Manager, Engineer"
                                    {...profileForm.register("role")}
                                    aria-invalid={!!profileForm.formState.errors.role}
                                />
                                {profileForm.formState.errors.role && (
                                    <p className="text-sm text-destructive" role="alert">
                                        {profileForm.formState.errors.role.message}
                                    </p>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Step 2: Workspace */}
                    {step === 2 && (
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="wsName">Workspace Name</Label>
                                <Input
                                    id="wsName"
                                    {...workspaceForm.register("name")}
                                    aria-invalid={!!workspaceForm.formState.errors.name}
                                />
                                {workspaceForm.formState.errors.name && (
                                    <p className="text-sm text-destructive" role="alert">
                                        {workspaceForm.formState.errors.name.message}
                                    </p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="wsUrl">Workspace URL</Label>
                                <div className="flex items-center gap-2">
                                    <span className="text-sm text-muted-foreground">nexus.app/</span>
                                    <Input
                                        id="wsUrl"
                                        placeholder="my-team"
                                        {...workspaceForm.register("url")}
                                        aria-invalid={!!workspaceForm.formState.errors.url}
                                    />
                                </div>
                                {workspaceForm.formState.errors.url && (
                                    <p className="text-sm text-destructive" role="alert">
                                        {workspaceForm.formState.errors.url.message}
                                    </p>
                                )}
                            </div>
                            <div className="space-y-2">
                                <Label>Organization Type</Label>
                                <Select
                                    value={workspaceForm.watch("type")}
                                    onValueChange={(v) => workspaceForm.setValue("type", v as WorkspaceFormData["type"])}
                                >
                                    <SelectTrigger>
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="startup">Startup</SelectItem>
                                        <SelectItem value="agency">Agency</SelectItem>
                                        <SelectItem value="enterprise">Enterprise</SelectItem>
                                        <SelectItem value="personal">Personal</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Invite Team */}
                    {step === 3 && (
                        <div className="space-y-4">
                            <div className="flex gap-2">
                                <Input
                                    type="email"
                                    placeholder="colleague@company.com"
                                    value={emailInput}
                                    onChange={(e) => setEmailInput(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addEmail())}
                                />
                                <Button type="button" variant="outline" size="icon" onClick={addEmail}>
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>

                            {inviteEmails.length > 0 && (
                                <div className="space-y-2">
                                    {inviteEmails.map((email) => (
                                        <div key={email} className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2 text-sm">
                                            <span>{email}</span>
                                            <button onClick={() => removeEmail(email)} className="text-muted-foreground hover:text-destructive">
                                                <X className="h-4 w-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {inviteEmails.length === 0 && (
                                <p className="text-sm text-muted-foreground text-center py-4">
                                    Add team member emails above, or skip this step.
                                </p>
                            )}
                        </div>
                    )}

                    {/* Navigation */}
                    <div className="mt-8 flex items-center justify-between">
                        {step > 1 ? (
                            <Button variant="ghost" onClick={() => setStep(step - 1)}>
                                <ArrowLeft className="me-2 h-4 w-4" />
                                {t("onboarding.back")}
                            </Button>
                        ) : (
                            <div />
                        )}

                        {step < 3 ? (
                            <Button onClick={handleNext} className="bg-gradient-to-r from-blue-600 to-violet-600 text-white">
                                {t("onboarding.next")}
                                <ArrowRight className="ms-2 h-4 w-4" />
                            </Button>
                        ) : (
                            <div className="flex gap-2">
                                <Button
                                    variant="ghost"
                                    onClick={() => router.push("/app/dashboard")}
                                >
                                    {t("onboarding.skip")}
                                </Button>
                                <Button
                                    onClick={handleFinish}
                                    disabled={isLoading}
                                    className="bg-gradient-to-r from-blue-600 to-violet-600 text-white"
                                >
                                    {isLoading && <Loader2 className="me-2 h-4 w-4 animate-spin" />}
                                    {t("onboarding.finish")}
                                </Button>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
