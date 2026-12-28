"use client";

import Link from "next/link";
import { useState } from "react";
import {
  bandById,
  calculatorExtras,
  calculatorOptions,
  etbEquivalent,
  type PriceBand,
} from "@/content/pricing";

export function ScopeCalculator() {
  const [optionId, setOptionId] = useState(calculatorOptions[0].id);
  const [choiceIndex, setChoiceIndex] = useState(0);
  const [extras, setExtras] = useState<string[]>([]);

  const option = calculatorOptions.find((item) => item.id === optionId) ?? calculatorOptions[0];
  const choice = option.choices[choiceIndex] ?? option.choices[0];
  const band: PriceBand = bandById(choice.band);

  const includedExtras = extras.filter((id) => {
    if (id === "recheck" && band.id === "large") return false;
    return true;
  });

  const addOns = calculatorExtras
    .filter((extra) => includedExtras.includes(extra.id))
    .map((extra) => ({ ...extra, etbLabel: etbEquivalent(extra.usd) }));

  const total = band.usd + addOns.reduce((sum, extra) => sum + extra.usd, 0);

  function toggleExtra(id: string) {
    setExtras((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  return (
    <div className="paper p-7 sm:p-9">
      <div className="grid gap-9 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow-dark">Step 1 · Your business</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {calculatorOptions.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === optionId}
                onClick={() => {
                  setOptionId(item.id);
                  setChoiceIndex(0);
                }}
                className={`btn !min-h-[2.4rem] !px-3 !text-[0.78rem] ${
                  item.id === optionId ? "btn-dark" : "btn-ghost"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <p className="eyebrow-dark mt-9">Step 2 · Your size</p>
          <div className="mt-4 space-y-3">
            {option.choices.map((item, index) => (
              <button
                key={item.label}
                type="button"
                aria-pressed={index === choiceIndex}
                onClick={() => setChoiceIndex(index)}
                className="choice"
                data-selected={index === choiceIndex}
              >
                <span className="choice-key" aria-hidden="true">
                  0{index + 1}
                </span>
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
          </div>

          <p className="eyebrow-dark mt-9">Step 3 · Add-ons</p>
          <div className="mt-4 space-y-3">
            {calculatorExtras.map((extra) => {
              const inLarge = extra.id === "recheck" && band.id === "large";
              const on = includedExtras.includes(extra.id);
              return (
                <button
                  key={extra.id}
                  type="button"
                  aria-pressed={on || inLarge}
                  disabled={inLarge}
                  onClick={() => toggleExtra(extra.id)}
                  className="choice"
                  data-selected={on || inLarge}
                >
                  <span className="choice-key" aria-hidden="true">
                    {inLarge || on ? "✓" : "•"}
                  </span>
                  <span className="flex-1 text-sm">
                    {extra.label}
                    <span className="ml-2 font-mono text-[0.68rem] text-muted">
                      {inLarge ? "included in the Large band" : `$${extra.usd}`}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="card-brass p-6">
            <p className="eyebrow">Your band</p>
            <p className="mt-3 font-serif text-4xl">{band.name}</p>
            <p className="mt-1 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-muted-dark">
              {band.subtitle}
            </p>
            <p className="mt-6 font-mono text-4xl leading-none text-accent">
              ${total.toLocaleString("en-GB")}
            </p>
            <p className="mt-2 font-mono text-xs text-muted">
              {etbEquivalent(total)} at the indicative rate
            </p>
            <p className="mt-5 border-t border-ink/12 pt-4 text-xs leading-relaxed text-muted-dark">
              The birr figure is approximate. The invoice uses the National Bank of Ethiopia rate on
              the day it is raised.
            </p>
          </div>

          <dl className="mt-6 space-y-4">
            <div>
              <dt className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted-dark">
                Band
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/80">
                {band.usdLabel} {band.etbLabel}
                {addOns.length > 0
                  ? ` plus ${addOns.map((extra) => `${extra.label.toLowerCase()} $${extra.usd}`).join(", ")}.`
                  : "."}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted-dark">
                Included scope
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/80">{band.scope}</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted-dark">
                Fits
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink/80">{band.fits}</dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/enquire" className="btn btn-brass">
              Book a briefing
            </Link>
            <Link href="/pricing" className="btn btn-ghost">
              Full price list
            </Link>
          </div>
          <p className="mt-4 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-muted">
            Indicative only · confirmed in the proposal
          </p>
        </div>
      </div>
    </div>
  );
}
