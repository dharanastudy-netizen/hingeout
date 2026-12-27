"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdBannerProps {
  adSlot: string;
  adFormat?: "auto" | "horizontal";
  className?: string;
}

type AdSlotStatus = "pending" | "filled" | "unfilled";

export function AdBanner({
  adSlot,
  adFormat = "auto",
  className = "",
}: AdBannerProps) {
  const pathname = usePathname();
  const isProd = process.env.NODE_ENV === "production";
  const insRef = useRef<HTMLModElement>(null);
  const [statusState, setStatusState] = useState<{
    key: string;
    status: AdSlotStatus;
  }>(() => ({
    key: `${adSlot}-${pathname}`,
    status: "pending",
  }));

  const currentKey = `${adSlot}-${pathname}`;
  const status: AdSlotStatus =
    statusState.key === currentKey ? statusState.status : "pending";

  useEffect(() => {
    if (!isProd) {
      return;
    }

    const insEl = insRef.current;
    if (!insEl) {
      return;
    }

    const updateFromDom = () => {
      const attr = insEl.getAttribute("data-ad-status");
      if (attr === "filled") {
        setStatusState({ key: currentKey, status: "filled" });
        return true;
      }
      if (attr === "unfilled") {
        setStatusState({ key: currentKey, status: "unfilled" });
        return true;
      }
      const iframe = insEl.querySelector("iframe");
      if (iframe && iframe.getBoundingClientRect().height > 10) {
        setStatusState({ key: currentKey, status: "filled" });
        return true;
      }
      return false;
    };

    const observer = new MutationObserver(() => {
      updateFromDom();
    });
    observer.observe(insEl, {
      attributes: true,
      attributeFilter: ["data-ad-status", "style"],
      childList: true,
      subtree: true,
    });

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense initialization errors (e.g. ad blockers or duplicate mount)
    }

    // Collapse empty space if AdSense is blocked, pending approval, or unfilled.
    const fallbackTimer = window.setTimeout(() => {
      if (!updateFromDom()) {
        setStatusState({ key: currentKey, status: "unfilled" });
      }
    }, 2500);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [isProd, currentKey]);

  if (!isProd || status === "unfilled") {
    return null;
  }

  const containerClass =
    status === "filled"
      ? `my-4 min-h-[90px] w-full overflow-hidden ${className}`.trim()
      : `h-px w-full overflow-hidden opacity-0 pointer-events-none ${className}`.trim();

  return (
    <div aria-label="Advertisement" className={containerClass}>
      <ins
        ref={insRef}
        key={currentKey}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-2347911877028929"
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive="true"
      />
    </div>
  );
}
