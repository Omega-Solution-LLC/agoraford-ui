import * as React from "react";
import { Check, ChevronLeft, ChevronRight, Columns3, MoreHorizontal } from "lucide-react";
import { cn } from "../lib/cn";
import { Button } from "../primitives/Button";
import { Select } from "../primitives/Select";
import { Tooltip } from "../primitives/Tooltip";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../primitives/DropdownMenu";

/* ----- RowActions ----- */

export interface RowAction {
  key: string;
  /** Tooltip and menu text. Translated by the app. */
  label: string;
  /** lucide icon element, e.g. <Eye />. */
  icon: React.ReactNode;
  onClick: () => void;
  destructive?: boolean;
  disabled?: boolean;
  /** Skip the action when the user lacks permission or the state does not allow it. */
  hidden?: boolean;
}

export interface RowActionsProps {
  actions: RowAction[];
  /** Icons shown outside the menu. Default 3. The rest go in the "more" menu. */
  maxInline?: number;
  /** aria-label and tooltip for the kebab. */
  moreLabel: string;
  className?: string;
}

/**
 * Table row actions. Always icon-only with a tooltip (never a text label), the most-used
 * `maxInline` shown, the rest in a kebab menu. Order actions by frequency of use.
 * Put it in a column with `meta: { sticky: "right", align: "right" }`.
 */
