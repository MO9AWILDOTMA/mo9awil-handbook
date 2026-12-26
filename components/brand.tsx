import type { SVGProps } from "react";

/**
 * The mark: a 9 carrying the two dots of the Arabic letter qaf (ق), the sound
 * that the 9 stands for in the name.
 */
export function Mark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <rect width="32" height="32" rx="5" className="fill-brand stroke-brand-line dark:stroke-1" />
      <g className="fill-brand-accent"><circle cx="13.1" cy="6.6" r="1.75" /><circle cx="18.9" cy="6.6" r="1.75" /></g>
      <path
        d="M20.75 15.6a4.75 4.75 0 1 1-9.5 0 4.75 4.75 0 0 1 9.5 0Zm0 0v3.1c0 4.7-2.9 7.3-8 7.3"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        className="stroke-on-brand"
      />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <Mark className="size-7 shrink-0" />
      <span className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-ink">
        MO<span className="text-accent">9</span>AWIL
        {" "}
        <span className="ml-0.5 font-normal text-muted max-[22.5rem]:sr-only">Handbook</span>
      </span>
    </span>
  );
}
