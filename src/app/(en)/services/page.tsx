import { metadataFor, renderPage } from "@/components/pages";

export const metadata = metadataFor("services", "en");

export default function Page() {
  return renderPage("services", "en");
}
