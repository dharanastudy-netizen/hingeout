import type { Metadata } from "next";
import { ResetPasswordForm } from "@/components/ResetPasswordForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Choose a New Password",
  description: "Set a new password for your HingeOut student account.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token = "" } = await searchParams;

  return (
    <div className="bg-[#F8FAFC] py-12 sm:py-16">
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-md text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#4F46E5]">
            Account Recovery
          </p>
          <h1 className="mt-1.5 text-3xl font-bold tracking-tight text-[#0F172A]">
            Choose a new password
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            Enter a strong password (minimum 8 characters) for your HingeOut
            account.
          </p>
        </div>

        <div className="mt-8">
          <ResetPasswordForm token={token.trim()} />
        </div>
      </section>
    </div>
  );
}
