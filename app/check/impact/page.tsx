import type { Metadata } from "next";
import { ImpactPageClient } from "@/components/check/ImpactPageClient";

export const metadata: Metadata = {
  title: "Your impact",
  description:
    "The four simulated outcomes, what each guest is worth and the three areas to fix first.",
  robots: { index: false, follow: false },
};

export default function ImpactPage() {
  return <ImpactPageClient />;
}
