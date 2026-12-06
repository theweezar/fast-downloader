import type { ComponentChildren, JSX } from "preact";

/**
 * Shared Soft Modern building blocks used by every panel.
 * Colors come from the tokens in styles.css (@theme).
 */

export function Section({
  title,
  icon,
  children,
}: {
  title?: ComponentChildren;
  icon?: ComponentChildren;
  children: ComponentChildren;
}) {
  return (
    <section className="rounded-2xl border border-card-border bg-card p-4 space-y-3">
      {(title || icon) && (
        <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-heading">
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
  label: ComponentChildren;
  badge?: ComponentChildren;
  action: ComponentChildren;
  children?: ComponentChildren;
}) {
  return (
    <div className="space-y-3 rounded-xl border border-well-border bg-well p-3">
      <div className="flex items-center gap-2 text-sm font-medium text-body">
        {label}
        {badge !== undefined && badge !== null && (
          <span className="rounded-full border border-badge-border bg-badge px-2 py-0.5 text-[11px] font-medium text-badge-text tabular-nums">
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
  label: ComponentChildren;
  htmlFor?: string;
  children: ComponentChildren;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <label htmlFor={htmlFor} className="text-xs text-muted">
        {label}
      </label>
      {children}
    </div>
  );
}

type Tone = "primary" | "neutral" | "success" | "danger";

const TONES: Record<Tone, string> = {
  primary:
    "bg-primary text-primary-text border-primary-border hover:bg-primary-hover",
  neutral:
    "bg-neutral text-neutral-text border-neutral-border hover:bg-neutral-hover",
  success:
    "bg-success text-success-text border-success-border hover:bg-success-hover",
  danger:
    "bg-danger text-danger-text border-danger-border hover:bg-danger-hover",
};

export function Button({
  tone = "primary",
  className = "",
  ...props
}: JSX.IntrinsicElements["button"] & { tone?: Tone }) {
  return (
    <button
      {...props}
      className={`rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-focus disabled:cursor-not-allowed disabled:border-disabled-border disabled:bg-disabled disabled:text-disabled-text ${TONES[tone]} ${className}`}
    />
  );
}

export function Select({
  className = "",
  children,
  ...props
}: JSX.IntrinsicElements["select"]) {
  return (
    <div className="relative">
      <select
        {...props}
        className={`appearance-none rounded-xl border border-field-border bg-field py-1.5 pl-3 pr-8 text-xs text-field-text transition-colors duration-200 hover:bg-field-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer ${className}`}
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
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-field-icon"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  );
}
