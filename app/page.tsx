import type { Metadata } from "next";
import { HandbookIndex } from "@/components/handbook-index";
import { Mdx } from "@/components/mdx";
import { NamePlate } from "@/components/name-plate";
import { getDoc } from "@/lib/content";
import { metadataFor } from "@/lib/metadata";
import { site } from "@/lib/site";

const welcome = getDoc("introduction/welcome")!;

export const metadata: Metadata = metadataFor(welcome);

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: site.url,
    description: site.description,
    publisher: { "@type": "Organization", name: site.organization, url: "https://mo9awil.ma" },
  };
  return (
    <div className="page-enter max-w-[60rem]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="max-w-[17ch] text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.038em] text-balance text-ink sm:text-[3.75rem]">
        {welcome.title}
      </h1>
      <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-pretty text-muted sm:text-xl sm:leading-relaxed">
        {welcome.description}
      </p>
      <div className="mt-10"><NamePlate /></div>
      <div className="prose mt-12 max-w-[42rem]"><Mdx source={welcome.body} /></div>
      <h2 className="mt-16 mb-5 text-2xl font-semibold tracking-[-0.02em] text-ink">Everything in the handbook</h2>
      <HandbookIndex />
    </div>
  );
}
