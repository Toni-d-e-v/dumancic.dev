import { HomePage } from "@/components/HomePage";
import { metadataFor } from "@/components/pages";

export const metadata = metadataFor("home", "en");

export default function Page() {
  return <HomePage locale="en" />;
}
