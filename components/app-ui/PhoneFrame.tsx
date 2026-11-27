import type { ReactNode } from "react";

/**
 * There is no app to screenshot yet, so every "app screen" on this site is
 * real markup in a bezel. It uses the same tokens the app will, which means
 * these mockups stay honest as the app gets built.
 */
export function PhoneFrame({
  children,
  label,
  className = "",
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <div className={`w-full max-w-[280px] ${className}`}>
      <div className="rounded-[2rem] border border-rule-strong bg-ink p-[6px] shadow-[var(--shadow-lift-2)]">
        <div className="overflow-hidden rounded-[1.65rem] bg-ground">
          <div
            aria-hidden="true"
            className="flex h-7 items-center justify-center bg-ground"
          >
            <span className="h-1 w-14 rounded-full bg-rule" />
          </div>
          <div className="min-h-[300px] px-4 pb-5">{children}</div>
        </div>
      </div>
      <p className="mt-3 text-center text-xs font-semibold text-ink-muted">{label}</p>
    </div>
  );
}
