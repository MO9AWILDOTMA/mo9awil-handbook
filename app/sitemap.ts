import type { MetadataRoute } from "next";
import { getDocs } from "@/lib/content";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return getDocs().map((doc) => ({ url: new URL(doc.href, site.url).toString() }));
}
