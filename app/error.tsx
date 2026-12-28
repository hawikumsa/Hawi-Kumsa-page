"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="shell flex min-h-[70vh] flex-col justify-center py-20">
      <p className="eyebrow">Something went wrong</p>
      <h1 className="display-sm mt-4 max-w-2xl">The page could not be drawn.</h1>
      <p className="lede mt-6 max-w-xl">
        Nothing you entered has been sent. Try again, or use the contact details in the
        footer.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn btn-brass">
          Try again
        </button>
        <Link href="/" className="btn btn-ghost">
          Home
        </Link>
      </div>
    </div>
  );
}
