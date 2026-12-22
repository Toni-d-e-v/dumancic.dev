import { WorkProjectPage, workProjectMetadata, workStaticParams } from "@/components/WorkProjectPage";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = workStaticParams;

export async function generateMetadata({ params }: Props) {
  return workProjectMetadata((await params).slug, "hr");
}

export default async function Page({ params }: Props) {
  return <WorkProjectPage slug={(await params).slug} locale="hr" />;
}
