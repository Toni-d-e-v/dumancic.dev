import { metadataFor, renderPage } from "@/components/pages";

export const metadata = metadataFor("about", "en");

export default function Page() {
  return renderPage("about", "en");
}
