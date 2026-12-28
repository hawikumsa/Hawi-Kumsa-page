import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { terms } from "@/content/copy/legal";

export const metadata: Metadata = { title: "Terms of use" };

export default function Page() {
  return <LegalPage document={terms} />;
}
