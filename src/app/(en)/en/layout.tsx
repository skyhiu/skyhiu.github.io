import type { ReactNode } from "react";
import { RootDocument } from "@/components/layout/RootDocument";
import { metadataFor } from "@/i18n/metadata";

export const metadata = metadataFor("en");

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
