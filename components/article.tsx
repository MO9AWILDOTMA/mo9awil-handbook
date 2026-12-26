import Link from "next/link";
import { getDoc, getNeighbours, type Doc } from "@/lib/content";
import { site } from "@/lib/site";
import { ChevronIcon } from "./icons";
import { Mdx } from "./mdx";
import { InlineTableOfContents, TableOfContents } from "./toc";

function Breadcrumbs({ doc }: { doc: Doc }) {
  return (
    <nav aria-label="Breadcrumb" data-chrome>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted">
        <li><Link href="/" className="transition-colors hover:text-ink">Handbook</Link></li>
        <li aria-hidden="true"><ChevronIcon className="text-xs" /></li>
        <li><Link href={`/#${doc.section.id}`} className="transition-colors hover:text-ink">{doc.section.title}</Link></li>
        <li aria-hidden="true"><ChevronIcon className="text-xs" /></li>
        <li aria-current="page" className="text-ink">{doc.navTitle}</li>
      </ol>
    </nav>
  );
}

function Related({ doc }: { doc: Doc }) {
  const pages = doc.related.map((id) => {
    const page = getDoc(id);
    if (!page) throw new Error(`${doc.id}: related page "${id}" does not exist`);
    return page;
  });
  if (!pages.length) return null;
  return (
    <section aria-labelledby="related" className="mt-14">
      <h2 id="related" className="text-sm font-semibold text-ink">Related</h2>
      <ul className="mt-2 divide-y divide-line border-y border-line">
        {pages.map((page) => (
          <li key={page.id}>
            <Link href={page.href} className="group block py-3">
              <span className="font-medium text-ink transition-colors group-hover:text-accent">{page.title}</span>
              <span className="mt-0.5 block text-sm text-muted">{page.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PreviousNext({ doc }: { doc: Doc }) {
  const { previous, next } = getNeighbours(doc.id);
  return (
    <nav aria-label="Previous and next page" className="mt-12 grid gap-3 sm:grid-cols-2" data-chrome>
      {previous ? (
        <Link href={previous.href} rel="prev" className="group rounded-md border border-line px-4 py-3.5 transition-colors hover:border-accent">
          <span className="block text-sm text-muted">Previous</span>
          <span className="mt-0.5 block font-medium text-ink group-hover:text-accent">{previous.title}</span>
        </Link>
      ) : <span className="hidden sm:block" />}
      {next && (
        <Link href={next.href} rel="next" className="group rounded-md border border-line px-4 py-3.5 transition-colors hover:border-accent sm:text-right">
          <span className="block text-sm text-muted">Next</span>
          <span className="mt-0.5 block font-medium text-ink group-hover:text-accent">{next.title}</span>
        </Link>
      )}
    </nav>
  );
}

export function Article({ doc }: { doc: Doc }) {
  const showContents = doc.headings.length > 2;
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Handbook", item: site.url },
      { "@type": "ListItem", position: 2, name: doc.section.title, item: `${site.url}/#${doc.section.id}` },
      { "@type": "ListItem", position: 3, name: doc.title, item: `${site.url}${doc.href}` },
    ],
  };
  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,42rem)_13rem] xl:justify-between xl:gap-12">
      <article className="page-enter min-w-0 max-w-[42rem]" key={doc.id}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }} />
        <Breadcrumbs doc={doc} />
        <h1 className="mt-6 text-[2rem] leading-[1.15] font-semibold tracking-[-0.028em] text-balance text-ink sm:text-[2.5rem]">
          {doc.title}
        </h1>
        <p className="mt-3.5 text-lg leading-relaxed text-pretty text-muted">{doc.description}</p>
        {showContents && <InlineTableOfContents headings={doc.headings} />}
        <div className="prose mt-9"><Mdx source={doc.body} /></div>
        <Related doc={doc} />
        <p className="mt-10 text-sm" data-chrome>
          <a
            href={`${site.repository}/edit/main/content/${doc.id}.mdx`}
            rel="noopener noreferrer"
            className="font-medium text-accent underline decoration-1 underline-offset-4 transition-colors hover:text-accent-strong"
          >
            Suggest a change to this page
          </a>
        </p>
        <PreviousNext doc={doc} />
      </article>
      {showContents && (
        <aside className="hidden xl:block" data-chrome>
          <div className="sticky top-28 max-h-[calc(100dvh-9rem)] overflow-y-auto">
            <TableOfContents key={doc.id} headings={doc.headings} />
          </div>
        </aside>
      )}
    </div>
  );
}
