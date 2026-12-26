"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/content";
import { ChevronIcon } from "./icons";

function Links({ headings, active }: { headings: Heading[]; active?: string }) {
  return (
    <ul className="space-y-0.5">
      {headings.map(({ id, text, depth }) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
            className={`block py-1 text-sm leading-snug transition-colors ${depth === 3 ? "pl-3.5" : ""} ${
              active === id ? "font-medium text-accent" : "text-muted hover:text-ink"
            }`}
          >
            {text}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function TableOfContents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState(headings[0]?.id);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = headings.filter(({ id }) => {
        const el = document.getElementById(id);
        return el && el.getBoundingClientRect().top < 130;
      });
      const scrolls = document.documentElement.scrollHeight > window.innerHeight + 2;
      setActive((atEnd && scrolls ? headings.at(-1) : (passed.at(-1) ?? headings[0]))?.id);
    };
    const schedule = () => { frame ||= requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [headings]);

  return (
    <nav aria-labelledby="toc-title">
      <p id="toc-title" className="mb-2 text-sm font-semibold text-ink">On this page</p>
      <Links headings={headings} active={active} />
    </nav>
  );
}

export function InlineTableOfContents({ headings }: { headings: Heading[] }) {
  return (
    <details className="group mt-8 border-y border-line xl:hidden" data-chrome>
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
        On this page
        <ChevronIcon className="text-muted transition-transform group-open:rotate-90" />
      </summary>
      <div className="pb-3"><Links headings={headings} /></div>
    </details>
  );
}
