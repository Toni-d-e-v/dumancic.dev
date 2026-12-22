import { notFound } from "next/navigation";
import { metadataFor, renderPage } from "@/components/pages";
import { pageFromSlug, slugsFor } from "@/i18n/routes";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => slugsFor("en").map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const key = pageFromSlug("en", (await params).slug);
  return key ? metadataFor(key, "en") : {};
}

export default async function Page({ params }: Props) {
  const key = pageFromSlug("en", (await params).slug);
  if (!key) notFound();
  return renderPage(key, "en");
}
