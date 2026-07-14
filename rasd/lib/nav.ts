// Single source of truth for the sidebar navigation + feature registry.
// The `href` of an item doubles as its FEATURE KEY for package entitlements.
// Corporate Intelligence — standalone product (corporate-only nav).

export type NavItem = {
  ar: string; en: string; href?: string; matchPrefix?: string;
  soon?: boolean; action?: "logout"; plan?: boolean; danger?: boolean; adminOnly?: boolean;
};
export type NavGroup = { key: string; icon: string; ar: string; en: string; defaultOpen?: boolean; items: NavItem[] };

// UI-level admin allowlist for the entitlements panel (extend as needed).
export const ADMIN_EMAILS = ["abbaskareemsaddam@gmail.com", "admin@mpii.iq"];
export const isAdminEmail = (email?: string | null) =>
  !!email && ADMIN_EMAILS.map((e) => e.toLowerCase()).includes(email.toLowerCase());

export const PLANS: { key: string; ar: string }[] = [
  { key: "trial", ar: "تجريبي" }, { key: "basic", ar: "أساسي" },
  { key: "pro", ar: "احترافي" }, { key: "enterprise", ar: "مؤسّسي" },
];

export const NAV_GROUPS: NavGroup[] = [
  {
    key: "corporate", icon: "🏢", ar: "استخبارات الشركات", en: "Corporate Intelligence", defaultOpen: true,
    items: [
      { ar: "لوحة الشركة الموحّدة", en: "Company Dashboard", href: "/monitor/corporate" },
      { ar: "سمعة الشركة", en: "Brand Reputation", href: "/monitor/corporate/reputation" },
      { ar: "رادار الأزمات", en: "Crisis Radar", href: "/monitor/corporate/crisis", danger: true },
      { ar: "مركز الاستجابة", en: "Response Center", href: "/monitor/corporate/response" },
      { ar: "ريفيوات Google", en: "Google Reviews", href: "/monitor/corporate/reviews" },
      { ar: "استطلاع المنتجات (الطلب والمشاكل)", en: "Product Survey", href: "/monitor/corporate/products" },
      { ar: "شكاوى العملاء", en: "Customer Complaints", href: "/monitor/corporate/complaints" },
      { ar: "مراقبة المنافسين", en: "Competitor Monitoring", href: "/monitor/corporate/competitors" },
      { ar: "مراقبة الاحتيال والصفحات المزيفة", en: "Fraud & Fake Pages", href: "/monitor/corporate/fraud" },
      { ar: "مؤشر المخاطر المؤسسية", en: "Corporate Risk Index", href: "/monitor/corporate/risk-index" },
      { ar: "تقرير البراند التنفيذي", en: "Executive Brand Report", href: "/monitor/corporate/report" },
    ],
  },
  {
    key: "system", icon: "⚙️", ar: "الحساب والإعدادات", en: "Account & Settings",
    items: [
      { ar: "الحساب واشتراكي", en: "Account & Subscription", href: "/monitor/account" },
      { ar: "الباقة الحالية", en: "Current Plan", plan: true },
      { ar: "إدارة المؤسسات (العملاء)", en: "Organizations (Clients)", href: "/monitor/system/organizations", adminOnly: true },
      { ar: "إدارة الباقات والصلاحيات", en: "Packages & Entitlements", href: "/monitor/system/packages", adminOnly: true },
      { ar: "تسجيل الخروج", en: "Log out", action: "logout" },
    ],
  },
];

// Toggleable features = items with a real route (href) that aren't the admin panel itself.
export function featureRegistry(): { group: string; items: { key: string; ar: string; en: string }[] }[] {
  return NAV_GROUPS.map((g) => ({
    group: g.ar,
    items: g.items.filter((it) => it.href && !it.soon && !it.adminOnly && !it.plan && it.action !== "logout")
      .map((it) => ({ key: it.href!, ar: it.ar, en: it.en })),
  })).filter((g) => g.items.length > 0);
}
