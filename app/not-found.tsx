import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell flex min-h-[70vh] flex-col justify-center py-20">
      <p className="eyebrow">404 · Page not found</p>
      <h1 className="display-sm mt-4 max-w-2xl">This page is not part of the house.</h1>
      <p className="lede mt-6 max-w-xl">
        The link may be old, or the page may have moved. The method, the prices and the
        Self-Check are all one click away.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-brass">
          Back to the home page
        </Link>
        <Link href="/check" className="btn btn-ghost">
          Take the Self-Check
        </Link>
      </div>
    </div>
  );
}
