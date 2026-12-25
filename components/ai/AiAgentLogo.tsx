"use client";

import { motion } from "framer-motion";

export type AgentBrandId =
  | "Instinct AI"
  | "ChatGPT Dots"
  | "ChatGPT Wallet"
  | "Claude Duet"
  | "Meta Muse";

interface AiAgentLogoProps {
  agent: AgentBrandId;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AiAgentLogoProps["size"]>, string> = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-7 w-7",
};

/**
 * Crisp inline vector brand marks for US personal AI agents.
 */
export function AiAgentLogo({
  agent,
  size = "sm",
  animated = true,
  className = "",
}: AiAgentLogoProps) {
  const dimClass = `${SIZE_CLASSES[size]} ${className}`.trim();

  if (agent === "Instinct AI") {
    // Organic brushstroke circle & spark mark inspired by Instinct's quiet minimal identity
    return (
      <motion.span
        whileHover={animated ? { scale: 1.08, rotate: -4 } : undefined}
        transition={{ type: "spring", stiffness: 360, damping: 20 }}
        className={`relative inline-flex shrink-0 items-center justify-center ${dimClass}`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <path
            d="M12 3.25C7.17 3.25 3.25 7.17 3.25 12c0 4.83 3.92 8.75 8.75 8.75 4.42 0 8.07-3.27 8.66-7.53"
            stroke="#0F172A"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M8.75 13.75c1.15-2.65 3.1-4.95 5.85-6.25"
            stroke="#2563EB"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="17.5" cy="6.75" r="2" fill="#10B981" />
        </svg>
      </motion.span>
    );
  }

  if (agent === "ChatGPT Dots" || agent === "ChatGPT Wallet") {
    return (
      <motion.span
        whileHover={animated ? { rotate: 45, scale: 1.06 } : undefined}
        transition={{ type: "spring", stiffness: 320, damping: 18 }}
        className={`inline-flex shrink-0 items-center justify-center ${dimClass}`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <circle cx="12" cy="5.5" r="2.1" fill="#0F172A" />
          <circle cx="17.6" cy="8.75" r="2.1" fill="#2563EB" />
          <circle cx="17.6" cy="15.25" r="2.1" fill="#0F172A" />
          <circle cx="12" cy="18.5" r="2.1" fill="#2563EB" />
          <circle cx="6.4" cy="15.25" r="2.1" fill="#0F172A" />
          <circle cx="6.4" cy="8.75" r="2.1" fill="#2563EB" />
          <circle cx="12" cy="12" r="2.2" fill="#0F172A" />
        </svg>
      </motion.span>
    );
  }

  if (agent === "Claude Duet") {
    return (
      <motion.span
        whileHover={animated ? { rotate: 30, scale: 1.08 } : undefined}
        transition={{ type: "spring", stiffness: 320, damping: 18 }}
        className={`inline-flex shrink-0 items-center justify-center ${dimClass}`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-full w-full"
        >
          <path
            d="M12 2.5v19M2.5 12h19M5.28 5.28l13.44 13.44M18.72 5.28L5.28 18.72"
            stroke="#D97706"
            strokeWidth="2.15"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="#FFFFFF" stroke="#D97706" strokeWidth="1.6" />
        </svg>
      </motion.span>
    );
  }

  // Meta Muse
  return (
    <motion.span
      whileHover={animated ? { scale: 1.08 } : undefined}
      transition={{ type: "spring", stiffness: 360, damping: 20 }}
      className={`inline-flex shrink-0 items-center justify-center ${dimClass}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-full w-full"
      >
        <path
          d="M7.5 16.5c-2.6 0-4.25-1.95-4.25-4.5S4.9 7.5 7.5 7.5c2.2 0 3.7 1.85 4.5 4.5.8 2.65 2.3 4.5 4.5 4.5 2.6 0 4.25-1.95 4.25-4.5s-1.65-4.5-4.25-4.5c-2.2 0-3.7 1.85-4.5 4.5-.8 2.65-2.3 4.5-4.5 4.5Z"
          stroke="#2563EB"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </motion.span>
  );
}
