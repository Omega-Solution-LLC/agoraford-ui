import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../lib/cn";
import { Switch } from "../primitives/Switch";
import { Text } from "../primitives/Text";

export interface SettingsNavItemProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  /** Section title shown on the first line (e.g. "Company Setting"). */
  title: React.ReactNode;
  /** Short one-line description shown on the second line (e.g. "Manage company details"). */
  description?: React.ReactNode;
  /** Optional leading 16-18px outline icon (used in Account/Profile rails; omitted in standard org settings). */
  icon?: React.ReactNode;
  /** Highlights the card with the MojaBoard pale-green active pill. Also activates when Radix sets `data-state="active"`. */
  active?: boolean;
  "data-state"?: "active" | "inactive";
}

/**
 * Two-line vertical navigation button for `SettingsLayout`.
 * Supports both controlled `active` usage and Radix `<TabsTrigger asChild>`.
 */
export const SettingsNavItem = React.forwardRef<HTMLButtonElement, SettingsNavItemProps>(
  ({ title, description, icon, active, className, type = "button", ...rest }, ref) => {
    const isActive = active ?? rest["data-state"] === "active";
    return (
      <button
        ref={ref}
        type={type}
        aria-current={isActive && !rest.role ? "page" : undefined}
        className={cn(
          "flex w-full items-start gap-3 rounded-card border p-3 text-left font-sans transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
          isActive
            ? "border-settings-active-border bg-settings-active-bg text-settings-active-text"
            : "border-transparent text-muted-foreground hover:bg-surface-muted hover:text-foreground",
          className,
        )}
        {...rest}
      >
        {icon ? (
          <span className="mt-0.5 shrink-0 [&_svg]:size-4" aria-hidden="true">
            {icon}
          </span>
        ) : null}
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className={cn("text-body font-semibold", !isActive && "text-foreground/85")}>{title}</span>
          {description ? (
            <span
              className={cn(
                "text-small leading-snug",
                isActive ? "text-settings-active-text/85" : "text-muted-foreground",
              )}
            >
              {description}
            </span>
          ) : null}
        </span>
      </button>
    );
  },
);
SettingsNavItem.displayName = "SettingsNavItem";

export interface SettingsPageHeaderProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Optional quiet inline badge beside the title (e.g. `<Badge tone="neutral">View only</Badge>`). */
  badge?: React.ReactNode;
  /** Optional trailing utility action (rare; primary Save belongs in `SettingsFooter`). */
  actions?: React.ReactNode;
  className?: string;
}

/**
 * Right-pane settings title block: 24px title (+ optional inline badge), plain-English subtitle, and hairline divider.
 */
