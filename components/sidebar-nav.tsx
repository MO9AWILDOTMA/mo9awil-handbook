"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { NavSection } from "@/lib/content";
import { ChevronIcon } from "./icons";

export function SidebarNav({
  sections,
  idPrefix,
  onNavigate,
}: {
  sections: NavSection[];
  idPrefix: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const active = sections.find((s) => s.pages.some((p) => p.href === pathname))?.id ?? sections[0]?.id;
  // The section being read is open unless the reader closed it; the others follow the reader's clicks.
  const [choices, setChoices] = useState<Record<string, boolean>>({});

  return (
    <nav aria-label="Handbook">
      <ul className="space-y-0.5">
        {sections.map((section) => {
          const open = choices[section.id] ?? section.id === active;
          const listId = `${idPrefix}-${section.id}`;
          return (
            <li key={section.id}>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={listId}
                onClick={() => setChoices((c) => ({ ...c, [section.id]: !open }))}
                className="flex min-h-9 w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-left text-sm font-semibold text-ink transition-colors hover:bg-sunken"
              >
                {section.title}
                <ChevronIcon className={`shrink-0 text-muted transition-transform duration-150 ${open ? "rotate-90" : ""}`} />
              </button>
              <ul id={listId} hidden={!open} className="mt-0.5 mb-3 ml-2.5 border-l border-line">
                {section.pages.map((page) => {
                  const current = page.href === pathname;
                  return (
                    <li key={page.href}>
                      <Link
                        href={page.href}
                        onClick={onNavigate}
                        aria-current={current ? "page" : undefined}
                        className={`-ml-px block border-l py-1.5 pr-2 pl-3.5 text-sm leading-snug transition-colors ${
                          current
                            ? "border-accent font-medium text-accent"
                            : "border-transparent text-muted hover:border-line-strong hover:text-ink"
                        }`}
                      >
                        {page.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
