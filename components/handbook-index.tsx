import Link from "next/link";
import { getNavigation } from "@/lib/content";

export function HandbookIndex() {
  return (
    <div className="border-b border-line">
      {getNavigation().map((section) => (
        <section
          key={section.id}
          aria-labelledby={section.id}
          className="grid gap-x-10 gap-y-4 border-t border-line py-8 md:grid-cols-[15rem_1fr]"
        >
          <div>
            <h3 id={section.id} className="text-lg font-semibold tracking-[-0.012em] text-ink">{section.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{section.summary}</p>
          </div>
          <ul className="grid content-start gap-x-8 sm:grid-cols-2">
            {section.pages.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className="block py-1.5 text-[0.9375rem] text-ink-soft underline decoration-transparent underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                >
                  {page.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
