import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/article";
import { getDoc, getDocs } from "@/lib/content";
import { metadataFor } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return getDocs()
    .filter((doc) => doc.href !== "/")
    .map((doc) => {
      const [section, page] = doc.id.split("/") as [string, string];
      return { section, page };
    });
}

type Props = { params: Promise<{ section: string; page: string }> };

async function load({ params }: Props) {
  const { section, page } = await params;
  return getDoc(`${section}/${page}`) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  return metadataFor(await load(props));
}

export default async function Page(props: Props) {
  return <Article doc={await load(props)} />;
}
