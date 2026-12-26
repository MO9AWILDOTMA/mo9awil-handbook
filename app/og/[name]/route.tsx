import { ImageResponse } from "next/og";
import { brand } from "@/lib/brand";
import { getDocs } from "@/lib/content";
import { ogName } from "@/lib/metadata";
import { interFonts, MarkImage } from "@/lib/og";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return getDocs().map((doc) => ({ name: ogName(doc) }));
}

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const doc = getDocs().find((d) => ogName(d) === name);
  if (!doc) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: "64px 72px",
        background: brand.navy,
        color: brand.paper,
        fontFamily: "Inter",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", fontSize: 32, fontWeight: 600 }}>
        <MarkImage size={72} />
        <span style={{ marginLeft: 8 }}>MO</span>
        <span style={{ color: brand.teal }}>9</span>
        <span>AWIL</span>
        <span style={{ marginLeft: 12, fontWeight: 400, color: brand.paperMuted }}>Handbook</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.08 }}>{doc.title}</div>
        <div style={{ marginTop: 24, fontSize: 32, lineHeight: 1.4, color: brand.paperMuted }}>{doc.description}</div>
      </div>
      <div style={{ display: "flex", paddingTop: 28, borderTop: `1px solid ${brand.navyLine}`, fontSize: 26, color: brand.paperMuted }}>
        {doc.section.title}
      </div>
    </div>,
    { width: 1200, height: 630, fonts: await interFonts() },
  );
}
