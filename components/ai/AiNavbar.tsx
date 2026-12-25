"use client";

import { Asterisk, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const DESKTOP_NAV_ITEMS = [
  { href: "/ai/workflows", label: "Workflows", matchPrefix: "/ai/workflows" },
  { href: "/ai/chatgpt-dots-rules", label: "Dots Rules" },
  { href: "/ai/claude-duet", label: "Claude Duet" },
  { href: "/ai/meta-muse", label: "Meta Muse" },
  {
    href: "/ai/guides/dotmail-auto-reply-to-cc-safety-guide",
    label: "Guides",
    matchPrefix: "/ai/guides",
  },
  { href: "/ai/compare", label: "Compare" },
  { href: "/ai/feed", label: "Feed" },
] as const;

const MOBILE_NAV_ITEMS = [
  { href: "/ai", label: "Hub Overview" },
  { href: "/ai/workflows", label: "Workflows (15 Playbooks)", matchPrefix: "/ai/workflows" },
  { href: "/ai/instinct-invites", label: "Instinct Invite Pool" },
  { href: "/ai/chatgpt-dots-rules", label: "ChatGPT Dots Safety Rules" },
  { href: "/ai/claude-duet", label: "Claude Duet Hub" },
  { href: "/ai/meta-muse", label: "Meta Muse Hub" },
  {
    href: "/ai/guides/dotmail-auto-reply-to-cc-safety-guide",
    label: "Troubleshooting & Safety Guides",
    matchPrefix: "/ai/guides",
  },
  { href: "/ai/compare", label: "Compare Agents" },
  { href: "/ai/feed", label: "X Community Feed" },
] as const;

function isNavActive(
  pathname: string,
  item: { href: string; matchPrefix?: string },
): boolean {
  if (item.matchPrefix) {
    return pathname.startsWith(item.matchPrefix);
  }
  return pathname === item.href;
}

export function AiNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-5xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/ai"
          className="inline-flex shrink-0 items-center gap-2 transition-opacity hover:opacity-85"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-950 text-white">
            <Asterisk aria-hidden="true" className="h-4 w-4 stroke-[2.4]" />
          </span>
          <span className="text-base font-bold tracking-tight text-slate-950">
            HingeOut
          </span>
          <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">
            AI
          </span>
        </Link>

        <nav
          aria-label="AI Hub Navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {DESKTOP_NAV_ITEMS.map((item) => {
            const active = isNavActive(pathname, item);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-blue-50 font-semibold text-blue-700"
                    : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center lg:flex">
          <Link
            href="/ai/instinct-invites"
            className="whitespace-nowrap rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Instinct Invites
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 lg:hidden"
        >
          {mobileOpen ? (
            <X aria-hidden="true" className="h-4 w-4" />
          ) : (
            <Menu aria-hidden="true" className="h-4 w-4" />
          )}
        </button>
      </div>

      {mobileOpen ? (
        <nav
          aria-label="Mobile AI Hub Navigation"
          className="border-b border-slate-200 bg-white px-4 py-3 shadow-sm lg:hidden"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-1">
            {MOBILE_NAV_ITEMS.map((item) => {
              const active = isNavActive(pathname, item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2 text-sm font-medium ${
                    active
                      ? "bg-blue-50 font-semibold text-blue-700"
                      : "text-slate-800 hover:bg-slate-50 hover:text-slate-950"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <Link
              href="/ai/instinct-invites"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Get Instinct Invites
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
