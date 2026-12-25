"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/ui/Toast";

interface AiCopyCodeBlockProps {
  label?: string;
  content: string;
  toastTitle?: string;
}

export function AiCopyCodeBlock({
  label = "Copy-paste prompt / rule",
  content,
  toastTitle = "Copied to clipboard",
}: AiCopyCodeBlockProps) {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      showToast({
        tone: "success",
        title: toastTitle,
        description: "Paste this directly into your agent instructions.",
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      showToast({
        tone: "error",
        title: "Copy failed",
        description: "Please select and copy the text manually.",
      });
    }
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center justify-between gap-3 border-b border-slate-200/80 pb-2.5">
        <span className="font-mono text-xs font-medium text-slate-600">
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
            copied
              ? "border-emerald-200/80 bg-emerald-50 text-emerald-700"
              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
          }`}
        >
          {copied ? (
            <>
              <Check aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Copied ✓</span>
            </>
          ) : (
            <>
              <Copy aria-hidden="true" className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="mt-3 whitespace-pre-wrap font-mono text-[13px] leading-relaxed text-slate-900">
        {content}
      </pre>
    </div>
  );
}
