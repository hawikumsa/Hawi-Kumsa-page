"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Crest, Wordmark } from "@/components/Crest";
import { DualClock } from "@/components/DualClock";
import { navigation } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    menuRef.current?.querySelector<HTMLElement>("a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        buttonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const menuFocusable = Array.from(
        menuRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? [],
      );
      const focusable = [buttonRef.current, ...menuFocusable].filter(
        (element): element is HTMLElement => Boolean(element),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header className="site-header">
        <div className="shell flex min-h-[4.5rem] items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3">
            <Crest size={36} />
            <Wordmark />
            <span className="sr-only">Home</span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            <DualClock />
            <Link
              href="/check"
              className="btn btn-ghost !min-h-[2.6rem] !px-4"
              aria-label="Take the Self-Check"
            >
              Self-Check
            </Link>
            <Link href="/enquire" className="btn btn-brass !min-h-[2.6rem] !px-4">
              Book a briefing
            </Link>
          </div>

          <button
            ref={buttonRef}
            type="button"
            className="btn btn-ghost !min-h-[2.5rem] !px-4 lg:!hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="on-dark fixed inset-x-0 top-[4.5rem] bottom-0 z-50 overflow-y-auto border-t border-line bg-ink px-5 pb-10 pt-8 text-paper lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-baseline justify-between border-b border-line-soft py-4 font-serif text-3xl"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[0.6rem] tracking-[0.2em] text-brass">
                  0{index + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <Link href="/check" className="btn btn-brass w-full">
              Take the free Self-Check
            </Link>
            <Link href="/enquire" className="btn btn-on-dark w-full">
              Book a briefing
            </Link>
          </div>

          <div className="mt-8">
            <DualClock variant="footer" />
          </div>
        </div>
      ) : null}
    </>
  );
}
