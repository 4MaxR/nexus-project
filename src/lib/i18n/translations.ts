// File: src/lib/i18n/translations.ts
// Translation dictionaries for Arabic (default) and English.
// Only UI chrome strings are translated — content/seed data stays in English for demo purposes.

export type Locale = "ar" | "en";
export type Direction = "rtl" | "ltr";

export const localeConfig: Record<Locale, { label: string; dir: Direction }> = {
    ar: { label: "العربية", dir: "rtl" },
    en: { label: "English", dir: "ltr" },
};

export type TranslationKey = keyof typeof translations.en;

export const translations = {
    en: {
        // Navigation
        "nav.home": "Home",
        "nav.pricing": "Pricing",
        "nav.docs": "Docs",
        "nav.signIn": "Sign In",
        "nav.signUp": "Sign Up",
        "nav.dashboard": "Dashboard",
        "nav.projects": "Projects",
        "nav.team": "Team",
        "nav.settings": "Settings",
        "nav.billing": "Billing",
        "nav.logout": "Log Out",

        // Landing
        "landing.hero.title": "Build Faster. Ship Smarter.",
        "landing.hero.subtitle":
            "The all-in-one platform that helps teams collaborate, track progress, and deliver remarkable products.",
        "landing.hero.cta": "Start Free Trial",
        "landing.hero.secondaryCta": "See How It Works",
        "landing.trustedBy": "Trusted by innovative teams worldwide",
        "landing.features.title": "Everything you need to succeed",
        "landing.features.subtitle":
            "Powerful features designed to streamline your workflow and boost productivity.",
        "landing.howItWorks.title": "How it works",
        "landing.howItWorks.subtitle": "Get started in three simple steps",
        "landing.testimonials.title": "Loved by teams everywhere",
        "landing.faq.title": "Frequently Asked Questions",
        "landing.cta.title": "Ready to transform your workflow?",
        "landing.cta.subtitle":
            "Join thousands of teams already using our platform to build better products.",
        "landing.cta.button": "Get Started for Free",

        // Auth
        "auth.signIn.title": "Welcome back",
        "auth.signIn.subtitle": "Sign in to your account to continue",
        "auth.signUp.title": "Create your account",
        "auth.signUp.subtitle": "Start your free trial today",
        "auth.email": "Email",
        "auth.password": "Password",
        "auth.confirmPassword": "Confirm Password",
        "auth.name": "Full Name",
        "auth.forgotPassword": "Forgot password?",
        "auth.noAccount": "Don't have an account?",
        "auth.hasAccount": "Already have an account?",
        "auth.acceptTerms": "I accept the Terms of Service and Privacy Policy",
        "auth.continueWith": "Or continue with",

        // Onboarding
        "onboarding.title": "Let's set up your workspace",
        "onboarding.step1.title": "Your Profile",
        "onboarding.step1.description": "Tell us about yourself",
        "onboarding.step2.title": "Workspace",
        "onboarding.step2.description": "Configure your workspace",
        "onboarding.step3.title": "Invite Team",
        "onboarding.step3.description": "Bring your team on board",
        "onboarding.next": "Continue",
        "onboarding.back": "Back",
        "onboarding.finish": "Launch Workspace",
        "onboarding.skip": "Skip for now",

        // Dashboard
        "dashboard.title": "Dashboard",
        "dashboard.welcome": "Welcome back",
        "dashboard.kpi.revenue": "Total Revenue",
        "dashboard.kpi.users": "Active Users",
        "dashboard.kpi.projects": "Active Projects",
        "dashboard.kpi.tasks": "Tasks Completed",
        "dashboard.activity.title": "Recent Activity",
        "dashboard.chart.title": "Performance Overview",
        "dashboard.table.title": "Recent Projects",

        // Projects
        "projects.title": "Projects",
        "projects.new": "New Project",
        "projects.search": "Search projects...",
        "projects.empty.title": "No projects yet",
        "projects.empty.description": "Create your first project to get started",
        "projects.status.active": "Active",
        "projects.status.paused": "Paused",
        "projects.status.completed": "Completed",
        "projects.status.archived": "Archived",

        // Team
        "team.title": "Team Members",
        "team.invite": "Invite Member",
        "team.search": "Search members...",
        "team.role.owner": "Owner",
        "team.role.admin": "Admin",
        "team.role.member": "Member",
        "team.role.viewer": "Viewer",

        // Settings
        "settings.title": "Settings",
        "settings.profile": "Profile",
        "settings.preferences": "Preferences",
        "settings.security": "Security",
        "settings.save": "Save Changes",
        "settings.theme": "Theme",
        "settings.language": "Language",
        "settings.dark": "Dark",
        "settings.light": "Light",
        "settings.system": "System",

        // Billing
        "billing.title": "Billing",
        "billing.currentPlan": "Current Plan",
        "billing.upgrade": "Upgrade Plan",
        "billing.invoices": "Invoices",
        "billing.usage": "Usage",

        // Common
        "common.loading": "Loading...",
        "common.error": "Something went wrong",
        "common.retry": "Try Again",
        "common.save": "Save",
        "common.cancel": "Cancel",
        "common.delete": "Delete",
        "common.edit": "Edit",
        "common.create": "Create",
        "common.search": "Search",
        "common.noResults": "No results found",
        "common.viewAll": "View All",

        // Footer
        "footer.product": "Product",
        "footer.company": "Company",
        "footer.resources": "Resources",
        "footer.legal": "Legal",
        "footer.about": "About",
        "footer.blog": "Blog",
        "footer.careers": "Careers",
        "footer.support": "Support",
        "footer.privacy": "Privacy Policy",
        "footer.terms": "Terms of Service",
        "footer.copyright": "All rights reserved.",
    },

    ar: {
        // Navigation
        "nav.home": "الرئيسية",
        "nav.pricing": "الأسعار",
        "nav.docs": "المستندات",
        "nav.signIn": "تسجيل الدخول",
        "nav.signUp": "إنشاء حساب",
        "nav.dashboard": "لوحة التحكم",
        "nav.projects": "المشاريع",
        "nav.team": "الفريق",
        "nav.settings": "الإعدادات",
        "nav.billing": "الفواتير",
        "nav.logout": "تسجيل الخروج",

        // Landing
        "landing.hero.title": "ابنِ أسرع. أطلق بذكاء.",
        "landing.hero.subtitle":
            "المنصة المتكاملة التي تساعد الفرق على التعاون وتتبع التقدم وتقديم منتجات رائعة.",
        "landing.hero.cta": "ابدأ تجربة مجانية",
        "landing.hero.secondaryCta": "شاهد كيف يعمل",
        "landing.trustedBy": "موثوق به من قبل فرق مبتكرة حول العالم",
        "landing.features.title": "كل ما تحتاجه للنجاح",
        "landing.features.subtitle":
            "ميزات قوية مصممة لتبسيط سير عملك وزيادة إنتاجيتك.",
        "landing.howItWorks.title": "كيف يعمل",
        "landing.howItWorks.subtitle": "ابدأ في ثلاث خطوات بسيطة",
        "landing.testimonials.title": "محبوب من الفرق في كل مكان",
        "landing.faq.title": "الأسئلة الشائعة",
        "landing.cta.title": "مستعد لتحويل سير عملك؟",
        "landing.cta.subtitle":
            "انضم إلى آلاف الفرق التي تستخدم منصتنا بالفعل لبناء منتجات أفضل.",
        "landing.cta.button": "ابدأ مجانًا",

        // Auth
        "auth.signIn.title": "مرحبًا بعودتك",
        "auth.signIn.subtitle": "سجّل الدخول إلى حسابك للمتابعة",
        "auth.signUp.title": "أنشئ حسابك",
        "auth.signUp.subtitle": "ابدأ تجربتك المجانية اليوم",
        "auth.email": "البريد الإلكتروني",
        "auth.password": "كلمة المرور",
        "auth.confirmPassword": "تأكيد كلمة المرور",
        "auth.name": "الاسم الكامل",
        "auth.forgotPassword": "نسيت كلمة المرور؟",
        "auth.noAccount": "ليس لديك حساب؟",
        "auth.hasAccount": "لديك حساب بالفعل؟",
        "auth.acceptTerms": "أوافق على شروط الخدمة وسياسة الخصوصية",
        "auth.continueWith": "أو المتابعة باستخدام",

        // Onboarding
        "onboarding.title": "لنقم بإعداد مساحة عملك",
        "onboarding.step1.title": "ملفك الشخصي",
        "onboarding.step1.description": "أخبرنا عن نفسك",
        "onboarding.step2.title": "مساحة العمل",
        "onboarding.step2.description": "قم بتكوين مساحة عملك",
        "onboarding.step3.title": "دعوة الفريق",
        "onboarding.step3.description": "أحضر فريقك على متن المنصة",
        "onboarding.next": "متابعة",
        "onboarding.back": "رجوع",
        "onboarding.finish": "إطلاق مساحة العمل",
        "onboarding.skip": "تخطي الآن",

        // Dashboard
        "dashboard.title": "لوحة التحكم",
        "dashboard.welcome": "مرحبًا بعودتك",
        "dashboard.kpi.revenue": "إجمالي الإيرادات",
        "dashboard.kpi.users": "المستخدمون النشطون",
        "dashboard.kpi.projects": "المشاريع النشطة",
        "dashboard.kpi.tasks": "المهام المكتملة",
        "dashboard.activity.title": "النشاط الأخير",
        "dashboard.chart.title": "نظرة عامة على الأداء",
        "dashboard.table.title": "المشاريع الأخيرة",

        // Projects
        "projects.title": "المشاريع",
        "projects.new": "مشروع جديد",
        "projects.search": "البحث في المشاريع...",
        "projects.empty.title": "لا توجد مشاريع بعد",
        "projects.empty.description": "أنشئ مشروعك الأول للبدء",
        "projects.status.active": "نشط",
        "projects.status.paused": "متوقف",
        "projects.status.completed": "مكتمل",
        "projects.status.archived": "مؤرشف",

        // Team
        "team.title": "أعضاء الفريق",
        "team.invite": "دعوة عضو",
        "team.search": "البحث في الأعضاء...",
        "team.role.owner": "مالك",
        "team.role.admin": "مدير",
        "team.role.member": "عضو",
        "team.role.viewer": "مشاهد",

        // Settings
        "settings.title": "الإعدادات",
        "settings.profile": "الملف الشخصي",
        "settings.preferences": "التفضيلات",
        "settings.security": "الأمان",
        "settings.save": "حفظ التغييرات",
        "settings.theme": "المظهر",
        "settings.language": "اللغة",
        "settings.dark": "داكن",
        "settings.light": "فاتح",
        "settings.system": "النظام",

        // Billing
        "billing.title": "الفواتير",
        "billing.currentPlan": "الخطة الحالية",
        "billing.upgrade": "ترقية الخطة",
        "billing.invoices": "الفواتير",
        "billing.usage": "الاستخدام",

        // Common
        "common.loading": "جاري التحميل...",
        "common.error": "حدث خطأ ما",
        "common.retry": "حاول مرة أخرى",
        "common.save": "حفظ",
        "common.cancel": "إلغاء",
        "common.delete": "حذف",
        "common.edit": "تعديل",
        "common.create": "إنشاء",
        "common.search": "بحث",
        "common.noResults": "لا توجد نتائج",
        "common.viewAll": "عرض الكل",

        // Footer
        "footer.product": "المنتج",
        "footer.company": "الشركة",
        "footer.resources": "الموارد",
        "footer.legal": "قانوني",
        "footer.about": "عن الشركة",
        "footer.blog": "المدونة",
        "footer.careers": "الوظائف",
        "footer.support": "الدعم",
        "footer.privacy": "سياسة الخصوصية",
        "footer.terms": "شروط الخدمة",
        "footer.copyright": "جميع الحقوق محفوظة.",
    },
} as const;
