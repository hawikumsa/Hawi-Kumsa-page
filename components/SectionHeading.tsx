import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  heading,
  lede,
  align = "left",
}: {
  eyebrow?: string;
  heading: string;
  lede?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="heading mt-3 text-ink">{heading}</h2>
      {lede ? <p className="lede mt-5">{lede}</p> : null}
    </div>
  );
}

export function Rule({ className = "" }: { className?: string }) {
  return <div className={`accent-rule ${className}`} aria-hidden="true" />;
}

export function LabelValue({
  label,
  value,
  children,
}: {
  label: string;
  value?: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-t border-line-soft pt-3">
      <div className="eyebrow !text-[0.58rem]">{label}</div>
      <div className="mt-1 font-serif text-xl">{value}</div>
      {children}
    </div>
  );
}
