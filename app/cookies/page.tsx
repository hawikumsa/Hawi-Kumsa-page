import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { cookies } from "@/content/copy/legal";

export const metadata: Metadata = { title: "Cookies notice" };

export default function Page() {
  return <LegalPage document={cookies} />;
}
