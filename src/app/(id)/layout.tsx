import type { ReactNode } from "react";
import { RootDocument } from "@/components/layout/RootDocument";
import { metadataFor } from "@/i18n/metadata";

export const metadata = metadataFor("id");

export default function IndonesianLayout({ children }: { children: ReactNode }) {
  return <RootDocument locale="id">{children}</RootDocument>;
}
