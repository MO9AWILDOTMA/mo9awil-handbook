/**
 * Checks the handbook content before it is built:
 * every page is in the navigation, every internal link and anchor resolves,
 * and nothing that should stay private has slipped in.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import { toString } from "mdast-util-to-string";
import remarkGfm from "remark-gfm";
import remarkMdx from "remark-mdx";
import remarkParse from "remark-parse";
import { unified } from "unified";

const root = path.join(import.meta.dirname, "../content");
const navigation = JSON.parse(fs.readFileSync(path.join(root, "navigation.json"), "utf8"));
const parser = unified().use(remarkParse).use(remarkGfm).use(remarkMdx);
const problems = [];

const ALLOWED_EMAILS = ["contact@mo9awil.com"];
const ALLOWED_HOSTS = ["mo9awil.ma", "mouhassib.ma", "github.com"];
const PRIVATE_PATTERNS = [
  [/\b(gh[pousr]_|github_pat_|sk-|xox[abp]-|AKIA)[A-Za-z0-9_-]{8,}/, "looks like a credential"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "contains a private key"],
  [/\b(localhost|127\.0\.0\.1|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+)\b/, "contains an internal address"],
  [/\+?212[\s-]?\d[\d\s-]{7,}/, "contains a phone number"],
  [/atlassian\.net/, "links to a private workspace"],
];

const ids = navigation.flatMap((s) => s.pages.map((p) => `${s.id}/${p}`));
const files = fs
  .readdirSync(root, { recursive: true })
  .filter((f) => f.endsWith(".mdx"))
  .map((f) => f.replaceAll(path.sep, "/").replace(/\.mdx$/, ""));

for (const id of files) if (!ids.includes(id)) problems.push(`${id}: not in navigation.json`);
for (const id of ids) if (!files.includes(id)) problems.push(`${id}: listed in navigation.json, but the file is missing`);

const walk = (node, visit) => {
  visit(node);
  node.children?.forEach((child) => walk(child, visit));
};

const pages = new Map();
for (const id of files) {
  const raw = fs.readFileSync(path.join(root, `${id}.mdx`), "utf8");
  const { data, content } = matter(raw);
  const slugger = new GithubSlugger();
  const anchors = new Set();
  const links = [];
  walk(parser.parse(content), (node) => {
    if (node.type === "heading") anchors.add(slugger.slug(toString(node)));
    if (node.type === "link") links.push(node.url);
  });
  pages.set(id === "introduction/welcome" ? "/" : `/${id}`, { id, data, anchors, links, raw });
}

let linkCount = 0;
for (const { id, data, links, raw } of pages.values()) {
  if (!data.title || !data.description) problems.push(`${id}: title and description are required`);
  if (data.description?.length > 170) problems.push(`${id}: description is too long for search results`);
  for (const related of data.related ?? []) if (!ids.includes(related)) problems.push(`${id}: unknown related page ${related}`);

  for (const url of links) {
    linkCount++;
    if (url.startsWith("/") || url.startsWith("#")) {
      const [target, anchor] = url.split("#");
      const page = target ? pages.get(target) : pages.get(`/${id}`);
      if (!page) problems.push(`${id}: broken link ${url}`);
      else if (anchor && !page.anchors.has(anchor)) problems.push(`${id}: no such heading ${url}`);
    } else if (url.startsWith("mailto:")) {
      if (!ALLOWED_EMAILS.includes(url.slice(7))) problems.push(`${id}: unexpected address ${url}`);
    } else if (!ALLOWED_HOSTS.includes(new URL(url).hostname)) {
      problems.push(`${id}: external host is not on the allowed list: ${url}`);
    }
  }
  for (const [pattern, message] of PRIVATE_PATTERNS) if (pattern.test(raw)) problems.push(`${id}: ${message}`);
  for (const email of raw.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? []) {
    if (!ALLOWED_EMAILS.includes(email.replace(/\.$/, ""))) problems.push(`${id}: unexpected address ${email}`);
  }
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${pages.size} pages and ${linkCount} links checked, no problems found.`);
