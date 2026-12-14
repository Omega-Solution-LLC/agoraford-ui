import * as React from "react";
import {
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
  type VisibilityState,
  type OnChangeFn,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown, Grip } from "lucide-react";
import { cn } from "../lib/cn";
import { Skeleton } from "../primitives/Feedback";

export interface DataTableLabels {
  /** Shown when there are no rows. Translated by the app. */
  empty: string;
  /** Read by screen readers on sortable headers. */
  sortAscending: string;
  sortDescending: string;
  /** Accessible name for the header drag handle. Optional; falls back to English. Translated by the app when given. */
  reorderColumn?: string;
}

declare module "@tanstack/react-table" {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ColumnMeta<TData, TValue> {
    /** Pin the column. Use "right" for the Actions column so it never scrolls away. Pinned columns never reorder. */
    sticky?: "left" | "right";
    /** Right-align header and cells (numbers, actions). */
    align?: "right";
    /** Set false to keep this column in place while other headers drag (identity/selection columns). */
    reorderable?: boolean;
  }
}

export interface DataTableProps<T> {
  columns: ColumnDef<T, unknown>[];
  data: T[];
  labels: DataTableLabels;
  /** Shows skeleton rows instead of data. */
  loading?: boolean;
  /** Rows shown while loading. */
  loadingRows?: number;
  /** Replaces the empty message, for example an EmptyState node. */
  emptyState?: React.ReactNode;
  /** Pagination or other footer content, placed below the table. */
  footer?: React.ReactNode;
  getRowId?: (row: T, index: number) => string;
  /** Controlled column visibility. Pair with ColumnVisibilityMenu + useColumnVisibility. */
  columnVisibility?: VisibilityState;
  onColumnVisibilityChange?: OnChangeFn<VisibilityState>;
  /** Controlled column order (array of column IDs). Pair with `useColumnVisibility` to persist across reloads. */
  columnOrder?: string[];
  onColumnOrderChange?: OnChangeFn<string[]>;
  /**
   * Drag column headers to reorder (and Arrow Left/Right on the drag handle). Default true.
   * Works uncontrolled when `columnOrder` is omitted; set false to pin the defined order.
   * Sticky columns and columns with `meta: { reorderable: false }` never move.
   */
  columnReorder?: boolean;
  className?: string;
}

function cellMeta(meta: { sticky?: "left" | "right"; align?: "right"; reorderable?: boolean } | undefined, kind: "head" | "cell") {
  return cn(
    meta?.align === "right" && "text-right",
    meta?.sticky === "right" && cn("sticky right-0 border-l border-border", kind === "head" ? "z-sticky bg-table-header" : "bg-surface group-hover:bg-surface-muted"),
    meta?.sticky === "left" && cn("sticky left-0 border-r border-border", kind === "head" ? "z-sticky bg-table-header" : "bg-surface group-hover:bg-surface-muted"),
  );
}

type DropPosition = "before" | "after";

/** Move `id` within freeIds to sit before/after `targetId`, then rebuild the full order with locked ids back in their original slots. */
function reorderIds(fullIds: string[], lockedIds: ReadonlySet<string>, id: string, targetId: string, position: DropPosition): string[] | null {
  const freeIds = fullIds.filter((columnId) => !lockedIds.has(columnId));
  const fromIndex = freeIds.indexOf(id);
  const targetIndex = freeIds.indexOf(targetId);
  if (fromIndex === -1 || targetIndex === -1) return null;
  const [moved] = freeIds.splice(fromIndex, 1);
  const insertAt = freeIds.indexOf(targetId) + (position === "after" ? 1 : 0);
  freeIds.splice(insertAt, 0, moved);
  let freeCursor = 0;
  return fullIds.map((columnId) => (lockedIds.has(columnId) ? columnId : freeIds[freeCursor++]));
}

/**
 * Data table on TanStack Table. Sticky header, sortable columns, loading skeleton,
 * empty state, horizontal scroll on narrow screens. Sort state is internal.
 * Column order is internal unless controlled via `columnOrder`; headers drag to
 * reorder by default (`columnReorder={false}` opts out, sticky/locked columns stay put).
 */
