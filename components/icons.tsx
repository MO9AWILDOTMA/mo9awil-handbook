import type { SVGProps } from "react";

function Icon({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

type Props = SVGProps<SVGSVGElement>;

export const SearchIcon = (p: Props) => (
  <Icon {...p}><circle cx="9" cy="9" r="5.25" /><path d="m13 13 3.75 3.75" /></Icon>
);
export const MenuIcon = (p: Props) => <Icon {...p}><path d="M3 6h14M3 10h14M3 14h14" /></Icon>;
export const CloseIcon = (p: Props) => <Icon {...p}><path d="m5 5 10 10M15 5 5 15" /></Icon>;
export const ChevronIcon = (p: Props) => <Icon {...p}><path d="m7.5 5 5 5-5 5" /></Icon>;
export const LinkIcon = (p: Props) => (
  <Icon {...p}><path d="M8.5 11.5a3 3 0 0 0 4.25 0l2.5-2.5A3 3 0 0 0 11 4.75l-1 1" /><path d="M11.5 8.5a3 3 0 0 0-4.25 0L4.75 11A3 3 0 0 0 9 15.25l1-1" /></Icon>
);
export const CheckIcon = (p: Props) => <Icon {...p}><path d="m4.5 10.5 3.75 3.75 7.25-8.5" /></Icon>;
export const SunIcon = (p: Props) => (
  <Icon {...p}><circle cx="10" cy="10" r="3.25" /><path d="M10 2.5v1.25M10 16.25v1.25M2.5 10h1.25M16.25 10h1.25M4.7 4.7l.9.9M14.4 14.4l.9.9M4.7 15.3l.9-.9M14.4 5.6l.9-.9" /></Icon>
);
export const MoonIcon = (p: Props) => <Icon {...p}><path d="M16.5 11.75A6.75 6.75 0 0 1 8.25 3.5a6.75 6.75 0 1 0 8.25 8.25Z" /></Icon>;
