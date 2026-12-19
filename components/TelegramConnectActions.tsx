"use client";

import { Check, Copy, ExternalLink, Send, Smartphone } from "lucide-react";
import { useState } from "react";
import { Button, buttonStyles } from "@/components/ui/Button";

interface TelegramConnectActionsProps {
  botUsername: string;
  startId: string;
  compact?: boolean;
}

export function TelegramConnectActions({
  botUsername,
  startId,
  compact = false,
}: TelegramConnectActionsProps) {
  const [copiedCommand, setCopiedCommand] = useState(false);

  const webUrl = `https://t.me/${botUsername}?start=${encodeURIComponent(
    startId,
  )}`;
  const appUrl = `tg://resolve?domain=${encodeURIComponent(
    botUsername,
  )}&start=${encodeURIComponent(startId)}`;
  const startCommand = `/start ${startId}`;

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText(startCommand);
      setCopiedCommand(true);
      window.setTimeout(() => setCopiedCommand(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2">
        <a
          href={appUrl}
          className={buttonStyles({ variant: "primary", size: "sm" })}
        >
          <Smartphone aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Open Telegram App</span>
        </a>
        <a
          href={webUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonStyles({ variant: "outline", size: "sm" })}
        >
          <Send aria-hidden="true" className="h-3.5 w-3.5 text-[#4F46E5]" />
          <span>Open @{botUsername}</span>
          <ExternalLink aria-hidden="true" className="h-3 w-3" />
        </a>
      </div>

      <div
        className={`rounded-lg border border-indigo-200/80 bg-white px-3 py-2 text-[11px] text-[#475569] ${
          compact ? "" : "sm:px-3.5"
        }`}
      >
        <p className="leading-relaxed">
          If <code className="font-semibold text-[#0F172A]">t.me</code> is
          blocked on your Wi-Fi / ISP, search{" "}
          <strong className="text-[#0F172A]">@{botUsername}</strong> in
          Telegram and send this command:
        </p>
        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
          <code className="max-w-full truncate rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-1 font-mono text-[11px] font-semibold text-[#0F172A]">
            {startCommand}
          </code>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleCopyCommand}
          >
            {copiedCommand ? (
              <Check aria-hidden="true" className="h-3.5 w-3.5 text-[#16A34A]" />
            ) : (
              <Copy aria-hidden="true" className="h-3.5 w-3.5" />
            )}
            <span>{copiedCommand ? "Copied" : "Copy command"}</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