export function RowActions({ actions, maxInline = 3, moreLabel, className }: RowActionsProps) {
  const visible = actions.filter((a) => !a.hidden);
  const needsMenu = visible.length > maxInline + 1;
  const inline = needsMenu ? visible.slice(0, maxInline) : visible;
  const overflow = needsMenu ? visible.slice(maxInline) : [];
  return (
    <div className={cn("flex items-center justify-end gap-1", className)}>
      {inline.map((a) => (
        <Tooltip key={a.key} content={a.label}>
          <Button
            variant="ghost"
            size="icon"
            aria-label={a.label}
            disabled={a.disabled}
            onClick={a.onClick}
            className={cn("h-8 w-8 p-0 [&_svg]:size-4", a.destructive && "text-danger hover:text-danger")}
          >
            {a.icon}
          </Button>
        </Tooltip>
      ))}
      {overflow.length > 0 ? (
        <DropdownMenu>
          <Tooltip content={moreLabel}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={moreLabel} className="h-8 w-8 p-0">
                <MoreHorizontal className="size-4" aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
          </Tooltip>
          <DropdownMenuContent align="end">
            {overflow.map((a) => (
              <DropdownMenuItem key={a.key} destructive={a.destructive} disabled={a.disabled} onSelect={a.onClick}>
                <span className="[&_svg]:size-4">{a.icon}</span>
                {a.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : null}
    </div>
  );
}

/* ----- Column visibility ----- */

export interface ColumnOption {
  id: string;
  label: string;
  /** Cannot be hidden (title column, actions). */
  locked?: boolean;
}

export interface ColumnVisibilityMenuProps {
  columns: ColumnOption[];
  visibility: Record<string, boolean>;
  onChange: (next: Record<string, boolean>) => void;
  labels: { button: string; reset: string };
  className?: string;
}

/** "Columns" dropdown with a checkmark per column. Sits in the table toolbar, same height as Filter/Export. */
export function ColumnVisibilityMenu({ columns, visibility, onChange, labels, className }: ColumnVisibilityMenuProps) {
  const shown = columns.filter((c) => visibility[c.id] !== false).length;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className={className}>
          <Columns3 className="size-4" aria-hidden="true" />
          {labels.button}
          <span className="rounded px-1.5 py-0.5 text-caption font-semibold tabular-nums bg-surface-muted text-muted-foreground">{shown}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="max-h-80 min-w-56 overflow-y-auto">
        {columns.map((c) => {
          const on = visibility[c.id] !== false;
          return (
            <DropdownMenuItem
              key={c.id}
              disabled={c.locked}
              onSelect={(e) => {
                e.preventDefault();
                onChange({ ...visibility, [c.id]: !on });
              }}
            >
              <span className="inline-flex size-4 items-center justify-center">{on ? <Check className="size-4 text-brand" aria-hidden="true" /> : null}</span>
              {c.label}
            </DropdownMenuItem>
          );
        })}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onSelect={(e) => {
            e.preventDefault();
            onChange({});
          }}
        >
          {labels.reset}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * Column visibility that survives reloads. `storageKey` must be unique per table
 * (e.g. "coi-register.columns"). Falls back to in-memory when storage is blocked.
 */
export function useColumnVisibility(storageKey: string, initial: Record<string, boolean> = {}) {
  const [visibility, setVisibility] = React.useState<Record<string, boolean>>(initial);
  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) setVisibility(JSON.parse(raw) as Record<string, boolean>);
    } catch {
      /* storage unavailable */
    }
  }, [storageKey]);
  const update = React.useCallback(
    (next: Record<string, boolean>) => {
      setVisibility(next);
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        /* storage unavailable */
      }
    },
    [storageKey],
  );
  return [visibility, update] as const;
}

/* ----- TablePagination ----- */

export interface TablePaginationProps {
  page: number;
  pageSize: number;
  total: number;
  pageSizeOptions?: number[];
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  labels: {
    /** e.g. "Showing 1 - 20 of 54 results". */
    showing: (from: number, to: number, total: number) => React.ReactNode;
    perPage?: string;
    perPageOption?: (size: number) => string;
    previous: string;
    next: string;
    go?: string;
    jumpToPage?: string;
    /** @deprecated Kept optional for backwards compatibility with older callers. */
    first?: string;
    /** @deprecated Kept optional for backwards compatibility with older callers. */
    last?: string;
  };
  className?: string;
}

function getVisiblePages(currentPage: number, totalPages: number): (number | "...")[] {
  if (totalPages <= 5) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pagesToShow = new Set([
    1,
    2,
    totalPages - 1,
    totalPages,
    currentPage - 1,
    currentPage,
    currentPage + 1,
  ]);
  const sorted = Array.from(pagesToShow)
    .filter((p) => p >= 1 && p <= totalPages)
    .sort((a, b) => a - b);
  const visible: (number | "...")[] = [];
  let last = 0;
  for (const p of sorted) {
    if (last !== 0 && p > last + 1) visible.push("...");
    visible.push(p);
    last = p;
  }
  return visible;
}

/**
 * Footer below a table: range text on the left, numbered pages with ellipses,
 * jump-to-page input + Go button, and per-page select on the right (matches MojaBoard).
 * Every control is 32px tall (`h-control-sm`).
 */
export function TablePagination({
  page,
  pageSize,
  total,
  pageSizeOptions = [10, 20, 50, 100],
  onPageChange,
  onPageSizeChange,
  labels,
  className,
}: TablePaginationProps) {
  const [jumpInput, setJumpInput] = React.useState("");
  const pageCount = Math.max(1, Math.ceil(total / Math.max(1, pageSize)));
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const to = Math.min(total, page * pageSize);
  const visiblePages = React.useMemo(() => getVisiblePages(page, pageCount), [page, pageCount]);
  const sizeOptions = React.useMemo(
    () => (pageSizeOptions.includes(pageSize) ? pageSizeOptions : [...pageSizeOptions, pageSize].sort((a, b) => a - b)),
    [pageSizeOptions, pageSize],
  );

  const handleJump = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const target = Number.parseInt(jumpInput, 10);
    if (!Number.isNaN(target) && target >= 1 && target <= pageCount && target !== page) {
      onPageChange(target);
    }
    setJumpInput("");
  };

  const navBtn = "h-control-sm w-control-sm border-border bg-table-header p-0 text-muted-foreground hover:bg-surface-muted hover:text-foreground [&_svg]:size-4";
  const pageBtn = "h-control-sm min-w-control-sm px-2 text-small tabular-nums";

  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-3 font-sans text-small text-muted-foreground", className)}>
      <span>{labels.showing(from, to, total)}</span>
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="outline"
            aria-label={labels.previous}
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className={navBtn}
          >
            <ChevronLeft aria-hidden="true" />
          </Button>
          {visiblePages.map((p, index) =>
            p === "..." ? (
              <span key={`ellipsis-${index}`} className="inline-flex h-control-sm min-w-6 items-center justify-center text-small text-muted-foreground select-none">
                ...
              </span>
            ) : (
              <Button
                key={p}
                type="button"
                variant={p === page ? "primary" : "outline"}
                aria-current={p === page ? "page" : undefined}
                aria-label={`Page ${p}`}
                onClick={() => {
                  if (p !== page) onPageChange(p);
                }}
                className={cn(
                  pageBtn,
                  p !== page && "border-border bg-table-header text-foreground/80 hover:bg-surface-muted hover:text-foreground",
                )}
              >
                {p}
              </Button>
            ),
          )}
          <Button
            type="button"
            variant="outline"
            aria-label={labels.next}
            disabled={page >= pageCount}
            onClick={() => onPageChange(page + 1)}
            className={navBtn}
          >
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>

        <form onSubmit={handleJump} className="flex items-center gap-1.5">
          <input
            type="number"
            min={1}
            max={pageCount}
            value={jumpInput}
            onChange={(e) => setJumpInput(e.target.value)}
            placeholder={`1-${pageCount}`}
            aria-label={labels.jumpToPage ?? "Jump to page"}
            className="h-control-sm w-16 rounded-control border border-border bg-surface px-2 text-center font-sans text-small tabular-nums text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:bg-table-header"
          />
          <Button type="submit" variant="primary" size="sm" className="h-control-sm px-3.5">
            {labels.go ?? "Go"}
          </Button>
        </form>

        <Select
          aria-label={labels.perPage ?? "Per page"}
          value={String(pageSize)}
          onValueChange={(v) => onPageSizeChange(Number(v))}
          options={sizeOptions.map((n) => ({
            value: String(n),
            label: labels.perPageOption ? labels.perPageOption(n) : `${n}/Page`,
          }))}
          className="h-control-sm w-28 border-border bg-surface text-small dark:bg-table-header"
        />
      </div>
    </div>
  );
}
