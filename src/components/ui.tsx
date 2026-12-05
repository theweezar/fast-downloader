import type {
  ButtonHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
} from "react";

/** Shared Soft Modern building blocks used by every panel. */

export function Section({
  title,
  icon,
  children,
}: {
  title?: ReactNode;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-stone-200/80 bg-white p-4 space-y-3">
      {(title || icon) && (
        <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
          {icon}
          {title}
        </h3>
      )}
      {children}
    </section>
  );
}

/**
 * A self-contained action: a header (label + optional badge), its Option(s)
 * as children, and its main action Button(s) via `action`.
 */
export function Row({
  label,
  badge,
  action,
  children,
}: {
  label: ReactNode;
  badge?: ReactNode;
  action: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="space-y-3 rounded-xl border border-stone-200 bg-stone-100 p-3">
      <div className="flex items-center gap-2 text-sm font-medium text-stone-700">
        {label}
        {badge !== undefined && badge !== null && (
          <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-medium text-stone-500 border border-stone-200 tabular-nums">
            {badge}
          </span>
        )}
      </div>
      {children && <div className="space-y-2">{children}</div>}
      <div className="flex w-full items-center gap-2 *:flex-1">{action}</div>
    </div>
  );
}

/** A download option collected when the Row's main action is clicked. */
export function Option({
  label,
  htmlFor,
  children,
}: {
  label: ReactNode;
  htmlFor?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={htmlFor} className="text-xs text-stone-500">
        {label}
      </label>
      {children}
    </div>
  );
}

type Tone = "primary" | "neutral" | "success" | "danger";

const TONES: Record<Tone, string> = {
  primary:
    "bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-100",
  neutral: "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100",
  success:
    "bg-emerald-50 text-emerald-700 border-emerald-100 hover:bg-emerald-100",
  danger: "bg-rose-50 text-rose-700 border-rose-100 hover:bg-rose-100",
};

export function Button({
  tone = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { tone?: Tone }) {
  return (
    <button
      {...props}
      className={`rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200 disabled:cursor-not-allowed disabled:border-stone-100 disabled:bg-stone-50 disabled:text-stone-300 ${TONES[tone]} ${className}`}
    />
  );
}

export function Select({
  className = "",
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        {...props}
        className={`appearance-none rounded-xl border border-stone-200 bg-white py-1.5 pl-3 pr-8 text-xs text-stone-700 transition-colors duration-200 hover:bg-stone-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-200 cursor-pointer ${className}`}
      >
        {children}
      </select>
      <svg
        aria-hidden="true"
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  );
}
