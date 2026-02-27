"use client";

// File: src/app/app/settings/page.tsx
// Settings page with tabbed layout: Profile, Preferences, Security.

import React, { useState } from "react";
import { useLocale } from "@/lib/i18n/locale-context";
import { useTheme } from "next-themes";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { settingsProfileSchema, changePasswordSchema, type SettingsProfileFormData, type ChangePasswordFormData } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
    const { t, locale, setLocale } = useLocale();
    const { theme, setTheme } = useTheme();
    const [saving, setSaving] = useState(false);

    const profileForm = useForm<SettingsProfileFormData>({
        resolver: zodResolver(settingsProfileSchema),
        defaultValues: { name: "Ahmed Hassan", email: "ahmed@acme.io" },
    });

    const passwordForm = useForm<ChangePasswordFormData>({
        resolver: zodResolver(changePasswordSchema),
    });

    async function onProfileSave() {
        const valid = await profileForm.trigger();
        if (!valid) return;
        setSaving(true);
        await new Promise((r) => setTimeout(r, 1000));
        toast.success("Profile updated successfully!");
        setSaving(false);
    }

    async function onPasswordChange(data: ChangePasswordFormData) {
        setSaving(true);
        await new Promise((r) => setTimeout(r, 1000));
        toast.success("Password changed successfully!");
        passwordForm.reset();
        setSaving(false);
        // Suppress unused var warning — data would be sent to API in real app
        void data;
    }

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">{t("settings.title")}</h2>

            <Tabs defaultValue="profile" className="space-y-6">
                <TabsList>
                    <TabsTrigger value="profile">{t("settings.profile")}</TabsTrigger>
                    <TabsTrigger value="preferences">{t("settings.preferences")}</TabsTrigger>
                    <TabsTrigger value="security">{t("settings.security")}</TabsTrigger>
                </TabsList>

                {/* Profile Tab */}
                <TabsContent value="profile">
                    <Card className="border-border/40">
                        <CardHeader>
                            <CardTitle className="text-base">{t("settings.profile")}</CardTitle>
                            <CardDescription>Update your personal information</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center gap-4">
                                <Avatar className="h-16 w-16">
                                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-violet-500 text-white text-lg">
                                        AH
                                    </AvatarFallback>
                                </Avatar>
                                <Button variant="outline" size="sm">Change Photo</Button>
                            </div>

                            <Separator />

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="settings-name">{t("auth.name")}</Label>
                                    <Input
                                        id="settings-name"
                                        {...profileForm.register("name")}
                                        aria-invalid={!!profileForm.formState.errors.name}
                                    />
                                    {profileForm.formState.errors.name && (
                                        <p className="text-sm text-destructive" role="alert">
                                            {profileForm.formState.errors.name.message}
                                        </p>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="settings-email">{t("auth.email")}</Label>
                                    <Input
                                        id="settings-email"
                                        type="email"
                                        {...profileForm.register("email")}
                                        aria-invalid={!!profileForm.formState.errors.email}
                                    />
                                    {profileForm.formState.errors.email && (
                                        <p className="text-sm text-destructive" role="alert">
                                            {profileForm.formState.errors.email.message}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <Button onClick={onProfileSave} disabled={saving}>
                                {saving && <Loader2 className="me-2 h-4 w-4 animate-spin" />}
                                {t("settings.save")}
                            </Button>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Preferences Tab */}
                <TabsContent value="preferences">
                    <Card className="border-border/40">
                        <CardHeader>
                            <CardTitle className="text-base">{t("settings.preferences")}</CardTitle>
                            <CardDescription>Customize your experience</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium">{t("settings.theme")}</p>
                                    <p className="text-xs text-muted-foreground">Choose your preferred appearance</p>
                                </div>
                                <Select value={theme ?? "system"} onValueChange={setTheme}>
                                    <SelectTrigger className="w-32">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="light">{t("settings.light")}</SelectItem>
                                        <SelectItem value="dark">{t("settings.dark")}</SelectItem>
                                        <SelectItem value="system">{t("settings.system")}</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <Separator />

                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium">{t("settings.language")}</p>
                                    <p className="text-xs text-muted-foreground">Select your preferred language</p>
                                </div>
                                <Select value={locale} onValueChange={(v) => setLocale(v as "ar" | "en")}>
                                    <SelectTrigger className="w-32">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="ar">العربية</SelectItem>
                                        <SelectItem value="en">English</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <Separator />

                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium">Email Notifications</p>
                                    <p className="text-xs text-muted-foreground">Receive email updates about activity</p>
                                </div>
                                <Switch defaultChecked />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Security Tab */}
                <TabsContent value="security">
                    <div className="space-y-6">
                        <Card className="border-border/40">
                            <CardHeader>
                                <CardTitle className="text-base">Change Password</CardTitle>
                                <CardDescription>Update your password to keep your account secure</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={passwordForm.handleSubmit(onPasswordChange)} className="space-y-4" noValidate>
                                    <div className="space-y-2">
                                        <Label htmlFor="currentPassword">Current Password</Label>
                                        <Input
                                            id="currentPassword"
                                            type="password"
                                            {...passwordForm.register("currentPassword")}
                                            aria-invalid={!!passwordForm.formState.errors.currentPassword}
                                        />
                                        {passwordForm.formState.errors.currentPassword && (
                                            <p className="text-sm text-destructive" role="alert">
                                                {passwordForm.formState.errors.currentPassword.message}
                                            </p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="newPassword">New Password</Label>
                                        <Input
                                            id="newPassword"
                                            type="password"
                                            {...passwordForm.register("newPassword")}
                                            aria-invalid={!!passwordForm.formState.errors.newPassword}
                                        />
                                        {passwordForm.formState.errors.newPassword && (
                                            <p className="text-sm text-destructive" role="alert">
                                                {passwordForm.formState.errors.newPassword.message}
                                            </p>
                                        )}
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="confirmNewPassword">Confirm New Password</Label>
                                        <Input
                                            id="confirmNewPassword"
                                            type="password"
                                            {...passwordForm.register("confirmNewPassword")}
                                            aria-invalid={!!passwordForm.formState.errors.confirmNewPassword}
                                        />
                                        {passwordForm.formState.errors.confirmNewPassword && (
                                            <p className="text-sm text-destructive" role="alert">
                                                {passwordForm.formState.errors.confirmNewPassword.message}
                                            </p>
                                        )}
                                    </div>
                                    <Button type="submit" disabled={saving}>
                                        {saving && <Loader2 className="me-2 h-4 w-4 animate-spin" />}
                                        Update Password
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>

                        <Card className="border-border/40">
                            <CardHeader>
                                <CardTitle className="text-base">Two-Factor Authentication</CardTitle>
                                <CardDescription>Add an extra layer of security to your account</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium">TOTP Authenticator</p>
                                        <p className="text-xs text-muted-foreground">
                                            Use an app like Google Authenticator or Authy
                                        </p>
                                    </div>
                                    <Switch />
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border-border/40 border-destructive/20">
                            <CardHeader>
                                <CardTitle className="text-base text-destructive">Danger Zone</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium">Delete Account</p>
                                        <p className="text-xs text-muted-foreground">
                                            Permanently delete your account and all data
                                        </p>
                                    </div>
                                    <Button variant="destructive" size="sm">
                                        Delete Account
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}
