import { ImageResponse } from "next/og";
import { brand } from "@/lib/brand";
import { MarkImage } from "@/lib/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%", background: brand.navy }}><MarkImage size={180} /></div>,
    size,
  );
}
