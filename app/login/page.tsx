"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const supabase = createClient();

    if (!supabase) {
      setError("Supabase is not configured. Please add your credentials to .env.local");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      router.push("/dashboard");
      router.refresh();
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center p-4">
      <div className="card-surface w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <h1 className="font-display text-2xl font-bold tracking-tight">
            {t("లాగిన్", "Login")}
          </h1>
          <p className="mt-2 text-sm text-ink-soft dark:text-parchment/70">
            {t("న్యాయమిత్రకు స్వాగతం", "Welcome back to NyayaMitra")}
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="email">
              {t("ఇమెయిల్", "Email")}
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-transparent"
              placeholder="user@example.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="password">
              {t("పాస్ వర్డ్", "Password")}
            </label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-transparent"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="rounded-lg bg-seal/10 p-3 text-sm text-seal dark:bg-seal/20 dark:text-red-400">
              {error}
            </div>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? t("లాగిన్ అవుతోంది...", "Logging in...") : t("లాగిన్", "Login")}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-ink-soft dark:text-parchment/70">
            {t("ఖాతా లేదా?", "Don't have an account? ")}
          </span>
          <Link href="/signup" className="font-medium text-marigold-dark hover:underline dark:text-marigold">
            {t("నమోదు చేసుకోండి", "Sign up")}
          </Link>
        </div>
      </div>
    </div>
  );
}
