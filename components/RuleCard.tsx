"use client";

import { useState } from "react";
import { requiredAverage, type RuleResult } from "@/lib/rule";

const fields = [
  { key: "target", label: "Target grade" },
  { key: "earned", label: "Earned so far" },
  { key: "remaining", label: "Weight remaining (%)" },
] as const;

function describe(result: RuleResult): string {
  switch (result.status) {
    case "needed":
      return `You need ${result.average.toFixed(2)}% on what's left.`;
    case "secured":
      return "You've already reached your target.";
    case "out-of-reach":
      return `Out of reach: it would take ${result.average.toFixed(2)}%.`;
    case "finished":
      return result.met ? "Course finished. You met your target." : "Course finished. You missed your target.";
    case "invalid":
      return result.message;
  }
}

export default function RuleCard() {
  const [values, setValues] = useState({ target: "80", earned: "33", remaining: "55" });
  const blank = Object.values(values).some((v) => v.trim() === "");
  const result: RuleResult = blank
    ? { status: "invalid", message: "Fill in all three numbers." }
    : requiredAverage({
        target: Number(values.target),
        earned: Number(values.earned),
        remaining: Number(values.remaining),
      });

  return (
    <section aria-labelledby="rule-title" className="rounded-lg border border-line bg-card p-5 font-mono text-sm">
      <h2 id="rule-title" className="text-muted">Try a rule from GradeStack</h2>
      {fields.map(({ key, label }) => (
        <label key={key} className="mt-3 flex items-center justify-between gap-4">
          {label}
          <input
            type="number"
            inputMode="decimal"
            min={0}
            max={100}
            value={values[key]}
            onChange={(e) => setValues({ ...values, [key]: e.target.value })}
            className="w-24 rounded border border-field bg-page px-2 py-1 text-right"
          />
        </label>
      ))}
      <p aria-live="polite" className="mt-4 border-t border-line pt-3 text-accent">{describe(result)}</p>
      <p className="mt-1 text-muted">(target − earned) ÷ remaining × 100</p>
    </section>
  );
}
