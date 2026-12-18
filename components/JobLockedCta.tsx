"use client";

import { Crown, Lock } from "lucide-react";
import { useState } from "react";
import { ProUpgradeModal } from "@/components/ProUpgradeModal";
import { Button } from "@/components/ui/Button";

interface JobLockedCtaProps {
  isLoggedIn: boolean;
  jobSlug: string;
  mode: "apply" | "hr";
}

export function JobLockedCta({
  isLoggedIn,
  jobSlug,
  mode,
}: JobLockedCtaProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      {mode === "apply" ? (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-indigo-200 bg-indigo-50/70 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4F46E5] text-white">
              <Lock aria-hidden="true" className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">
                Pro-Exclusive Apply Link
              </p>
              <p className="text-xs text-[#475569]">
                Apply link &amp; direct HR contacts are reserved for HingedOut
                Pro members.
              </p>
            </div>
          </div>
          <Button
            variant="primary"
            size="md"
            onClick={() => setModalOpen(true)}
            className="sm:ml-auto"
          >
            <Crown aria-hidden="true" className="h-4 w-4" />
            <span>Unlock with HingedOut Pro</span>
          </Button>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-indigo-200 bg-[#EEF2FF]/60 p-4">
          <div className="flex items-center gap-2.5">
            <Lock aria-hidden="true" className="h-4 w-4 shrink-0 text-[#4F46E5]" />
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">
                Direct HR / Recruiter Contact Locked
              </p>
              <p className="text-xs text-[#475569] blur-[2px] select-none" aria-hidden="true">
                hr-recruiting@company-portal.com
              </p>
            </div>
          </div>
          <Button
            variant="softPrimary"
            size="sm"
            onClick={() => setModalOpen(true)}
          >
            <Crown aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Unlock HR Contact</span>
          </Button>
        </div>
      )}

      <ProUpgradeModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        isLoggedIn={isLoggedIn}
        loginRedirectPath={`/jobs/${jobSlug}`}
      />
    </>
  );
}
