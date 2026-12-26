"use client";

import { useEffect, useState } from "react";
import { CheckIcon, LinkIcon } from "./icons";

export function CopyLink({ id, label }: { id: string; label: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    const url = `${location.origin}${location.pathname}#${id}`;
    history.replaceState(null, "", `#${id}`);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Clipboard blocked: the address bar now holds the link.
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Link copied" : `Copy link to “${label}”`}
      title="Copy link"
      className="grid size-7 shrink-0 translate-y-1 place-items-center rounded-sm text-base text-muted opacity-0 transition-opacity group-hover:opacity-100 hover:text-accent focus-visible:opacity-100 [@media(hover:none)]:opacity-60"
    >
      {copied ? <CheckIcon className="text-accent" /> : <LinkIcon />}
    </button>
  );
}
