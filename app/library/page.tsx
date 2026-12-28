import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Library",
  description: "The Lucid Elegance library. The first checklist is being prepared.",
};

export default function LibraryPage() {
  return (
    <div className="shell flex min-h-[70vh] flex-col justify-center py-20">
      <p className="eyebrow">Library</p>
      <h1 className="display-sm mt-4 max-w-3xl">The checklist is being written.</h1>
      <p className="lede mt-6 max-w-xl">
        The first item will be a one-page checklist for the five standards: what to check, who
        owns it and how to know it is done. Until then, the Self-Check covers the same ground
        in ten minutes.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/check" className="btn btn-brass">
          Take the Self-Check
        </Link>
        <Link href="/method" className="btn btn-ghost">
          Read the method
        </Link>
      </div>
      <p className="mt-10 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
        Coming later · no date promised
      </p>
    </div>
  );
}
