"use client";

import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    setPending(true);
    try {
      const res = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };

      if (!res.ok || !payload.ok) {
        setError(
          payload.error || "Could not send reset link right now. Please try again.",
        );
        return;
      }

      setSentMessage(
        payload.message ||
          "If an account exists for that email, a password reset link has been sent (valid for 30 minutes).",
      );
    } catch {
      setError("Network error while connecting. Please try again.");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
      {sentMessage ? (
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-[#16A34A]">
            <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-semibold text-[#0F172A]">
            Check your inbox
          </h2>
          <p className="rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm text-[#15803D]">
            {sentMessage}
          </p>
          <p className="text-xs text-[#64748B]">
            Didn&apos;t see it? Check your spam or promotions folder, or wait a
            minute and try again.
          </p>
          <div className="pt-2">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:text-[#4338CA]"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            id="forgot-email"
            name="email"
            type="email"
            label="Email address"
            placeholder="you@college.edu"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(null);
            }}
            leadingIcon={<Mail className="h-4 w-4" />}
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
            <span>{pending ? "Sending link..." : "Send reset link"}</span>
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Button>

          <div className="pt-1 text-center">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#4F46E5]"
            >
              <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Back to Sign In</span>
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}
