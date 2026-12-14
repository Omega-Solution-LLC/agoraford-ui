import * as React from "react";
import { Check, ChevronDown, ChevronLeft, ChevronRight, Grip, MoreHorizontal } from "lucide-react";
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
            className={cn(
              "h-8 w-8 p-0 text-gray-400 hover:bg-white hover:text-brand dark:text-muted-foreground dark:hover:bg-surface dark:hover:text-brand [&_svg]:size-4",
              a.destructive && "text-danger/80 hover:bg-white hover:text-danger dark:text-danger/80 dark:hover:bg-surface dark:hover:text-danger",
            )}
          >
            {a.icon}
          </Button>
        </Tooltip>
      ))}
      {overflow.length > 0 ? (
        <DropdownMenu>
          <Tooltip content={moreLabel}>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label={moreLabel}
                className="h-8 w-8 p-0 text-gray-400 hover:bg-white hover:text-brand dark:text-muted-foreground dark:hover:bg-surface dark:hover:text-brand"
              >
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
  /** Optional controlled column order (array of column IDs). */
  order?: string[];
  onOrderChange?: (nextOrder: string[]) => void;
  labels: {
    button: string;
    reset: string;
    selectedCount?: (count: number) => string;
  };
  className?: string;
}

/**
 * Sortable column selector matching MojaBoard's ColumnSelect:
 * `N columns selected` trigger, blue-accented rows, and drag/keyboard reordering.
 */
export function ColumnVisibilityMenu({
  columns,
  visibility,
  onChange,
  order,
  onOrderChange,
  labels,
  className,
}: ColumnVisibilityMenuProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [localOrder, setLocalOrder] = React.useState<string[]>(() => columns.map((c) => c.id));
  const [draggedId, setDraggedId] = React.useState<string | null>(null);
  const [dragOverId, setDragOverId] = React.useState<string | null>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const incomingIds = columns.map((c) => c.id);
    setLocalOrder((prev) => {
      const kept = prev.filter((id) => incomingIds.includes(id));
      const added = incomingIds.filter((id) => !kept.includes(id));
      return [...kept, ...added];
    });
  }, [columns]);

  React.useEffect(() => {
    if (!isOpen) return;
    const onMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const activeOrder = React.useMemo(() => {
    const base = order && order.length > 0 ? order : localOrder;
    const incomingIds = columns.map((c) => c.id);
    const kept = base.filter((id) => incomingIds.includes(id));
    const added = incomingIds.filter((id) => !kept.includes(id));
    return [...kept, ...added];
  }, [order, localOrder, columns]);

  const orderedColumns = React.useMemo(() => {
    const map = new Map(columns.map((c) => [c.id, c]));
    return activeOrder.map((id) => map.get(id)).filter((c): c is ColumnOption => Boolean(c));
  }, [columns, activeOrder]);

  const commitOrder = (next: string[]) => {
    setLocalOrder(next);
    onOrderChange?.(next);
  };

  const moveItem = (fromId: string, toId: string) => {
    if (fromId === toId) return;
    const next = [...activeOrder];
    const fromIndex = next.indexOf(fromId);
    const toIndex = next.indexOf(toId);
    if (fromIndex === -1 || toIndex === -1) return;
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    commitOrder(next);
  };

  const moveByOffset = (id: string, offset: -1 | 1) => {
    const idx = activeOrder.indexOf(id);
    const targetIdx = idx + offset;
    if (idx === -1 || targetIdx < 0 || targetIdx >= activeOrder.length) return;
    const next = [...activeOrder];
    const [moved] = next.splice(idx, 1);
    next.splice(targetIdx, 0, moved);
    commitOrder(next);
  };

  const shown = columns.filter((c) => visibility[c.id] !== false).length;
  const triggerText = labels.selectedCount ? labels.selectedCount(shown) : `${shown} ${labels.button}`;

  return (
    <div ref={containerRef} className={cn("relative inline-block min-w-44", className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          "flex h-control-md w-full items-center justify-between gap-2 rounded-card border bg-surface px-3 font-sans text-sm font-medium text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
          isOpen ? "border-brand ring-2 ring-brand/20" : "border-border hover:border-border-strong",
        )}
      >
        <span className="truncate">{triggerText}</span>
        <ChevronDown
          className={cn("size-4 shrink-0 text-muted-foreground transition-transform duration-200", isOpen && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {isOpen ? (
        <div
          role="menu"
          className="absolute right-0 z-dropdown mt-2 max-h-[400px] min-w-[280px] overflow-y-auto rounded-card border border-border bg-surface text-foreground shadow-lg"
        >
          {orderedColumns.map((c, index) => {
            const on = visibility[c.id] !== false;
            const isDragging = draggedId === c.id;
            const isDragOver = dragOverId === c.id && draggedId !== c.id;

            return (
              <div
                key={c.id}
                draggable
                onDragStart={(e) => {
                  setDraggedId(c.id);
                  e.dataTransfer.effectAllowed = "move";
                  e.dataTransfer.setData("text/plain", c.id);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                  if (dragOverId !== c.id) setDragOverId(c.id);
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  const sourceId = draggedId || e.dataTransfer.getData("text/plain");
                  if (sourceId) moveItem(sourceId, c.id);
                  setDraggedId(null);
                  setDragOverId(null);
                }}
                onDragEnd={() => {
                  setDraggedId(null);
                  setDragOverId(null);
                }}
                className={cn(
                  "flex items-stretch transition-opacity",
                  index !== 0 && "border-t border-border/60",
                  isDragging && "opacity-50",
                  isDragOver && "bg-brand/10",
                )}
              >
                <button
                  type="button"
                  role="menuitemcheckbox"
                  aria-checked={on}
                  disabled={c.locked}
                  onClick={() => {
                    if (!c.locked) onChange({ ...visibility, [c.id]: !on });
                  }}
                  className={cn(
                    "flex flex-1 items-center px-4 py-3 text-left text-sm transition-colors select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand",
                    on
                      ? "border-l-2 border-l-brand bg-brand/5 font-medium text-brand"
                      : "text-foreground hover:bg-surface-muted",
                    c.locked && "cursor-default",
                  )}
                >
                  <span
                    className={cn(
                      "mr-3 inline-flex size-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors",
                      on ? "border-brand bg-brand text-white" : "border-border-strong bg-surface",
                    )}
                  >
                    {on ? <Check className="size-3" strokeWidth={3} aria-hidden="true" /> : null}
                  </span>
                  <span className="truncate font-medium">{c.label}</span>
                </button>
                <button
                  type="button"
                  aria-label={`Reorder ${c.label}`}
                  title="Drag or use Up/Down arrows to reorder"
                  onKeyDown={(e) => {
                    if (e.key === "ArrowUp") {
                      e.preventDefault();
                      moveByOffset(c.id, -1);
                    } else if (e.key === "ArrowDown") {
                      e.preventDefault();
                      moveByOffset(c.id, 1);
                    }
                  }}
                  className="flex cursor-grab items-center justify-center px-2.5 text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
                >
                  <Grip className="size-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            );
          })}

          <div className="border-t border-border p-1.5">
            <button
              type="button"
              onClick={() => {
                onChange({});
                commitOrder(columns.map((c) => c.id));
              }}
              className="w-full rounded-control px-3 py-1.5 text-left text-sm text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
            >
              {labels.reset}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Column visibility and order that survive reloads. `storageKey` must be unique per table
 * (e.g. "coi-register.columns"). Falls back to in-memory when storage is blocked.
 * The setters accept a value or an updater, so pass them straight to `DataTable`
 * (`onColumnVisibilityChange` / `onColumnOrderChange`) and `ColumnVisibilityMenu`.
 */
export function useColumnVisibility(storageKey: string, initial: Record<string, boolean> = {}, initialOrder: string[] = []) {
  const [visibility, setVisibility] = React.useState<Record<string, boolean>>(initial);
  const [order, setOrder] = React.useState<string[]>(initialOrder);
  const visibilityRef = React.useRef(visibility);
  visibilityRef.current = visibility;
  const orderRef = React.useRef(order);
  orderRef.current = order;

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) setVisibility(JSON.parse(raw) as Record<string, boolean>);
      const rawOrder = window.localStorage.getItem(`${storageKey}.order`);
      if (rawOrder) setOrder(JSON.parse(rawOrder) as string[]);
    } catch {
      /* storage unavailable */
    }
  }, [storageKey]);

  // Setters accept a plain value or a TanStack-style updater, so they plug straight
  // into DataTable's onColumnVisibilityChange / onColumnOrderChange (OnChangeFn).
  const update = React.useCallback(
    (next: Record<string, boolean> | ((old: Record<string, boolean>) => Record<string, boolean>)) => {
      const value = typeof next === "function" ? next(visibilityRef.current) : next;
      visibilityRef.current = value;
      setVisibility(value);
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(value));
      } catch {
        /* storage unavailable */
      }
    },
    [storageKey],
  );

  const updateOrder = React.useCallback(
    (nextOrder: string[] | ((old: string[]) => string[])) => {
      const value = typeof nextOrder === "function" ? nextOrder(orderRef.current) : nextOrder;
      orderRef.current = value;
      setOrder(value);
      try {
        window.localStorage.setItem(`${storageKey}.order`, JSON.stringify(value));
      } catch {
        /* storage unavailable */
      }
    },
    [storageKey],
  );

  return [visibility, update, order, updateOrder] as const;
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

  const navBtn = "h-control-sm w-control-sm border-border bg-table-header p-0 text-sm font-normal text-muted-foreground hover:bg-surface-muted hover:text-foreground [&_svg]:size-4";
  const pageBtn = "h-control-sm w-control-sm min-w-control-sm px-0 text-sm font-normal tabular-nums";

  return (
    <div className={cn("flex flex-wrap items-center justify-between gap-3 font-sans text-sm text-muted-foreground", className)}>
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
              <span key={`ellipsis-${index}`} className="inline-flex h-control-sm min-w-6 items-center justify-center text-sm text-muted-foreground select-none">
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
                  Number(p) >= 10 && "w-auto px-2",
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
            className="h-control-sm w-16 rounded-control border border-border bg-surface px-2 text-center font-sans text-sm font-normal tabular-nums text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:bg-table-header"
          />
          <Button type="submit" variant="primary" size="sm" className="h-control-sm px-4 text-sm font-normal">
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
          className="h-control-sm w-28 border-border bg-surface text-sm font-normal dark:bg-table-header"
        />
      </div>
    </div>
  );
}
