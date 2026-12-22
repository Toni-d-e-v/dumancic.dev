import { RootShell, rootMetadata, viewport } from "@/components/RootShell";

export { viewport };
export const metadata = rootMetadata("de");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="de">{children}</RootShell>;
}
