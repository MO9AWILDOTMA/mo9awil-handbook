import { evaluate } from "@mdx-js/mdx";
import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { Children, isValidElement, type ComponentProps, type ReactNode } from "react";
import * as runtime from "react/jsx-runtime";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { CopyLink } from "./copy-link";

function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      return isValidElement<{ children?: ReactNode }>(child) ? textOf(child.props.children) : "";
    })
    .join("");
}

function heading(Tag: "h2" | "h3") {
  return function Heading({ id, children }: ComponentProps<"h2">) {
    return (
      <div className="heading group">
        <Tag id={id}>{children}</Tag>
        {id && <CopyLink id={id} label={textOf(children)} />}
      </div>
    );
  };
}

function Anchor({ href = "", children, ...props }: ComponentProps<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) return <Link href={href} {...props}>{children}</Link>;
  if (href.startsWith("mailto:")) return <a href={href} {...props}>{children}</a>;
  return <a href={href} rel="noopener noreferrer" {...props}>{children}</a>;
}

/** Wide tables scroll inside their own focusable region, named after the column headings. */
function Table({ children, ...props }: ComponentProps<"table">) {
  const [head] = Children.toArray(children);
  const columns = isValidElement<{ children?: ReactNode }>(head)
    ? Children.toArray(head.props.children).flatMap((row) =>
        isValidElement<{ children?: ReactNode }>(row) ? Children.toArray(row.props.children).map(textOf) : [],
      )
    : [];
  const label = `Table: ${columns.map((c) => c.trim()).filter(Boolean).join(", ")}`;
  return (
    <div className="table-scroll" role="region" aria-label={label} tabIndex={0}>
      <table {...props}>{children}</table>
    </div>
  );
}

const NOTE_LABELS = {
  required: "Required",
  note: "Note",
  open: "Not published here",
} as const;

/**
 * required: a rule with no exceptions. note: useful context.
 * open: a detail this public handbook deliberately does not state yet.
 */
function Note({ kind = "note", children }: { kind?: keyof typeof NOTE_LABELS; children: ReactNode }) {
  const tone = {
    required: "bg-brand text-on-brand [&_a]:!text-brand-accent [&_strong]:!text-on-brand",
    note: "bg-accent-soft text-ink",
    open: "border border-dashed border-line-strong text-ink-soft",
  }[kind];
  const label = { required: "text-brand-accent", note: "text-accent-strong", open: "text-ink" }[kind];
  return (
    <div role="note" className={`rounded-md px-5 py-4 text-base leading-relaxed ${tone}`}>
      <p className={`mb-1 text-sm font-semibold ${label}`}>{NOTE_LABELS[kind]}</p>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function Stages({ children }: { children: ReactNode }) {
  return <ol className="!list-none !pl-0 [&>li+li]:!mt-0">{children}</ol>;
}

function Stage({ name, children }: { name: string; children: ReactNode }) {
  return (
    <li className="group/stage relative grid gap-x-6 pb-6 pl-8 last:pb-0 sm:grid-cols-[8.5rem_1fr]">
      <span aria-hidden="true" className="absolute top-[1.1rem] bottom-[-0.6rem] left-[5px] w-px bg-line-strong group-last/stage:hidden" />
      <span aria-hidden="true" className="absolute top-[0.6rem] left-0 size-[11px] rounded-full border-2 border-accent bg-canvas group-last/stage:bg-accent" />
      <strong>{name}</strong>
      <div>{children}</div>
    </li>
  );
}

function Status({ children }: { children: ReactNode }) {
  const live = textOf(children) === "Available";
  return (
    <span className="inline-flex items-center gap-2 font-medium whitespace-nowrap text-ink">
      <span aria-hidden="true" className={`size-2 rounded-full border-[1.5px] border-accent ${live ? "bg-accent" : ""}`} />
      {children}
    </span>
  );
}

const components: MDXComponents = {
  h2: heading("h2"),
  h3: heading("h3"),
  a: Anchor,
  table: Table,
  pre: (props) => <pre tabIndex={0} {...props} />,
  Note,
  Stages,
  Stage,
  Status,
};

/** Compiled while the static pages are generated; no MDX runtime reaches the browser. */
export async function Mdx({ source }: { source: string }) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeSlug],
  });
  return <Content components={components} />;
}
