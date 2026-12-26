import type { Metadata } from "next";
import Link from "next/link";
import { SearchButton } from "@/components/search";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="max-w-[42rem] py-8 sm:py-16">
      <p className="text-sm font-medium text-muted">Error 404</p>
      <h1 className="mt-3 text-[2rem] leading-[1.15] font-semibold tracking-[-0.028em] text-balance sm:text-[2.5rem]">
        This page is not in the handbook
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        The address may be mistyped, or the page may have moved. Search for the topic, or go back to the full index.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <SearchButton variant="action" />
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-md border border-line-strong px-4 text-sm font-semibold transition-colors hover:bg-sunken"
        >
          Open the index
        </Link>
      </div>
    </div>
  );
}
