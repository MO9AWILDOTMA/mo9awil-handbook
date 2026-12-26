import { getDocs } from "@/lib/content";

export const dynamic = "force-static";

export function GET() {
  let id = 0;
  const entries = getDocs().flatMap((doc) =>
    doc.passages.map((passage, i) => ({
      id: id++,
      page: doc.href === "/" ? "Welcome" : doc.title,
      section: doc.section.title,
      heading: passage.heading,
      // The description is searchable through the page's opening passage.
      text: i === 0 ? `${doc.description} ${passage.text}`.trim() : passage.text,
      href: passage.anchor ? `${doc.href}#${passage.anchor}` : doc.href,
    })),
  );
  return Response.json(entries);
}
