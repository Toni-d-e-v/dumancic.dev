import { RootShell, rootMetadata, viewport } from "@/components/RootShell";

export { viewport };
export const metadata = rootMetadata("hr");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="hr">{children}</RootShell>;
}
