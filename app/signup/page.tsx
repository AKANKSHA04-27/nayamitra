"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/components/language-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const supabase = createClient();

    if (!supabase) {
      setError("Supabase is not configured. Please add your credentials to .env.local");
      setLoading(false);
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${location.origin}/auth/callback`,
      }
    });

    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      setSuccess(true);
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center p-4">
      <div className="card-surface w-full max-w-md p-8">
        <div className="mb-8 text-center">
          <h1 className="font-display text-2xl font-bold tracking-tight">
            {t("ఖాతా సృష్టించండి", "Create an Account")}
          </h1>
          <p className="mt-2 text-sm text-ink-soft dark:text-parchment/70">
            {t("న్యాయమిత్రలో చేరండి", "Join NyayaMitra")}
          </p>
        </div>

        {success ? (
          <div className="rounded-lg bg-banyan/10 p-4 text-center text-banyan dark:bg-banyan/20 dark:text-green-400">
            <h3 className="font-semibold">{t("ఖాతా సృష్టించబడింది!", "Account Created!")}</h3>
            <p className="mt-2 text-sm">
              {t(
                "దయచేసి మీ ఇమెయిల్‌ను తనిఖీ చేసి, నిర్ధారణ లింక్‌పై క్లిక్ చేయండి.",
                "Please check your email and click the confirmation link to verify your account."
              )}
            </p>
            <Button
              className="mt-6 w-full"
              variant="outline"
              onClick={() => router.push("/login")}
            >
              {t("లాగిన్‌కి వెళ్లండి", "Go to Login")}
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSignup} className="space-y-4">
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
                minLength={6}
              />
            </div>

            {error && (
              <div className="rounded-lg bg-seal/10 p-3 text-sm text-seal dark:bg-seal/20 dark:text-red-400">
                {error}
              </div>
            )}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? t("సృష్టిస్తోంది...", "Creating...") : t("నమోదు చేసుకోండి", "Sign Up")}
            </Button>
          </form>
        )}

        {!success && (
          <div className="mt-6 text-center text-sm">
            <span className="text-ink-soft dark:text-parchment/70">
              {t("ఇప్పటికే ఖాతా ఉందా? ", "Already have an account? ")}
            </span>
            <Link href="/login" className="font-medium text-marigold-dark hover:underline dark:text-marigold">
              {t("లాగిన్", "Login")}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
