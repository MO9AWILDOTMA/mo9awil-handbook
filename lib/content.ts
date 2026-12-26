import "server-only";
import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import type { Root, RootContent } from "mdast";
import { toString } from "mdast-util-to-string";
import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import { unified } from "unified";
import navigation from "@/content/navigation.json";

export type Heading = { id: string; text: string; depth: 2 | 3 };

export type Doc = {
  id: string;
  href: string;
  title: string;
  /** Short label for the sidebar when the title is long. */
  navTitle: string;
  description: string;
  section: { id: string; title: string };
  related: string[];
  body: string;
  headings: Heading[];
  passages: Passage[];
};

export type Passage = { heading: string; anchor: string; text: string };

export type NavSection = {
  id: string;
  title: string;
  summary: string;
  pages: { href: string; title: string; description: string }[];
};

const HOME = "introduction/welcome";

export const hrefFor = (id: string) => (id === HOME ? "/" : `/${id}`);

const parser = unified().use(remarkParse).use(remarkGfm).use(remarkMdx);

/** Splits a document into headed passages, for the table of contents and search. */
function outline(body: string): { headings: Heading[]; passages: Passage[] } {
  const slugger = new GithubSlugger();
  const headings: Heading[] = [];
  const passages: Passage[] = [{ heading: "", anchor: "", text: "" }];

  for (const node of (parser.parse(body) as Root).children) {
    if (node.type === "heading") {
      const text = toString(node);
      const id = slugger.slug(text);
      if (node.depth === 2 || node.depth === 3) headings.push({ id, text, depth: node.depth });
      passages.push({ heading: text, anchor: id, text: "" });
    } else {
      const current = passages[passages.length - 1]!;
      current.text = `${current.text} ${plainText(node)}`.trim();
    }
  }
  return { headings, passages: passages.filter((p) => p.heading || p.text) };
}

/** toString() joins cells and list items without a space, so block children are joined here. */
function plainText(node: RootContent): string {
  const blocks = ["list", "listItem", "table", "tableRow", "blockquote", "mdxJsxFlowElement"];
  if (blocks.includes(node.type) && "children" in node) {
    return node.children.map((child) => plainText(child as RootContent)).join(" ");
  }
  return toString(node).replace(/\s+/g, " ").trim();
}

export const getDocs = cache((): Doc[] =>
  navigation.flatMap((section) =>
    section.pages.map((page) => {
      const id = `${section.id}/${page}`;
      const file = path.join(process.cwd(), "content", section.id, `${page}.mdx`);
      const { data, content } = matter(fs.readFileSync(file, "utf8"));
      if (!data.title || !data.description) throw new Error(`${id}: title and description are required`);
      return {
        id,
        href: hrefFor(id),
        title: data.title as string,
        navTitle: (data.navTitle ?? data.title) as string,
        description: data.description as string,
        section: { id: section.id, title: section.title },
        related: (data.related ?? []) as string[],
        body: content,
        ...outline(content),
      };
    }),
  ),
);

export function getDoc(id: string): Doc | undefined {
  return getDocs().find((doc) => doc.id === id);
}

export function getNeighbours(id: string) {
  const docs = getDocs();
  const index = docs.findIndex((doc) => doc.id === id);
  return { previous: docs[index - 1], next: docs[index + 1] };
}

export function getNavigation(): NavSection[] {
  const docs = getDocs();
  return navigation.map(({ id, title, summary }) => ({
    id,
    title,
    summary,
    pages: docs
      .filter((doc) => doc.section.id === id)
      .map(({ href, navTitle, description }) => ({ href, title: navTitle, description })),
  }));
}
