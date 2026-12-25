import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/ForgotPasswordForm";

export const metadata: Metadata = {
  title: "Forgot Password",
  description:
    "Request a password reset link for your HingeOut student account.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ForgotPasswordPage() {
  return (
    <div className="bg-[#F8FAFC] py-12 sm:py-16">
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-md text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
            Account Recovery
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#0F172A]">
            Reset your password
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            Enter the email linked to your HingeOut account and we&apos;ll send
            you a 30-minute reset link.
          </p>
        </div>

        <div className="mt-8">
          <ForgotPasswordForm />
        </div>
      </section>
    </div>
  );
}
