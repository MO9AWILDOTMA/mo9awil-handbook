"use client";

import MiniSearch, { type SearchResult } from "minisearch";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SearchIcon } from "./icons";

type Entry = { id: number; page: string; section: string; heading: string; text: string; href: string };
type Hit = SearchResult & Omit<Entry, "id">;

const OPEN_EVENT = "handbook:search";
const FIELDS = ["page", "heading", "text", "section"];

const STARTING_POINTS = [
  { href: "/workflow/jira", page: "Jira is required", section: "Development workflow" },
  { href: "/workflow/definition-of-done", page: "Definition of Done", section: "Development workflow" },
  { href: "/ai/responsible-use", page: "Responsible use of AI", section: "AI-assisted development" },
  { href: "/contributing/getting-started", page: "Getting started", section: "Contributing" },
];

let indexPromise: Promise<MiniSearch<Entry>> | undefined;

function loadIndex() {
  indexPromise ??= fetch("/search-index.json")
    .then((response) => {
      if (!response.ok) throw new Error(`Search index: ${response.status}`);
      return response.json() as Promise<Entry[]>;
    })
    .then((entries) => {
      const index = new MiniSearch<Entry>({
        fields: FIELDS,
        storeFields: [...FIELDS, "href"],
        searchOptions: { boost: { page: 4, heading: 3 }, prefix: true, fuzzy: (term) => (term.length > 4 ? 0.2 : false), combineWith: "AND" },
      });
      index.addAll(entries);
      return index;
    })
    .catch((error) => {
      indexPromise = undefined; // Let the next attempt retry.
      throw error;
    });
  return indexPromise;
}

const noSubscription = () => () => {};
const isApple = () => /Mac|iPhone|iPad/.test(navigator.userAgent);

export function SearchButton({ variant = "bar" }: { variant?: "bar" | "icon" | "action" }) {
  const apple = useSyncExternalStore(noSubscription, isApple, () => false);
  const open = () => window.dispatchEvent(new Event(OPEN_EVENT));

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={open}
        aria-label="Search the handbook"
        className="grid size-10 place-items-center rounded-md text-xl text-ink transition-colors hover:bg-sunken active:bg-line md:hidden"
      >
        <SearchIcon />
      </button>
    );
  }
  if (variant === "action") {
    return (
      <button
        type="button"
        onClick={open}
        className="inline-flex min-h-11 items-center gap-2 rounded-md bg-accent px-4 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-strong"
      >
        <SearchIcon className="text-base" />
        Search the handbook
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={open}
      aria-keyshortcuts="Control+K Meta+K"
      className="hidden h-10 w-64 items-center gap-2.5 rounded-md border border-line bg-surface px-3 text-sm text-muted transition-colors hover:border-line-strong hover:text-ink md:flex"
    >
      <SearchIcon className="text-base" />
      <span className="flex-1 text-left">Search</span>
      <kbd className="font-sans text-xs text-muted">{apple ? "⌘ K" : "Ctrl K"}</kbd>
    </button>
  );
}

/** Marks the matched words inside a short excerpt around the first match. */
function Excerpt({ text, terms }: { text: string; terms: string[] }) {
  if (!text) return null;
  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).filter(Boolean);
  const pattern = escaped.length ? new RegExp(`(${escaped.join("|")})`, "ig") : null;
  const first = pattern ? Math.max(text.search(pattern), 0) : 0;
  let start = Math.max(first - 40, 0);
  if (start > 0) start = text.indexOf(" ", start) + 1;
  const excerpt = `${start > 0 ? "… " : ""}${text.slice(start, start + 130)}${text.length > start + 130 ? " …" : ""}`;
  const parts = pattern ? excerpt.split(pattern) : [excerpt];
  return (
    <span className="mt-0.5 block truncate text-sm text-muted">
      {parts.map((part, i) =>
        i % 2 ? <mark key={i} className="bg-transparent font-semibold text-ink">{part}</mark> : part,
      )}
    </span>
  );
}

