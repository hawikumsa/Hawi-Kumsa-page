import type { Metadata } from "next";
import { ResultView } from "@/components/check/ResultView";

export const metadata: Metadata = {
  title: "Your result",
  description:
    "Your Self-Check score, the eight areas, the three burning issues and the next steps.",
  robots: { index: false, follow: false },
};

export default function ResultPage() {
  return <ResultView />;
}
