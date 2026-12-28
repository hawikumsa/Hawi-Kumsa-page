import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { privacy } from "@/content/copy/legal";

export const metadata: Metadata = { title: "Privacy notice" };

export default function Page() {
  return <LegalPage document={privacy} />;
}
