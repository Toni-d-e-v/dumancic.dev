import { metadataFor, renderPage } from "@/components/pages";

export const metadata = metadataFor("local", "en");

export default function Page() {
  return renderPage("local", "en");
}
