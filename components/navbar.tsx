"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Scale } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { LanguageSelector } from "@/components/language-selector";
import { useLanguage } from "@/components/language-provider";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { type User } from "@supabase/supabase-js";

const navItems = [
  { href: "/", te: "హోమ్", en: "Home" },
  { href: "/ai-assistant", te: "AI సహాయకుడు", en: "AI Assistant" },
  { href: "/upload", te: "పత్రాలు అప్‌లోడ్", en: "Upload Documents" },
  { href: "/dashboard", te: "డాష్‌బోర్డ్", en: "Dashboard" },
  { href: "/government-services", te: "ప్రభుత్వ సేవలు", en: "Govt. Services" },
  { href: "/about", te: "మా గురించి", en: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [open, setOpen] = React.useState(false);
  const [user, setUser] = React.useState<User | null>(null);

  React.useEffect(() => {
    const supabase = createClient();
    if (!supabase) return;

    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    if (!supabase) return;
    await supabase.auth.signOut();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-ink/8 bg-parchment/80 backdrop-blur-lg dark:border-parchment/10 dark:bg-night/80">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="seal-mark h-9 w-9 text-sm">
            <Scale className="h-4 w-4" strokeWidth={2.25} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            NyayaMitra
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-ink text-parchment dark:bg-marigold dark:text-night"
                    : "text-ink-soft hover:bg-ink/5 dark:text-parchment/70 dark:hover:bg-parchment/10"
                )}
              >
                {t(item.te, item.en)}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSelector />
          <ThemeToggle />
          {user ? (
            <button onClick={handleLogout} className={cn(buttonVariants({ size: "sm", variant: "outline" }))}>
              {t("లాగ్ అవుట్", "Logout")}
            </button>
          ) : (
            <Link href="/login" className={cn(buttonVariants({ size: "sm" }))}>
              {t("లాగిన్", "Login")}
            </Link>
          )}
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-full text-ink lg:hidden dark:text-parchment"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-ink/8 bg-parchment px-4 pb-6 pt-2 lg:hidden dark:border-parchment/10 dark:bg-night">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-xl px-4 py-3 text-sm font-medium",
                  pathname === item.href
                    ? "bg-ink text-parchment dark:bg-marigold dark:text-night"
                    : "text-ink-soft dark:text-parchment/70"
                )}
              >
                {t(item.te, item.en)}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between">
            <LanguageSelector />
            <ThemeToggle />
          </div>
          {user ? (
            <button
              onClick={() => {
                handleLogout();
                setOpen(false);
              }}
              className={cn(buttonVariants({ size: "sm", variant: "outline" }), "mt-4 w-full")}
            >
              {t("లాగ్ అవుట్", "Logout")}
            </button>
          ) : (
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className={cn(buttonVariants({ size: "sm" }), "mt-4 w-full")}
            >
              {t("లాగిన్", "Login")}
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