export function SearchDialog() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [index, setIndex] = useState<MiniSearch<Entry> | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const open = () => {
      if (!dialog.current || dialog.current.open) return;
      // Only one modal at a time: the mobile menu gives way to search.
      document.querySelectorAll<HTMLDialogElement>("dialog[open]").forEach((d) => d.close());
      dialog.current.showModal();
      input.current?.select();
      setFailed(false);
      loadIndex().then(setIndex, () => setFailed(true));
    };
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    };
    window.addEventListener(OPEN_EVENT, open);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(OPEN_EVENT, open);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const trimmed = query.trim();
  const hits = trimmed && index ? (index.search(trimmed).slice(0, 12) as Hit[]) : [];
  const options = trimmed
    ? hits.map((hit) => ({ ...hit, terms: hit.terms }))
    : STARTING_POINTS.map((p) => ({ ...p, heading: "", text: "", terms: [] as string[] }));
  const current = Math.min(selected, Math.max(options.length - 1, 0));

  const go = (href: string) => {
    dialog.current?.close();
    setQuery("");
    setSelected(0);
    router.push(href);
  };

  const move = (to: number) => {
    if (!options.length) return;
    const next = (to + options.length) % options.length;
    setSelected(next);
    document.getElementById(`search-option-${next}`)?.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown") { event.preventDefault(); move(current + 1); }
    else if (event.key === "ArrowUp") { event.preventDefault(); move(current - 1); }
    else if (event.key === "Enter") {
      const option = options[current];
      if (option) { event.preventDefault(); go(option.href); }
    }
  };

  const status = failed
    ? "Search could not load."
    : trimmed && !index
      ? "Loading search."
      : trimmed
        ? `${hits.length} ${hits.length === 1 ? "result" : "results"}`
        : "";

  return (
    <dialog
      ref={dialog}
      aria-label="Search the handbook"
      onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
      className="mx-auto mt-[min(12vh,7rem)] mb-0 w-[min(38rem,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-md border border-line bg-surface p-0 text-ink shadow-pop"
    >
      <div className="flex items-center gap-3 border-b border-line px-4">
        <SearchIcon className="shrink-0 text-lg text-muted" />
        <input
          ref={input}
          type="text"
          role="combobox"
          aria-expanded={options.length > 0}
          aria-controls="search-options"
          aria-activedescendant={options.length ? `search-option-${current}` : undefined}
          aria-autocomplete="list"
          aria-label="Search the handbook"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="go"
          placeholder="Search the handbook"
          value={query}
          onChange={(event) => { setQuery(event.target.value); setSelected(0); }}
          onKeyDown={onKeyDown}
          className="h-14 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
        />
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="rounded-sm px-2 py-1.5 text-sm text-muted transition-colors hover:bg-sunken hover:text-ink"
        >
          Close
        </button>
      </div>

      <p role="status" className="sr-only">{status}</p>

      <div className="max-h-[min(60vh,27rem)] overflow-y-auto overscroll-contain p-2">
        {failed && trimmed ? (
          <div className="px-3 py-8 text-center">
            <p className="font-medium">Search could not load</p>
            <p className="mt-1 text-sm text-muted">Check your connection, then try again.</p>
            <button
              type="button"
              onClick={() => { setFailed(false); loadIndex().then(setIndex, () => setFailed(true)); }}
              className="mt-4 rounded-md border border-line-strong px-3 py-2 text-sm font-medium transition-colors hover:bg-sunken"
            >
              Try again
            </button>
          </div>
        ) : trimmed && index && !hits.length ? (
          <div className="px-3 py-8 text-center">
            <p className="font-medium break-words">Nothing matches “{trimmed}”</p>
            <p className="mt-1 text-sm text-muted">
              Try one or two plain words, such as “review” or “release”.
            </p>
          </div>
        ) : (
          !trimmed && <p className="px-3 pt-2 pb-1.5 text-sm text-muted">Good places to start</p>
        )}
        <ul id="search-options" role="listbox" aria-label="Pages">
          {options.map((option, i) => (
            <li
              key={option.href}
              id={`search-option-${i}`}
              role="option"
              aria-selected={i === current}
              onMouseMove={() => i !== current && setSelected(i)}
              onClick={() => go(option.href)}
              className={`cursor-pointer rounded-sm px-3 py-2.5 ${i === current ? "bg-accent-soft" : ""}`}
            >
              <span className="flex items-baseline justify-between gap-4">
                <span className="min-w-0 truncate text-[0.9375rem] font-medium">
                  {option.page}
                  {option.heading && <span className="font-normal text-ink-soft">{` › ${option.heading}`}</span>}
                </span>
                <span className="hidden shrink-0 text-xs text-muted sm:block">{option.section}</span>
              </span>
              <Excerpt text={option.text} terms={option.terms} />
            </li>
          ))}
        </ul>
      </div>
    </dialog>
  );
}
