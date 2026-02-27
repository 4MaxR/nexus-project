// File: src/lib/validations.ts
// Zod schemas for all forms in the application.
// Centralized here to keep validation logic DRY and importable from any component.

import { z } from "zod";

export const signInSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
});

export const signUpSchema = z
    .object({
        name: z.string().min(2, "Name must be at least 2 characters"),
        email: z.string().email("Please enter a valid email address"),
        password: z
            .string()
            .min(8, "Password must be at least 8 characters")
            .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
            .regex(/[0-9]/, "Password must contain at least one number"),
        confirmPassword: z.string(),
        acceptTerms: z.literal<boolean>(true, {
            errorMap: () => ({ message: "You must accept the terms" }),
        } as any),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

export const profileSchema = z.object({
    displayName: z.string().min(2, "Name must be at least 2 characters"),
    company: z.string().min(1, "Company is required"),
    role: z.string().min(1, "Role is required"),
});

export const workspaceSchema = z.object({
    name: z.string().min(2, "Workspace name must be at least 2 characters"),
    url: z
        .string()
        .min(3, "URL must be at least 3 characters")
        .regex(/^[a-z0-9-]+$/, "URL can only contain lowercase letters, numbers, and hyphens"),
    type: z.enum(["startup", "agency", "enterprise", "personal"]),
});

export const inviteSchema = z.object({
    emails: z.array(z.string().email("Invalid email address")).min(0),
});

export const settingsProfileSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
});

export const changePasswordSchema = z
    .object({
        currentPassword: z.string().min(8, "Password must be at least 8 characters"),
        newPassword: z
            .string()
            .min(8, "Password must be at least 8 characters")
            .regex(/[A-Z]/, "Must contain at least one uppercase letter")
            .regex(/[0-9]/, "Must contain at least one number"),
        confirmNewPassword: z.string(),
    })
    .refine((data) => data.newPassword === data.confirmNewPassword, {
        message: "Passwords do not match",
        path: ["confirmNewPassword"],
    });

export const inviteMemberSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
    role: z.enum(["admin", "member", "viewer"]),
});

// Type exports for react-hook-form
export type SignInFormData = z.infer<typeof signInSchema>;
export type SignUpFormData = z.infer<typeof signUpSchema>;
export type ProfileFormData = z.infer<typeof profileSchema>;
export type WorkspaceFormData = z.infer<typeof workspaceSchema>;
export type InviteFormData = z.infer<typeof inviteSchema>;
export type SettingsProfileFormData = z.infer<typeof settingsProfileSchema>;
export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;
export type InviteMemberFormData = z.infer<typeof inviteMemberSchema>;
