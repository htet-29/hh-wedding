import type { ReactNode } from "react";
import { RootShell } from "@/components/RootShell";
import { createMetadata, sharedViewport } from "@/lib/metadata";

export const metadata = createMetadata("en");
export const viewport = sharedViewport;

export default function EnglishLayout({ children }: { readonly children: ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
