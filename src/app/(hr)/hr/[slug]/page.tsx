import { notFound } from "next/navigation";
import { metadataFor, renderPage } from "@/components/pages";
import { pageFromSlug, slugsFor } from "@/i18n/routes";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => slugsFor("hr").map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const key = pageFromSlug("hr", (await params).slug);
  return key ? metadataFor(key, "hr") : {};
}

export default async function Page({ params }: Props) {
  const key = pageFromSlug("hr", (await params).slug);
  if (!key) notFound();
  return renderPage(key, "hr");
}
