import { metadataFor, renderPage } from "@/components/pages";

export const metadata = metadataFor("contact", "en");

export default function Page() {
  return renderPage("contact", "en");
}
