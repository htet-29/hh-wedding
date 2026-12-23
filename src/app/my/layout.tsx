import type { ReactNode } from "react";
import { RootShell } from "@/components/RootShell";
import { createMetadata, sharedViewport } from "@/lib/metadata";

export const metadata = createMetadata("my");
export const viewport = sharedViewport;

export default function MyanmarLayout({ children }: { readonly children: ReactNode }) {
  return <RootShell locale="my">{children}</RootShell>;
}
