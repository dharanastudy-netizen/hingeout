"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, Terminal } from "lucide-react";
import { useEffect, useState } from "react";
import {
  type AgentBrandId,
  AiAgentLogo,
} from "@/components/ai/AiAgentLogo";

interface TelemetryEvent {
  id: string;
  time: string;
  agent: AgentBrandId;
  action: string;
  outcome: string;
  tone: "emerald" | "blue" | "amber";
}

const TELEMETRY_EVENTS: TelemetryEvent[] = [
  {
    id: "ev-dotmail",
    time: "07:30 ET",
    agent: "ChatGPT Dots",
    action: "Triaged 14 forwarded threads via @dotmail.com",
    outcome: "Drafted 3 replies privately · 0 auto-sent",
    tone: "emerald",
  },
  {
    id: "ev-wallet",
    time: "09:15 ET",
    agent: "ChatGPT Wallet",
    action: "Checkout paused: $34.20 exceeds $25.00 USD cap",
    outcome: "Waiting for your explicit approval",
    tone: "amber",
  },
  {
    id: "ev-instinct",
    time: "12:04 PT",
    agent: "Instinct AI",
    action: "Split SF dinner receipt ($148.40 including 20% tip)",
    outcome: "4 Venmo requests prepared on iMessage",
    tone: "blue",
  },
  {
    id: "ev-duet",
    time: "18:00 CT",
    agent: "Claude Duet",
    action: "Scanned overnight GitHub PRs and Sentry P0 errors",
    outcome: "Saved morning brief · Redacted .env secrets",
    tone: "emerald",
  },
];

const TONE_DOT: Record<TelemetryEvent["tone"], string> = {
  emerald: "bg-emerald-400",
  blue: "bg-blue-400",
  amber: "bg-amber-400",
};

const TONE_PILL: Record<TelemetryEvent["tone"], string> = {
  emerald: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
  blue: "border-blue-400/40 bg-blue-500/15 text-blue-200",
  amber: "border-amber-400/40 bg-amber-500/15 text-amber-200",
};

export function AiAgentLiveTerminal() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TELEMETRY_EVENTS.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = TELEMETRY_EVENTS[activeIndex];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-white shadow-[0_1px_3px_rgba(15,23,42,0.12)]">
      {/* Terminal Window Top Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
            <Terminal aria-hidden="true" className="h-3.5 w-3.5 text-blue-400" />
            <span>Live agent guardrails</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setPaused((prev) => !prev)}
          aria-label={
            paused ? "Resume live preview" : "Pause live preview"
          }
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-100 transition-colors hover:bg-slate-800"
        >
          {paused ? (
            <>
              <Play aria-hidden="true" className="h-3 w-3" />
              <span>Resume</span>
            </>
          ) : (
            <>
              <Pause aria-hidden="true" className="h-3 w-3" />
              <span>Live</span>
            </>
          )}
        </button>
      </div>

      {/* Interactive Rows */}
      <div className="grid gap-3 p-4 sm:grid-cols-12 sm:items-center sm:p-5">
        <div className="space-y-1.5 sm:col-span-5">
          {TELEMETRY_EVENTS.map((ev, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                  isActive
                    ? "bg-slate-800 font-semibold text-white ring-1 ring-slate-600"
                    : "text-slate-300 hover:bg-slate-900 hover:text-white"
                }`}
              >
                <span className="inline-flex items-center gap-2 truncate">
                  <AiAgentLogo agent={ev.agent} size="sm" animated={false} />
                  <span className="truncate">{ev.agent}</span>
                </span>
                <span className="shrink-0 font-mono text-[11px] text-slate-300">
                  {ev.time}
                </span>
              </button>
            );
          })}
        </div>

        <div className="min-h-[128px] rounded-xl border border-slate-800 bg-slate-900 p-4 sm:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="space-y-2.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-medium text-slate-200">
                  <AiAgentLogo
                    agent={current.agent}
                    size="sm"
                    animated={false}
                  />
                  <span>
                    {current.time} · {current.agent}
                  </span>
                </span>
                <span
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium ${TONE_PILL[current.tone]}`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${TONE_DOT[current.tone]}`}
                  />
                  <span>Rule active</span>
                </span>
              </div>

              <p className="text-sm font-medium leading-relaxed text-white">
                {current.action}
              </p>
              <p className="text-sm font-medium text-emerald-300">
                ✓ {current.outcome}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
