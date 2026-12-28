"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ImpactView } from "@/components/check/ImpactView";
import { checkCopy } from "@/content/copy/check";
import { loadReport } from "@/lib/check/storage";
import type { ReportModel } from "@/lib/types";

export function ImpactPageClient() {
  const router = useRouter();
  const [report, setReport] = useState<ReportModel | null>(null);

  useEffect(() => {
    // Session storage is only available in the browser, after hydration.
    const stored = loadReport();
    if (!stored) {
      router.replace("/check");
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReport(stored);
  }, [router]);

  if (!report) {
    return (
      <div className="shell flex min-h-[60vh] flex-col justify-center py-20">
        <p className="eyebrow">{checkCopy.impact.eyebrow}</p>
        <p className="mt-4 text-sm text-muted">Loading your impact.</p>
      </div>
    );
  }

  return <ImpactView report={report} />;
}
