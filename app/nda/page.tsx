import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { nda } from "@/content/copy/legal";

export const metadata: Metadata = { title: "Mutual NDA" };

export default function Page() {
  return <LegalPage document={nda} />;
}
