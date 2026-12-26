import fs from "node:fs/promises";
import path from "node:path";
import { brand } from "./brand";

export function MarkImage({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      <circle cx="13.1" cy="6.6" r="1.75" fill={brand.teal} />
      <circle cx="18.9" cy="6.6" r="1.75" fill={brand.teal} />
      <path
        d="M20.75 15.6a4.75 4.75 0 1 1-9.5 0 4.75 4.75 0 0 1 9.5 0Zm0 0v3.1c0 4.7-2.9 7.3-8 7.3"
        fill="none"
        stroke={brand.paper}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

const read = (weight: number) =>
  fs.readFile(path.join(process.cwd(), `node_modules/@fontsource/inter/files/inter-latin-${weight}-normal.woff`));

export async function interFonts() {
  const [regular, semibold] = await Promise.all([read(400), read(600)]);
  return [
    { name: "Inter", data: regular, weight: 400 as const },
    { name: "Inter", data: semibold, weight: 600 as const },
  ];
}
