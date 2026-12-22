import { WorkIndexPage, workIndexMetadata } from "@/components/WorkIndexPage";

export const metadata = workIndexMetadata("hr");

export default function Page() {
  return <WorkIndexPage locale="hr" />;
}
