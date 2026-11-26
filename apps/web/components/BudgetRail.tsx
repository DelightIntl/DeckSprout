"use client";

import { money } from "@/lib/money";

/**
 * The budget control: an aluminium rail with a sticker-orange thumb. It's a real
 * range input underneath, so keyboard and screen readers work as expected.
 * `compact` fits the planner's sticky bottom bar: label, rail and amount on one line.
 */
export function BudgetRail({
  id,
  value,
  max,
  min = 0,
  step = 1,
  onChange,
  label = "Budget",
  compact = false,
}: {
  id: string;
  value: number;
  max: number;
  min?: number;
  step?: number;
  onChange: (v: number) => void;
  label?: string;
  compact?: boolean;
}) {
  const pct = max > min ? ((value - min) / (max - min)) * 100 : 0;
  const input = (
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="dk-rail"
      style={{ ["--fill" as string]: `${pct}%` }}
    />
  );
  if (compact) {
    return (
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3">
        <label htmlFor={id} className="text-[14px] font-bold text-ink wd-semi">
          {label}
        </label>
        {input}
        <output htmlFor={id} className="num min-w-[3.5ch] text-right text-[24px] font-extrabold leading-none text-ink wd-condensed">
          {money(value, { cents: false })}
        </output>
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[15px] font-bold text-ink wd-semi">
          {label}
        </label>
        <output htmlFor={id} className="num text-[28px] font-extrabold leading-none text-ink wd-condensed">
          {money(value, { cents: false })}
        </output>
      </div>
      {input}
      <div className="num flex justify-between text-[12px] text-ink-muted">
        <span>{money(min, { cents: false })}</span>
        <span>{money(max, { cents: false })}</span>
      </div>
    </div>
  );
}