export function SettingsPageHeader({ title, subtitle, badge, actions, className }: SettingsPageHeaderProps) {
  return (
    <header className={cn("flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5", className)}>
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-3">
          <Text variant="title">{title}</Text>
          {badge}
        </div>
        {subtitle ? <Text variant="subtitle" className="max-w-2xl text-muted-foreground">{subtitle}</Text> : null}
      </div>
      {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
    </header>
  );
}

const statusBannerVariants = cva("flex items-start justify-between gap-3 rounded-card border px-3.5 py-3 font-sans", {
  variants: {
    tone: {
      success: "border-success/25 bg-success/10 text-foreground",
      warning: "border-warning/25 bg-warning/10 text-foreground",
      danger: "border-danger/25 bg-danger/10 text-foreground",
      info: "border-brand/25 bg-brand-soft/60 dark:bg-surface-muted text-foreground",
      neutral: "border-border bg-surface-muted/60 text-foreground",
    },
  },
  defaultVariants: { tone: "neutral" },
});

const statusIconTone: Record<NonNullable<VariantProps<typeof statusBannerVariants>["tone"]>, string> = {
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
  info: "text-brand",
  neutral: "text-muted-foreground",
};

export interface SettingsStatusBannerProps extends VariantProps<typeof statusBannerVariants> {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  role?: "status" | "alert";
  className?: string;
}

/**
 * Compact inline callout for settings readiness or policy notices
 * (e.g. "AI is configured. Every AI feature your plan includes is available." or "Two-factor authentication is always on").
 */
export function SettingsStatusBanner({
  tone = "neutral",
  icon,
  title,
  description,
  action,
  role = "status",
  className,
}: SettingsStatusBannerProps) {
  const resolvedTone = tone ?? "neutral";
  return (
    <div role={role} className={cn(statusBannerVariants({ tone: resolvedTone }), className)}>
      <div className="flex min-w-0 flex-1 items-start gap-2.5">
        {icon ? (
          <span className={cn("mt-0.5 shrink-0 [&_svg]:size-4", statusIconTone[resolvedTone])} aria-hidden="true">
            {icon}
          </span>
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className={cn("text-body leading-relaxed text-foreground", Boolean(description) && "font-medium")}>
            {title}
          </p>
          {description ? <p className="text-small leading-relaxed text-muted-foreground">{description}</p> : null}
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export interface SettingsGroupListProps {
  children: React.ReactNode;
  className?: string;
}

/** Hairline-divided container for stacked `SettingsSection` blocks and `SettingsFooter`. */
export function SettingsGroupList({ children, className }: SettingsGroupListProps) {
  return <div className={cn("divide-y divide-border", className)}>{children}</div>;
}

export interface SettingsSectionProps {
  /** Group heading shown in the left 1/3 annotation column (14px semibold). */
  title: React.ReactNode;
  /** Concise 1-2 sentence explanation under the heading in the left 1/3 column. */
  description?: React.ReactNode;
  /** Optional supporting link or note under the description in the left 1/3 column. */
  aside?: React.ReactNode;
  /** Form fields and switch rows rendered in the right 2/3 column (`gap-5`). */
  children: React.ReactNode;
  className?: string;
}

/**
 * Annotated two-column settings group matching live MojaBoard:
 * 1/3 left column (`title` + `description`), 2/3 right column (`gap-5` stacked controls).
 */
export function SettingsSection({ title, description, aside, children, className }: SettingsSectionProps) {
  return (
    <section className={cn("grid grid-cols-1 gap-6 py-6 first:pt-2 md:grid-cols-3", className)}>
      <div className="flex flex-col gap-1 md:col-span-1">
        <Text variant="subtitle" as="h2" className="font-semibold text-foreground">
          {title}
        </Text>
        {description ? (
          <p className="font-sans text-small leading-relaxed text-muted-foreground">{description}</p>
        ) : null}
        {aside ? <div className="mt-2">{aside}</div> : null}
      </div>
      <div className="flex min-w-0 flex-col gap-5 md:col-span-2">{children}</div>
    </section>
  );
}

export interface SettingsSwitchRowProps {
  id?: string;
  /** Optional 20px brand-colored outline icon before the label (e.g. `MonitorCheck`, `MessageSquare`). */
  icon?: React.ReactNode;
  label: React.ReactNode;
  description?: React.ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

/**
 * Clean full-width boolean toggle row inside `SettingsSection`:
 * optional brand icon + medium label + calm description on the left, `Switch` aligned top-right.
 */
export function SettingsSwitchRow({
  id,
  icon,
  label,
  description,
  checked,
  onCheckedChange,
  disabled,
  className,
}: SettingsSwitchRowProps) {
  const generatedId = React.useId();
  const switchId = id ?? generatedId;
  const labelId = `${switchId}-label`;
  const descId = `${switchId}-desc`;

  return (
    <div className={cn("flex items-start justify-between gap-4", className)}>
      <div className="flex min-w-0 flex-1 items-start gap-3">
        {icon ? (
          <span className="mt-0.5 shrink-0 text-brand [&_svg]:size-5" aria-hidden="true">
            {icon}
          </span>
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <label
            id={labelId}
            htmlFor={switchId}
            className={cn(
              "cursor-pointer font-sans text-body font-medium text-foreground",
              disabled && "cursor-not-allowed text-muted-foreground",
            )}
          >
            {label}
          </label>
          {description ? (
            <p id={descId} className="max-w-lg font-sans text-small leading-relaxed text-muted-foreground">
              {description}
            </p>
          ) : null}
        </div>
      </div>
      <Switch
        id={switchId}
        aria-labelledby={labelId}
        aria-describedby={description ? descId : undefined}
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className="mt-0.5 shrink-0"
      />
    </div>
  );
}

export interface SettingsFooterProps {
  /** Optional quiet scope note on the left of the footer. */
  note?: React.ReactNode;
  /** Right-aligned primary save button (and optional secondary reset/cancel button). */
  children: React.ReactNode;
  className?: string;
}

/** Bottom-right save bar placed at the end of a `SettingsGroupList` / settings `<form>`. */
export function SettingsFooter({ note, children, className }: SettingsFooterProps) {
  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-4 pt-6", className)}>
      <div className="min-w-0 flex-1">{note}</div>
      <div className="flex shrink-0 items-center gap-2">{children}</div>
    </div>
  );
}
