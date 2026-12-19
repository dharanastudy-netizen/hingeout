"use client";

import { ArrowRight, CheckCircle2, Lock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AUTH_CHANGE_EVENT } from "@/components/AuthForm";
import { Button, buttonStyles } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { PublicUserProfile } from "@/lib/auth";
import { replaceSavedSlugs } from "@/lib/saved-jobs";

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (!token) {
    return (
      <div className="mx-auto max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 text-center shadow-xs sm:p-8">
        <p className="text-sm font-semibold text-[#0F172A]">
          Missing or invalid password reset link
        </p>
        <p className="mt-1.5 text-xs text-[#475569]">
          Please request a new reset link to update your password.
        </p>
        <div className="mt-4">
          <Link
            href="/forgot-password"
            className={buttonStyles({ variant: "primary", size: "md" })}
          >
            Request New Reset Link
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (password.length < 8 || password.length > 128) {
      setError("Password must be between 8 and 128 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setPending(true);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password }),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        error?: string;
        user?: PublicUserProfile;
      };

      if (!res.ok || !payload.ok || !payload.user) {
        setError(
          payload.error || "Reset link is invalid or expired. Please request a new one.",
        );
        return;
      }

      replaceSavedSlugs(payload.user.savedJobs.map((item) => item.slug));
      window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
      setDone(true);
      router.push("/account");
      router.refresh();
    } catch {
      setError("Network error while connecting. Please try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
      {done ? (
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-[#16A34A]">
            <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-semibold text-[#0F172A]">
            Password updated
          </h2>
          <p className="text-sm text-[#475569]">
            Redirecting you to your account...
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            id="reset-password"
            name="password"
            type="password"
            label="New password"
            placeholder="At least 8 characters"
            autoComplete="new-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError(null);
            }}
            leadingIcon={<Lock className="h-4 w-4" />}
            required
          />

          <Input
            id="reset-confirm-password"
            name="confirmPassword"
            type="password"
            label="Confirm new password"
            placeholder="Re-enter your new password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (error) setError(null);
            }}
            leadingIcon={<Lock className="h-4 w-4" />}
            required
          />

          {error ? (
            <p
              role="alert"
              className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-medium text-[#DC2626]"
            >
              {error}
            </p>
          ) : null}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={pending}
          >
            <span>{pending ? "Updating password..." : "Update password"}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>
        </form>
      )}
    </div>
  );
}
