import { RootShell, rootMetadata, viewport } from "@/components/RootShell";

export { viewport };
export const metadata = rootMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
