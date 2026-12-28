import "server-only";
import { renderToBuffer } from "@react-pdf/renderer";
import { ReportDocument } from "@/lib/pdf/ReportDocument";
import type { ReportModel } from "@/lib/types";

export async function renderReportPdf(report: ReportModel): Promise<Buffer> {
  return renderToBuffer(<ReportDocument report={report} />);
}
