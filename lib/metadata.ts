import type { Metadata } from "next";
import type { Doc } from "./content";
import { site } from "./site";

export const ogName = (doc: Doc) => `${doc.id.replace("/", ".")}.png`;

export function metadataFor(doc: Doc): Metadata {
  const isHome = doc.href === "/";
  const title = isHome ? site.name : doc.title;
  const image = { url: `/og/${ogName(doc)}`, width: 1200, height: 630, alt: `${doc.title}, ${site.name}` };
  return {
    title: isHome ? { absolute: site.name } : `${doc.title} (${doc.section.title})`,
    description: doc.description,
    alternates: { canonical: doc.href },
    openGraph: {
      type: "article",
      siteName: site.name,
      title,
      description: doc.description,
      url: doc.href,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description: doc.description, images: [image.url] },
  };
}
