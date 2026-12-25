"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

interface AdBannerProps {
  adSlot: string;
  className?: string;
}

export function AdBanner({ adSlot, className = "" }: AdBannerProps) {
  const pathname = usePathname();

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      return;
    }

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense initialization errors (e.g. ad blockers or duplicate mount)
    }
  }, [pathname, adSlot]);

  if (process.env.NODE_ENV !== "production") {
    return null;
  }

  return (
    <div
      aria-label="Advertisement"
      className={`my-6 min-h-[100px] w-full overflow-hidden ${className}`.trim()}
    >
      <ins
        key={`${adSlot}-${pathname}`}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-2347911877028929"
        data-ad-slot={adSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
