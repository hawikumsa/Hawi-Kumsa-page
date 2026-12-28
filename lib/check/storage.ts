import type { ReportModel } from "@/lib/types";

const REPORT_KEY = "lucid.report.v1";
const ANSWERS_KEY = "lucid.answers.v1";
const SECTOR_KEY = "lucid.sector.v1";

export function saveReport(report: ReportModel): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(REPORT_KEY, JSON.stringify(report));
  } catch {
    // Session storage may be unavailable. The page still works in memory.
  }
}

export function loadReport(): ReportModel | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(REPORT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ReportModel;
  } catch {
    return null;
  }
}

export function saveAnswers(answers: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(ANSWERS_KEY, JSON.stringify(answers));
  } catch {
    // Ignore storage failures.
  }
}

export function loadAnswers<T>(): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(ANSWERS_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function saveSector(sector: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(SECTOR_KEY, sector);
  } catch {
    // Ignore storage failures.
  }
}

export function loadSector(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage.getItem(SECTOR_KEY);
  } catch {
    return null;
  }
}

export function clearCheck(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(REPORT_KEY);
    window.sessionStorage.removeItem(ANSWERS_KEY);
    window.sessionStorage.removeItem(SECTOR_KEY);
  } catch {
    // Ignore storage failures.
  }
}
