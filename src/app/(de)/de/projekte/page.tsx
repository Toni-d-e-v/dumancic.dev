import { WorkIndexPage, workIndexMetadata } from "@/components/WorkIndexPage";

export const metadata = workIndexMetadata("de");

export default function Page() {
  return <WorkIndexPage locale="de" />;
}