export function DataTable<T>({
  columns,
  data,
  labels,
  loading = false,
  loadingRows = 5,
  emptyState,
  footer,
  getRowId,
  columnVisibility,
  onColumnVisibilityChange,
  columnOrder,
  onColumnOrderChange,
  columnReorder = true,
  className,
}: DataTableProps<T>) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [internalColumnOrder, setInternalColumnOrder] = React.useState<string[]>([]);
  const [draggedId, setDraggedId] = React.useState<string | null>(null);
  const [dropTarget, setDropTarget] = React.useState<{ id: string; position: DropPosition } | null>(null);

  const effectiveColumnOrder = columnOrder && columnOrder.length > 0 ? columnOrder : internalColumnOrder;

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      ...(columnVisibility ? { columnVisibility } : {}),
      ...(effectiveColumnOrder.length > 0 ? { columnOrder: effectiveColumnOrder } : {}),
    },
    onSortingChange: setSorting,
    onColumnVisibilityChange,
    onColumnOrderChange,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getRowId,
  });

  const colCount = table.getVisibleLeafColumns().length;
  const rows = table.getRowModel().rows;

  const lockedColumnIds = React.useMemo(() => {
    const locked = new Set<string>();
    for (const column of table.getAllLeafColumns()) {
      if (column.columnDef.meta?.sticky || column.columnDef.meta?.reorderable === false) locked.add(column.id);
    }
    return locked;
  }, [table, columns]);

  const isReorderable = (columnId: string) =>
    columnReorder &&
    table.getHeaderGroups().length <= 1 &&
    !lockedColumnIds.has(columnId) &&
    table.getColumn(columnId)?.columns.length === 0;

  const commitColumnOrder = (next: string[]) => {
    if (!columnOrder || columnOrder.length === 0) setInternalColumnOrder(next);
    onColumnOrderChange?.(next);
  };

  const moveColumn = (sourceId: string, targetId: string, position: DropPosition) => {
    if (sourceId === targetId) return;
    const next = reorderIds(table.getAllLeafColumns().map((c) => c.id), lockedColumnIds, sourceId, targetId, position);
    if (next) commitColumnOrder(next);
  };

  const moveColumnByOffset = (id: string, offset: -1 | 1) => {
    const freeIds = table.getAllLeafColumns().map((c) => c.id).filter((columnId) => !lockedColumnIds.has(columnId));
    const index = freeIds.indexOf(id);
    const targetId = freeIds[index + offset];
    if (index === -1 || !targetId) return;
    moveColumn(id, targetId, offset === 1 ? "after" : "before");
  };

  const clearDragState = () => {
    setDraggedId(null);
    setDropTarget(null);
  };

  const dropPositionFor = (event: React.DragEvent<HTMLTableCellElement>): DropPosition => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return "after";
    return event.clientX > rect.left + rect.width / 2 ? "after" : "before";
  };

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="overflow-x-auto rounded-card border border-border bg-surface">
        <table className="w-full border-collapse font-sans text-body">
          <thead className="sticky top-0 z-sticky border-b border-border bg-table-header text-muted-foreground">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => {
                  const sortable = header.column.getCanSort();
                  const dir = header.column.getIsSorted();
                  const sortLabel = dir === "asc" ? labels.sortDescending : labels.sortAscending;
                  const reorderable = !header.isPlaceholder && isReorderable(header.column.id);
                  const isDropTarget = reorderable && dropTarget?.id === header.column.id && draggedId !== header.column.id;
                  const gripLabel =
                    labels.reorderColumn ??
                    (typeof header.column.columnDef.header === "string" ? `Reorder ${header.column.columnDef.header} column` : "Reorder column");
                  const headerContent = sortable ? (
                    <button
                      type="button"
                      onClick={header.column.getToggleSortingHandler()}
                      aria-label={sortLabel}
                      className="inline-flex items-center gap-1.5 uppercase tracking-wider hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                    >
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {dir === "asc" ? <ArrowUp className="size-3.5" aria-hidden="true" /> : dir === "desc" ? <ArrowDown className="size-3.5" aria-hidden="true" /> : <ArrowUpDown className="size-3.5 opacity-60" aria-hidden="true" />}
                    </button>
                  ) : (
                    flexRender(header.column.columnDef.header, header.getContext())
                  );
                  return (
                    <th
                      key={header.id}
                      draggable={reorderable}
                      onDragStart={
                        reorderable
                          ? (e) => {
                              setDraggedId(header.column.id);
                              e.dataTransfer.effectAllowed = "move";
                              e.dataTransfer.setData("text/plain", header.column.id);
                            }
                          : undefined
                      }
                      onDragOver={
                        reorderable
                          ? (e) => {
                              if (!draggedId) return;
                              e.preventDefault();
                              e.dataTransfer.dropEffect = "move";
                              const position = dropPositionFor(e);
                              if (dropTarget?.id !== header.column.id || dropTarget.position !== position) {
                                setDropTarget({ id: header.column.id, position });
                              }
                            }
                          : undefined
                      }
                      onDragLeave={
                        reorderable
                          ? () => {
                              if (dropTarget?.id === header.column.id) setDropTarget(null);
                            }
                          : undefined
                      }
                      onDrop={
                        reorderable
                          ? (e) => {
                              e.preventDefault();
                              const sourceId = draggedId || e.dataTransfer.getData("text/plain");
                              if (sourceId) moveColumn(sourceId, header.column.id, dropPositionFor(e));
                              clearDragState();
                            }
                          : undefined
                      }
                      onDragEnd={reorderable ? clearDragState : undefined}
                      style={
                        isDropTarget
                          ? { boxShadow: dropTarget.position === "before" ? "inset 2px 0 0 0 rgb(var(--ui-brand))" : "inset -2px 0 0 0 rgb(var(--ui-brand))" }
                          : undefined
                      }
                      className={cn(
                        "whitespace-nowrap p-2 text-left text-small font-semibold uppercase tracking-wider text-muted-foreground",
                        cellMeta(header.column.columnDef.meta, "head"),
                        reorderable && "group/header cursor-grab active:cursor-grabbing",
                        reorderable && draggedId === header.column.id && "opacity-50",
                        isDropTarget && "bg-brand/10",
                      )}
                    >
                      {header.isPlaceholder ? null : reorderable ? (
                        <span className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            aria-label={gripLabel}
                            title={gripLabel}
                            onKeyDown={(e) => {
                              if (e.key === "ArrowLeft") {
                                e.preventDefault();
                                moveColumnByOffset(header.column.id, -1);
                              } else if (e.key === "ArrowRight") {
                                e.preventDefault();
                                moveColumnByOffset(header.column.id, 1);
                              }
                            }}
                            className="inline-flex size-4 shrink-0 cursor-grab items-center justify-center text-muted-foreground opacity-0 transition-opacity hover:text-foreground focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand group-hover/header:opacity-100 group-focus-within/header:opacity-100 active:cursor-grabbing"
                          >
                            <Grip className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
                          </button>
                          {headerContent}
                        </span>
                      ) : (
                        headerContent
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: loadingRows }).map((_, i) => (
                <tr key={`sk-${i}`} className="border-t border-border">
                  {Array.from({ length: colCount }).map((__, j) => (
                    <td key={j} className="px-2 py-1.5">
                      <Skeleton className="h-4 w-full" />
                    </td>
                  ))}
                </tr>
              ))
            ) : rows.length === 0 ? (
              <tr>
                <td colSpan={colCount} className="px-4 py-10 text-center text-muted-foreground">
                  {emptyState ?? labels.empty}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="group border-t border-border hover:bg-surface-muted">
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className={cn("px-2 py-1.5 align-middle text-foreground", cellMeta(cell.column.columnDef.meta, "cell"))}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {footer ? <div>{footer}</div> : null}
    </div>
  );
}
