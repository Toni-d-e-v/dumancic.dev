import { notFound } from "next/navigation";
import { metadataFor, renderPage } from "@/components/pages";
import { pageFromSlug, slugsFor } from "@/i18n/routes";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => slugsFor("de").map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const key = pageFromSlug("de", (await params).slug);
  return key ? metadataFor(key, "de") : {};
}

export default async function Page({ params }: Props) {
  const key = pageFromSlug("de", (await params).slug);
  if (!key) notFound();
  return renderPage(key, "de");
}
