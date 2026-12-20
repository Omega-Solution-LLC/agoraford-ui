import * as class_variance_authority_types from 'class-variance-authority/types';
import * as React$1 from 'react';
import { VariantProps } from 'class-variance-authority';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import * as AvatarPrimitive from '@radix-ui/react-avatar';
import * as TooltipPrimitive from '@radix-ui/react-tooltip';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import * as SeparatorPrimitive from '@radix-ui/react-separator';
import { ColumnDef, VisibilityState, OnChangeFn } from '@tanstack/react-table';
import { DateRange } from 'react-day-picker';
import { ClassValue } from 'clsx';
export { toast } from 'sonner';

declare const buttonVariants: (props?: ({
    variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "link" | null | undefined;
    size?: "sm" | "md" | "lg" | "icon" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface ButtonProps extends React$1.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
    /** Shows a spinner and disables the button. */
    loading?: boolean;
}
declare const Button: React$1.ForwardRefExoticComponent<ButtonProps & React$1.RefAttributes<HTMLButtonElement>>;

interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
    /** Accessible label read by screen readers. */
    label?: string;
    size?: number;
}
declare function Spinner({ label, size, className, ...props }: SpinnerProps): React$1.JSX.Element;

interface FieldProps {
    /** Label text. The library never hard-codes labels; apps pass translated text. */
    label?: React$1.ReactNode;
    /** Optional metadata aligned to the right of the label row (e.g. "Optional", character counter). */
    labelRight?: React$1.ReactNode;
    hint?: React$1.ReactNode;
    /** Concise inline supporting copy below the control (used in settings forms for operational nuance). */
    description?: React$1.ReactNode;
    error?: React$1.ReactNode;
    required?: boolean;
    htmlFor?: string;
    className?: string;
    children: React$1.ReactNode;
}
/** Label (with optional hover help icon and right-aligned metadata), control, and error text. */
declare function Field({ label, labelRight, hint, description, error, required, htmlFor, className, children }: FieldProps): React$1.JSX.Element;

type InputProps = React$1.InputHTMLAttributes<HTMLInputElement>;
declare const Input: React$1.ForwardRefExoticComponent<InputProps & React$1.RefAttributes<HTMLInputElement>>;
type TextareaProps = React$1.TextareaHTMLAttributes<HTMLTextAreaElement>;
declare const Textarea: React$1.ForwardRefExoticComponent<TextareaProps & React$1.RefAttributes<HTMLTextAreaElement>>;

interface PasswordInputProps extends Omit<InputProps, "type"> {
    /** Accessible label for the visibility toggle button. Translated by the app. */
    toggleLabel?: {
        show: string;
        hide: string;
    };
}
/** Password input with a visibility toggle button. */
declare const PasswordInput: React$1.ForwardRefExoticComponent<PasswordInputProps & React$1.RefAttributes<HTMLInputElement>>;

interface SelectOption {
    value: string;
    label: React$1.ReactNode;
    disabled?: boolean;
}
interface SelectProps {
    options: SelectOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    placeholder?: string;
    disabled?: boolean;
    name?: string;
    id?: string;
    invalid?: boolean;
    /** Accessible name when there is no visible label. Translated by the app. */
    "aria-label"?: string;
    className?: string;
}
/** Single-value select on Radix. Labels come from the app (translated). */
declare function Select({ options, placeholder, invalid, className, id, "aria-label": ariaLabel, ...props }: SelectProps): React$1.JSX.Element;

type CheckboxProps = React$1.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>;
declare const Checkbox: React$1.ForwardRefExoticComponent<Omit<CheckboxPrimitive.CheckboxProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

type SwitchProps = React$1.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>;
declare const Switch: React$1.ForwardRefExoticComponent<Omit<SwitchPrimitive.SwitchProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

declare const RadioGroup: React$1.ForwardRefExoticComponent<Omit<RadioGroupPrimitive.RadioGroupProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const RadioGroupItem: React$1.ForwardRefExoticComponent<Omit<RadioGroupPrimitive.RadioGroupItemProps & React$1.RefAttributes<HTMLButtonElement>, "ref"> & React$1.RefAttributes<HTMLButtonElement>>;

declare const badgeVariants: (props?: ({
    tone?: "danger" | "neutral" | "brand" | "success" | "warning" | "info" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface BadgeProps extends React$1.HTMLAttributes<HTMLSpanElement>, VariantProps<typeof badgeVariants> {
}
declare function Badge({ className, tone, ...props }: BadgeProps): React$1.JSX.Element;

type StatusTone = NonNullable<BadgeProps["tone"]>;
interface StatusBadgeProps extends Omit<BadgeProps, "tone"> {
    /** Maps a status to a tone. Apps pass their own mapping; the label is translated text. */
    tone: StatusTone;
    label: React.ReactNode;
}
/** Status pill (for example Open, Closed, Overdue). Text only: no leading dot or icon by default. */
declare function StatusBadge({ tone, label, className, ...props }: StatusBadgeProps): React$1.JSX.Element;

interface AvatarProps extends React$1.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root> {
    src?: string;
    /** Used for the fallback initials and the alt text. */
    name: string;
    size?: "sm" | "md" | "lg";
}
declare function Avatar({ src, name, size, className, ...props }: AvatarProps): React$1.JSX.Element;

declare const iconButtonVariants: (props?: ({
    tone?: "inverse" | "default" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface IconButtonProps extends React$1.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof iconButtonVariants> {
    /** Required: icon-only buttons need an accessible name. Translated by the app. */
    label: string;
}
/** Square icon-only button, 36px, used in the topbar and toolbars. */
declare const IconButton: React$1.ForwardRefExoticComponent<IconButtonProps & React$1.RefAttributes<HTMLButtonElement>>;

declare const TooltipProvider: React$1.FC<TooltipPrimitive.TooltipProviderProps>;
interface TooltipProps {
    content: React$1.ReactNode;
    children: React$1.ReactElement;
    side?: "top" | "right" | "bottom" | "left";
    delayMs?: number;
}
/** Hover and focus hint. Wrap the app once in TooltipProvider. */
declare function Tooltip({ content, children, side, delayMs }: TooltipProps): React$1.JSX.Element;

declare const Dialog: React$1.FC<DialogPrimitive.DialogProps>;
declare const DialogTrigger: React$1.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const DialogClose: React$1.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const DialogContent: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & {
    closeLabel?: string;
} & React$1.RefAttributes<HTMLDivElement>>;
declare function DialogHeader({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
declare function DialogFooter({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
declare const DialogTitle: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogTitleProps & React$1.RefAttributes<HTMLHeadingElement>, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
declare const DialogDescription: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogDescriptionProps & React$1.RefAttributes<HTMLParagraphElement>, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;
/** Confirmation dialog that cannot be dismissed by outside click. Use for destructive actions. */
declare const AlertDialog: React$1.FC<AlertDialogPrimitive.AlertDialogProps>;
declare const AlertDialogTrigger: React$1.ForwardRefExoticComponent<AlertDialogPrimitive.AlertDialogTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const AlertDialogContent: React$1.ForwardRefExoticComponent<Omit<AlertDialogPrimitive.AlertDialogContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const AlertDialogTitle: React$1.ForwardRefExoticComponent<AlertDialogPrimitive.AlertDialogTitleProps & React$1.RefAttributes<HTMLHeadingElement>>;
declare const AlertDialogDescription: React$1.ForwardRefExoticComponent<AlertDialogPrimitive.AlertDialogDescriptionProps & React$1.RefAttributes<HTMLParagraphElement>>;
declare const AlertDialogAction: React$1.ForwardRefExoticComponent<AlertDialogPrimitive.AlertDialogActionProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const AlertDialogCancel: React$1.ForwardRefExoticComponent<AlertDialogPrimitive.AlertDialogCancelProps & React$1.RefAttributes<HTMLButtonElement>>;

declare const Sheet: React$1.FC<DialogPrimitive.DialogProps>;
declare const SheetTrigger: React$1.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const SheetClose: React$1.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React$1.RefAttributes<HTMLButtonElement>>;
interface SheetContentProps extends React$1.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
    side?: "left" | "right";
    closeLabel?: string;
}
/** Side drawer. Used for the mobile navigation drawer and side panels. */
declare const SheetContent: React$1.ForwardRefExoticComponent<SheetContentProps & React$1.RefAttributes<HTMLDivElement>>;

declare const DropdownMenu: React$1.FC<DropdownMenuPrimitive.DropdownMenuProps>;
declare const DropdownMenuTrigger: React$1.ForwardRefExoticComponent<DropdownMenuPrimitive.DropdownMenuTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const DropdownMenuSeparator: React$1.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuSeparatorProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DropdownMenuContent: React$1.ForwardRefExoticComponent<Omit<DropdownMenuPrimitive.DropdownMenuContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
interface DropdownMenuItemProps extends React$1.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> {
    destructive?: boolean;
}
declare const DropdownMenuItem: React$1.ForwardRefExoticComponent<DropdownMenuItemProps & React$1.RefAttributes<HTMLDivElement>>;

declare const Popover: React$1.FC<PopoverPrimitive.PopoverProps>;
declare const PopoverTrigger: React$1.ForwardRefExoticComponent<PopoverPrimitive.PopoverTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const PopoverClose: React$1.ForwardRefExoticComponent<PopoverPrimitive.PopoverCloseProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const PopoverContent: React$1.ForwardRefExoticComponent<Omit<PopoverPrimitive.PopoverContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

type TabsVariant = "underline" | "segmented";
declare const Tabs: React$1.ForwardRefExoticComponent<TabsPrimitive.TabsProps & React$1.RefAttributes<HTMLDivElement>>;
interface TabsListProps extends React$1.ComponentPropsWithoutRef<typeof TabsPrimitive.List> {
    variant?: TabsVariant;
}
declare const TabsList: React$1.ForwardRefExoticComponent<TabsListProps & React$1.RefAttributes<HTMLDivElement>>;
interface TabsTriggerProps extends React$1.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger> {
    icon?: React$1.ReactNode;
    count?: number | string;
}
/** Tab trigger: underline (default) or segmented pill matching the live mojaboard design. */
declare const TabsTrigger: React$1.ForwardRefExoticComponent<TabsTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const TabsContent: React$1.ForwardRefExoticComponent<Omit<TabsPrimitive.TabsContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;

interface SegmentedOption<T extends string> {
    value: T;
    label?: React$1.ReactNode;
    icon?: React$1.ReactNode;
    count?: number;
    ariaLabel?: string;
}
interface SegmentedControlProps<T extends string> {
    options: SegmentedOption<T>[];
    value: T;
    onValueChange: (value: T) => void;
    /** Accessible name for the group. Apps pass translated text. */
    label: string;
    /** "brand" uses solid primary blue for active tab; "subtle" uses muted surface (e.g. view-mode switchers). */
    variant?: "brand" | "subtle";
    size?: "sm" | "md";
    className?: string;
}
/** Rectangular segmented switcher on the control radius token (`rounded-control`). */
declare function SegmentedControl<T extends string>({ options, value, onValueChange, label, variant, size, className, }: SegmentedControlProps<T>): React$1.JSX.Element;

interface TableCardProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** Dims the table card while a background refresh is in flight. */
    busy?: boolean;
}
/** Bordered, rounded surface wrapper for a table (matches live MojaBoard). Pair with TablePagination outside below. */
declare const TableCard: React$1.ForwardRefExoticComponent<TableCardProps & React$1.RefAttributes<HTMLDivElement>>;
interface TableProps extends React$1.TableHTMLAttributes<HTMLTableElement> {
    /** Class applied to the horizontal scroll wrapper. */
    wrapperClassName?: string;
}
/** Table with a horizontal scroll wrapper, so wide tables scroll inside their card on small screens. */
declare const Table: React$1.ForwardRefExoticComponent<TableProps & React$1.RefAttributes<HTMLTableElement>>;
declare const TableHeader: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableSectionElement> & React$1.RefAttributes<HTMLTableSectionElement>>;
declare const TableBody: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableSectionElement> & React$1.RefAttributes<HTMLTableSectionElement>>;
declare const TableFooter: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableSectionElement> & React$1.RefAttributes<HTMLTableSectionElement>>;
declare const TableRow: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableRowElement> & React$1.RefAttributes<HTMLTableRowElement>>;
declare const TableHead: React$1.ForwardRefExoticComponent<React$1.ThHTMLAttributes<HTMLTableCellElement> & React$1.RefAttributes<HTMLTableCellElement>>;
declare const TableCell: React$1.ForwardRefExoticComponent<React$1.TdHTMLAttributes<HTMLTableCellElement> & React$1.RefAttributes<HTMLTableCellElement>>;
declare const TableCaption: React$1.ForwardRefExoticComponent<React$1.HTMLAttributes<HTMLTableCaptionElement> & React$1.RefAttributes<HTMLTableCaptionElement>>;

declare const cardVariants: (props?: ({
    padding?: "sm" | "md" | "none" | "comfortable" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface CardProps extends React$1.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> {
}
/** Surface container. sm = 16px, comfortable = 20px (live dashboard cards), md = 24px. */
declare const Card: React$1.ForwardRefExoticComponent<CardProps & React$1.RefAttributes<HTMLDivElement>>;
declare function CardHeader({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
declare function CardTitle({ className, ...props }: React$1.HTMLAttributes<HTMLHeadingElement>): React$1.JSX.Element;
declare function CardDescription({ className, ...props }: React$1.HTMLAttributes<HTMLParagraphElement>): React$1.JSX.Element;
declare function CardContent({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
declare function CardFooter({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;

declare const Separator: React$1.ForwardRefExoticComponent<Omit<SeparatorPrimitive.SeparatorProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare function Skeleton({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
interface ProgressProps extends React$1.HTMLAttributes<HTMLDivElement> {
    /** 0 to 100. */
    value: number;
    label: string;
}
declare function Progress({ value, label, className, ...props }: ProgressProps): React$1.JSX.Element;

/** Typography roles from the live mojaboard UI. Do not invent sizes in apps. */
declare const textVariants: (props?: ({
    variant?: "title" | "body" | "caption" | "small" | "subtitle" | "control" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface TextProps extends React$1.HTMLAttributes<HTMLElement>, VariantProps<typeof textVariants> {
    as?: keyof React$1.JSX.IntrinsicElements;
}
declare function Text({ variant, as, className, ...props }: TextProps): React$1.JSX.Element;

/** Mount once at the app root. Toasts use the library tokens. */
declare function Toaster(): React$1.JSX.Element;

interface BreadcrumbItem {
    label: React$1.ReactNode;
    href?: string;
    onClick?: () => void;
}
interface BreadcrumbBackAction {
    label: React$1.ReactNode;
    href?: string;
    onClick?: () => void;
}
interface BreadcrumbProps extends React$1.HTMLAttributes<HTMLElement> {
    items: BreadcrumbItem[];
    /** Accessible name for the nav landmark. Apps pass translated text. */
    label: string;
    /** Optional "Back to <Previous Page>" link/button rendered inline after the trail. */
    backAction?: BreadcrumbBackAction;
    /** Link component for router-agnostic rendering, e.g. next/link or react-router Link. */
    renderLink?: (item: BreadcrumbItem, children: React$1.ReactNode) => React$1.ReactNode;
}
declare function Breadcrumb({ items, label, backAction, renderLink, className, ...props }: BreadcrumbProps): React$1.JSX.Element;
interface PaginationProps {
    page: number;
    pageCount: number;
    onPageChange: (page: number) => void;
    /** Translated labels, passed by the app. */
    labels: {
        previous: string;
        next: string;
        pageOf: (page: number, total: number) => string;
    };
    className?: string;
}
/** Previous and next paging with a "page x of y" label. Labels are passed in. */
declare function Pagination({ page, pageCount, onPageChange, labels, className }: PaginationProps): React$1.JSX.Element;
/** Collapsed-overflow marker, for lists that are too long to show. */
declare function Ellipsis({ className }: {
    className?: string;
}): React$1.JSX.Element;

interface DataTableLabels {
    /** Shown when there are no rows. Translated by the app. */
    empty: string;
    /** Read by screen readers on sortable headers. */
    sortAscending: string;
    sortDescending: string;
    /** Accessible name for the header drag handle. Optional; falls back to English. Translated by the app when given. */
    reorderColumn?: string;
}
declare module "@tanstack/react-table" {
    interface ColumnMeta<TData, TValue> {
        /** Pin the column. Use "right" for the Actions column so it never scrolls away. Pinned columns never reorder. */
        sticky?: "left" | "right";
        /** Right-align header and cells (numbers, actions). */
        align?: "right";
        /** Set false to keep this column in place while other headers drag (identity/selection columns). */
        reorderable?: boolean;
    }
}
interface DataTableProps<T> {
    columns: ColumnDef<T, unknown>[];
    data: T[];
    labels: DataTableLabels;
    /** Shows skeleton rows instead of data. */
    loading?: boolean;
    /** Rows shown while loading. */
    loadingRows?: number;
    /** Replaces the empty message, for example an EmptyState node. */
    emptyState?: React$1.ReactNode;
    /** Pagination or other footer content, placed below the table. */
    footer?: React$1.ReactNode;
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
/**
 * Data table on TanStack Table. Sticky header, sortable columns, loading skeleton,
 * empty state, horizontal scroll on narrow screens. Sort state is internal.
 * Column order is internal unless controlled via `columnOrder`; headers drag to
 * reorder by default (`columnReorder={false}` opts out, sticky/locked columns stay put).
 */
declare function DataTable<T>({ columns, data, labels, loading, loadingRows, emptyState, footer, getRowId, columnVisibility, onColumnVisibilityChange, columnOrder, onColumnOrderChange, columnReorder, className, }: DataTableProps<T>): React$1.JSX.Element;

interface RowAction {
    key: string;
    /** Tooltip and menu text. Translated by the app. */
    label: string;
    /** lucide icon element, e.g. <Eye />. */
    icon: React$1.ReactNode;
    onClick: () => void;
    destructive?: boolean;
    disabled?: boolean;
    /** Skip the action when the user lacks permission or the state does not allow it. */
    hidden?: boolean;
}
interface RowActionsProps {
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
declare function RowActions({ actions, maxInline, moreLabel, className }: RowActionsProps): React$1.JSX.Element;
interface ColumnOption {
    id: string;
    label: string;
    /** Cannot be hidden (title column, actions). */
    locked?: boolean;
}
interface ColumnVisibilityMenuProps {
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
declare function ColumnVisibilityMenu({ columns, visibility, onChange, order, onOrderChange, labels, className, }: ColumnVisibilityMenuProps): React$1.JSX.Element;
/**
 * Column visibility and order that survive reloads. `storageKey` must be unique per table
 * (e.g. "coi-register.columns"). Falls back to in-memory when storage is blocked.
 * The setters accept a value or an updater, so pass them straight to `DataTable`
 * (`onColumnVisibilityChange` / `onColumnOrderChange`) and `ColumnVisibilityMenu`.
 */
declare function useColumnVisibility(storageKey: string, initial?: Record<string, boolean>, initialOrder?: string[]): readonly [Record<string, boolean>, (next: Record<string, boolean> | ((old: Record<string, boolean>) => Record<string, boolean>)) => void, string[], (nextOrder: string[] | ((old: string[]) => string[])) => void];
interface TablePaginationProps {
    page: number;
    pageSize: number;
    total: number;
    pageSizeOptions?: number[];
    onPageChange: (page: number) => void;
    onPageSizeChange: (size: number) => void;
    labels: {
        /** e.g. "Showing 1 - 20 of 54 results". */
        showing: (from: number, to: number, total: number) => React$1.ReactNode;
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
/**
 * Footer below a table: range text on the left, numbered pages with ellipses,
 * jump-to-page input + Go button, and per-page select on the right (matches MojaBoard).
 * Every control is 32px tall (`h-control-sm`).
 */
declare function TablePagination({ page, pageSize, total, pageSizeOptions, onPageChange, onPageSizeChange, labels, className, }: TablePaginationProps): React$1.JSX.Element;

interface SearchInputProps extends Omit<React$1.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value"> {
    value: string;
    onValueChange: (value: string) => void;
    /** Accessible label and placeholder, translated by the app. */
    label: string;
    /** Debounce in ms before onValueChange fires. 0 disables debounce. */
    debounceMs?: number;
    clearLabel?: string;
}
/**
 * Search field with a leading icon and clear button. Keeps its own text while the list loads,
 * so typing is never lost (see mojaboard CLAUDE.md rule on search fields).
 */
declare function SearchInput({ value, onValueChange, label, debounceMs, clearLabel, className, ...props }: SearchInputProps): React$1.JSX.Element;
interface FilterBarProps {
    /** Search field, usually a SearchInput. */
    search?: React$1.ReactNode;
    /** Filter controls (Select, SegmentedControl, DatePicker). */
    filters?: React$1.ReactNode;
    /** Right-aligned actions, for example "Add" or view toggles. */
    actions?: React$1.ReactNode;
    /** Shows a "Clear all" button when true. */
    hasActiveFilters?: boolean;
    onClear?: () => void;
    clearLabel?: string;
    className?: string;
}
/** Search, filters, actions and clear-all in one row. Wraps on narrow screens. */
declare function FilterBar({ search, filters, actions, hasActiveFilters, onClear, clearLabel, className }: FilterBarProps): React$1.JSX.Element;

interface EmptyStateProps {
    title: React$1.ReactNode;
    description?: React$1.ReactNode;
    /** Optional icon. Defaults to an inbox icon. */
    icon?: React$1.ReactNode;
    action?: React$1.ReactNode;
    className?: string;
}
/** Shown when a list or section has no items. Text is always passed in, translated. */
declare function EmptyState({ title, description, icon, action, className }: EmptyStateProps): React$1.JSX.Element;
interface ErrorStateProps {
    title: React$1.ReactNode;
    description?: React$1.ReactNode;
    retryLabel?: string;
    onRetry?: () => void;
    className?: string;
}
/** Shown when loading failed. Retry is optional. */
declare function ErrorState({ title, description, retryLabel, onRetry, className }: ErrorStateProps): React$1.JSX.Element;

interface PageHeaderProps {
    title: React$1.ReactNode;
    subtitle?: React$1.ReactNode;
    /** Breadcrumb or back link, rendered above the title. */
    breadcrumb?: React$1.ReactNode;
    /** Right-aligned actions. */
    actions?: React$1.ReactNode;
    className?: string;
}
/** Page title block: title (24px, bold), subtitle (14px), actions stacked below on mobile and right-aligned from `sm`. */
declare function PageHeader({ title, subtitle, breadcrumb, actions, className }: PageHeaderProps): React$1.JSX.Element;
interface FormSectionProps {
    title: React$1.ReactNode;
    description?: React$1.ReactNode;
    children: React$1.ReactNode;
    className?: string;
}
/** Titled group of form fields. Fields inside are spaced 20px apart. */
declare function FormSection({ title, description, children, className }: FormSectionProps): React$1.JSX.Element;
type StatTone = "neutral" | "brand" | "success" | "warning" | "danger" | "info";
interface StatCardProps {
    /** Accent for the live dashboard KPI tiles. Defaults to neutral. */
    tone?: StatTone;
    label: React$1.ReactNode;
    value: React$1.ReactNode;
    /** Small line under the value, e.g. a date range or a delta. */
    hint?: React$1.ReactNode;
    icon?: React$1.ReactNode;
    /** Optional 0–100 circular progress indicator on the right. */
    progress?: number;
    /** Shows a skeleton instead of the value. */
    loading?: boolean;
    className?: string;
}
/** KPI tile: left accent border, icon tile on the left, label and 24px value stacked beside it, hint below a hairline. */
declare function StatCard({ tone, label, value, hint, icon, progress, loading, className }: StatCardProps): React$1.JSX.Element;
interface TimelineItem {
    id: string;
    title: React$1.ReactNode;
    description?: React$1.ReactNode;
    time?: React$1.ReactNode;
}
/** Vertical event list, for status history and activity logs. */
declare function Timeline({ items, className }: {
    items: TimelineItem[];
    className?: string;
}): React$1.JSX.Element;

interface TopbarSearchProps {
    /** Accessible name and placeholder, translated by the app. */
    label: string;
    /** Shortcut hint shown on the right, e.g. "⌘K". */
    shortcut?: string;
    /** Opens a search dialog when set. The field is a button, not an input, so it can open a modal. */
    onOpen?: () => void;
    value?: string;
    onValueChange?: (value: string) => void;
    className?: string;
}
/** Topbar search pill: 36px, 320px wide on desktop, matches the live mojaboard search. */
declare function TopbarSearch({ label, shortcut, onOpen, value, onValueChange, className }: TopbarSearchProps): React$1.JSX.Element;
interface UserMenuProps extends React$1.ButtonHTMLAttributes<HTMLButtonElement> {
    name: string;
    /** Secondary line under the name, e.g. the role. */
    role?: string;
    src?: string;
    /** Opens the user menu. */
    onClick?: React$1.MouseEventHandler<HTMLButtonElement>;
    "aria-label"?: string;
    className?: string;
}
/** Avatar with name and role, as shown at the right of the live topbar. */
declare const UserMenu: React$1.ForwardRefExoticComponent<UserMenuProps & React$1.RefAttributes<HTMLButtonElement>>;
interface LanguageOption {
    code: string;
    label: string;
    short?: string;
}
interface LanguageSwitcherProps {
    options: LanguageOption[];
    value: string;
    onValueChange: (code: string) => void;
    /** Accessible name for the trigger button. */
    label?: string;
    /** "inverse" for the dark topbar/auth surfaces, "default" for light surfaces. */
    tone?: "inverse" | "default";
    className?: string;
}
/** Topbar language switcher button (`EN`) with dropdown menu, matching the live mojaboard header. */
declare function LanguageSwitcher({ options, value, onValueChange, label, tone, className, }: LanguageSwitcherProps): React$1.JSX.Element;
interface NotificationBellButtonProps extends React$1.ButtonHTMLAttributes<HTMLButtonElement> {
    unreadCount?: number;
    /** Accessible name for the button. */
    label?: string;
    tone?: "inverse" | "default";
}
/** Notification bell icon button with top-right unread count badge, matching the live mojaboard header. */
declare const NotificationBellButton: React$1.ForwardRefExoticComponent<NotificationBellButtonProps & React$1.RefAttributes<HTMLButtonElement>>;

interface SectionCardProps extends Omit<React$1.HTMLAttributes<HTMLDivElement>, "title"> {
    title: React$1.ReactNode;
    subtitle?: React$1.ReactNode;
    /** Right-aligned action, e.g. a "View all" link or a button. */
    action?: React$1.ReactNode;
    children: React$1.ReactNode;
}
/** Titled card: bordered header strip on top, action on the right, padded body below. */
declare function SectionCard({ title, subtitle, action, children, className, ...props }: SectionCardProps): React$1.JSX.Element;
type ProgressTone = "brand" | "success" | "warning" | "danger" | "info";
interface ProgressRow {
    id: string;
    label: React$1.ReactNode;
    value: number;
    total: number;
    tone?: ProgressTone;
    /** Right-hand text, e.g. "12 / 40". Defaults to value / total. */
    valueLabel?: React$1.ReactNode;
}
interface ProgressCardProps {
    title: React$1.ReactNode;
    subtitle?: React$1.ReactNode;
    rows: ProgressRow[];
    /** Right-aligned action in the card header, e.g. a drill-down link. */
    action?: React$1.ReactNode;
    /** Shown when there are no rows. Translated by the app. */
    emptyLabel?: React$1.ReactNode;
    className?: string;
}
/** Labelled progress bars inside a SectionCard, for SLA and status breakdowns. */
declare function ProgressCard({ title, subtitle, rows, action, emptyLabel, className }: ProgressCardProps): React$1.JSX.Element;

interface DetailPageProps {
    header: React$1.ReactNode;
    /** Optional banner between the header band and the content. */
    notice?: React$1.ReactNode;
    children: React$1.ReactNode;
    /** Right rail. Omit for a full-width page. */
    aside?: React$1.ReactNode;
    className?: string;
}
declare function DetailPage({ header, notice, children, aside, className }: DetailPageProps): React$1.JSX.Element;
interface DetailHeaderProps {
    title: React$1.ReactNode;
    /** lucide icon, rendered in a soft tile. */
    icon?: React$1.ReactNode;
    /** Status / type badges shown under the title. Keep to two. */
    badges?: React$1.ReactNode;
    /** Right-aligned buttons. Use ghost-on-brand styling from the app only when needed. */
    actions?: React$1.ReactNode;
    /** Back button handler. Omit to hide the back button. */
    onBack?: () => void;
    backLabel?: string;
    className?: string;
}
/** Brand band at the top of every detail page. Title is white, one line. */
declare function DetailHeader({ title, icon, badges, actions, onBack, backLabel, className }: DetailHeaderProps): React$1.JSX.Element;
interface DetailTabItem {
    value: string;
    label: React$1.ReactNode;
    icon?: React$1.ReactNode;
    count?: number | string;
    content: React$1.ReactNode;
}
interface DetailTabsProps {
    items: DetailTabItem[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    className?: string;
}
/** One card, underline tabs, panel padding 24px. Tab bodies are bare content, never nested cards. */
declare function DetailTabs({ items, value, defaultValue, onValueChange, className }: DetailTabsProps): React$1.JSX.Element;
interface DetailCardProps {
    title?: React$1.ReactNode;
    action?: React$1.ReactNode;
    children: React$1.ReactNode;
    className?: string;
}
declare function DetailCard({ title, action, children, className }: DetailCardProps): React$1.JSX.Element;
interface DetailSectionProps {
    title: React$1.ReactNode;
    /** Right-aligned control, e.g. an `Edit` button. */
    action?: React$1.ReactNode;
    children: React$1.ReactNode;
    className?: string;
}
/** Titled block inside a tab body. Sections are separated by gap-6, never boxed. */
declare function DetailSection({ title, action, children, className }: DetailSectionProps): React$1.JSX.Element;
/** Stack of DetailSection blocks. Use as the root of a tab body. */
declare function DetailStack({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
interface DetailGridProps extends React$1.HTMLAttributes<HTMLDListElement> {
    /** Columns at lg. Default 3. */
    columns?: 1 | 2 | 3;
}
declare function DetailGrid({ columns, className, ...props }: DetailGridProps): React$1.JSX.Element;
interface DetailFieldProps {
    label: React$1.ReactNode;
    children?: React$1.ReactNode;
    /** Shown when children is empty. Default em dash. */
    empty?: React$1.ReactNode;
    className?: string;
}
/** Label (small, muted) above value (body, medium). Same on every detail page. */
declare function DetailField({ label, children, empty, className }: DetailFieldProps): React$1.JSX.Element;
interface ContactCardProps {
    /** Role label, e.g. Chair. */
    role: React$1.ReactNode;
    name?: string;
    email?: React$1.ReactNode;
    /** Text when no one holds the role. */
    vacantText?: React$1.ReactNode;
    className?: string;
}
/** Person with role. One bordered tile; use in a 2-column grid. */
declare function ContactCard({ role, name, email, vacantText, className }: ContactCardProps): React$1.JSX.Element;
interface DetailRailProps {
    /** Rail tab title. Default "Actions". Rendered as a single underline tab. */
    title?: React$1.ReactNode;
    children: React$1.ReactNode;
    className?: string;
    /** Pin below the topbar while the main column scrolls. */
    sticky?: boolean;
}
/** Right column card. Children are RailSection blocks separated by hairlines. */
declare function DetailRail({ title, children, className, sticky }: DetailRailProps): React$1.JSX.Element;
interface RailSectionProps {
    title: React$1.ReactNode;
    children: React$1.ReactNode;
    className?: string;
}
/** Uppercase caption label + content. Sections after the first get a hairline above. */
declare function RailSection({ title, children, className }: RailSectionProps): React$1.JSX.Element;
type QuickActionTone = "neutral" | "brand" | "success" | "warning" | "danger" | "info";
interface QuickActionProps extends Omit<React$1.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
    /** lucide icon. */
    icon: React$1.ReactNode;
    title: React$1.ReactNode;
    /** Short hint under the title, one line. */
    hint?: React$1.ReactNode;
    tone?: QuickActionTone;
}
/** Tile with a tinted icon, title and one-line hint. Danger tone for destructive actions. */
declare const QuickAction: React$1.ForwardRefExoticComponent<QuickActionProps & React$1.RefAttributes<HTMLButtonElement>>;
/** 2-column grid of QuickAction tiles (1 column when only one action fits). */
declare function QuickActionGrid({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): React$1.JSX.Element;
interface RailRowProps {
    label: React$1.ReactNode;
    children?: React$1.ReactNode;
    empty?: React$1.ReactNode;
}
/** Label left, value right-aligned. For the rail's Overview block. */
declare function RailRow({ label, children, empty }: RailRowProps): React$1.JSX.Element;
declare function RailRows({ className, ...props }: React$1.HTMLAttributes<HTMLDListElement>): React$1.JSX.Element;

interface DetailSheetProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    /** Entity name. Rendered as the dialog title for screen readers. */
    title: React$1.ReactNode;
    description?: React$1.ReactNode;
    /** lucide icon, rendered in a soft tile. */
    icon?: React$1.ReactNode;
    /** Status / type badges under the title. Keep to two. */
    badges?: React$1.ReactNode;
    /** Header actions, e.g. Edit. Keep to one or two. */
    actions?: React$1.ReactNode;
    /** Underline tabs. When set, `children` is ignored. */
    tabs?: DetailTabItem[];
    tabValue?: string;
    onTabChange?: (value: string) => void;
    /** Body when there are no tabs. */
    children?: React$1.ReactNode;
    /** Right-aligned footer actions. */
    footer?: React$1.ReactNode;
    /** Accessible label for the close button. */
    closeLabel?: string;
    className?: string;
}
declare function DetailSheet({ open, onOpenChange, title, description, icon, badges, actions, tabs, tabValue, onTabChange, children, footer, closeLabel, className, }: DetailSheetProps): React$1.JSX.Element;

interface ReadinessItem {
    id: string;
    label: React$1.ReactNode;
    done: boolean;
    /** One line under the label. */
    hint?: React$1.ReactNode;
}
interface ReadinessChecklistProps {
    items: ReadinessItem[];
    /** Summary above the list, e.g. "2 of 4 complete". Receives the counts; the app owns the copy. */
    summary?: (done: number, total: number) => React$1.ReactNode;
    className?: string;
}
declare function ReadinessChecklist({ items, summary, className }: ReadinessChecklistProps): React$1.JSX.Element;
type CalloutTone = "neutral" | "brand" | "success" | "warning" | "danger";
interface StatusActionCalloutProps {
    tone?: CalloutTone;
    icon?: React$1.ReactNode;
    title: React$1.ReactNode;
    description?: React$1.ReactNode;
    /** One primary button for the single next step. */
    action?: React$1.ReactNode;
    className?: string;
}
/** The single next step for the record, with its CTA. Place first in the rail's Actions block. */
declare function StatusActionCallout({ tone, icon, title, description, action, className }: StatusActionCalloutProps): React$1.JSX.Element;
interface DocumentPreviewFrameProps {
    title: React$1.ReactNode;
    /** Header actions, e.g. Download, Open. */
    actions?: React$1.ReactNode;
    /** The preview (iframe, img, or rendered document). */
    children?: React$1.ReactNode;
    /** Shown when there is no preview. */
    empty?: React$1.ReactNode;
    className?: string;
}
declare function DocumentPreviewFrame({ title, actions, children, empty, className }: DocumentPreviewFrameProps): React$1.JSX.Element;

interface DocumentReaderProps {
    header: React$1.ReactNode;
    notice?: React$1.ReactNode;
    aside?: React$1.ReactNode;
    children: React$1.ReactNode;
    className?: string;
}
declare function DocumentReader({ header, notice, aside, children, className }: DocumentReaderProps): React$1.JSX.Element;

declare const noticeVariants: (props?: ({
    tone?: "danger" | "neutral" | "brand" | "success" | "warning" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface NoticeBannerProps extends VariantProps<typeof noticeVariants> {
    icon?: React$1.ReactNode;
    title: React$1.ReactNode;
    description?: React$1.ReactNode;
    /** Right-aligned action, e.g. a button. */
    action?: React$1.ReactNode;
    className?: string;
}
/** Inline status message with an optional icon tile and action. Used for attestation and deadline notices. */
declare function NoticeBanner({ tone, icon, title, description, action, className }: NoticeBannerProps): React$1.JSX.Element;

interface ActionRowProps {
    /** Icon node, rendered inside a tinted 36px tile. */
    icon?: React$1.ReactNode;
    label: React$1.ReactNode;
    /** One short line under the label, e.g. "All clear". */
    caption?: React$1.ReactNode;
    /** Count shown as a pill on the right. */
    count?: number;
    tone?: StatTone;
    onClick?: () => void;
    /** Accessible name for the whole row. Translated by the app. */
    ariaLabel?: string;
    className?: string;
}
/** Clickable list row for "requires attention" style lists. */
declare function ActionRow({ icon, label, caption, count, tone, onClick, ariaLabel, className }: ActionRowProps): React$1.JSX.Element;

interface ConfirmDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: React$1.ReactNode;
    description?: React$1.ReactNode;
    /** Translated button labels, passed by the app. */
    confirmLabel: string;
    cancelLabel: string;
    /** Use the danger style for destructive actions (delete, revoke). */
    destructive?: boolean;
    onConfirm: () => void;
    /** Shows a loading state on the confirm button while the action runs. */
    loading?: boolean;
}
/** Confirm or cancel before an action. Use for every delete and irreversible step. */
declare function ConfirmDialog({ open, onOpenChange, title, description, confirmLabel, cancelLabel, destructive, onConfirm, loading, }: ConfirmDialogProps): React$1.JSX.Element;

interface DatePickerProps {
    value?: Date;
    onValueChange: (date: Date | undefined) => void;
    placeholder: string;
    /** Date format for display, from date-fns. */
    displayFormat?: string;
    disabled?: boolean;
    id?: string;
    className?: string;
}
/** Single date picker on react-day-picker. Replaces antd DatePicker. */
declare function DatePicker({ value, onValueChange, placeholder, displayFormat, disabled, id, className }: DatePickerProps): React$1.JSX.Element;
interface DateRangePickerProps {
    value?: DateRange;
    onValueChange: (range: DateRange | undefined) => void;
    placeholder: string;
    displayFormat?: string;
    disabled?: boolean;
    className?: string;
}
/** Date range picker. Replaces the antd RangePicker use in filters. */
declare function DateRangePicker({ value, onValueChange, placeholder, displayFormat, disabled, className }: DateRangePickerProps): React$1.JSX.Element;
interface FileUploadProps {
    onFilesSelected: (files: File[]) => void;
    /** Text shown in the drop area. Translated by the app. */
    label: string;
    /** Hint under the label, e.g. accepted types and max size. */
    hint?: string;
    accept?: string;
    multiple?: boolean;
    disabled?: boolean;
    className?: string;
}
/** Click-or-drop file area. Validation and upload stay in the app. */
declare function FileUpload({ onFilesSelected, label, hint, accept, multiple, disabled, className }: FileUploadProps): React$1.JSX.Element;
interface StepWizardStep {
    id: string;
    label: string;
    icon?: React$1.ReactNode;
}
interface StepperProps {
    steps: StepWizardStep[];
    /** Index of the active step, 0-based. */
    current: number;
    /** Optional step click handler for completed/accessible steps. */
    onStepClick?: (index: number) => void;
    /** Accessible label for the step list. */
    label?: string;
    className?: string;
}
/** Horizontal circle stepper matching live mojaboard. */
declare function Stepper({ steps, current, onStepClick, label, className }: StepperProps): React$1.JSX.Element;
interface StepWizardProps {
    steps: StepWizardStep[];
    /** Index of the active step, 0-based. */
    current: number;
    /** Prefix for the step count, e.g. "Step". Translated by the app. */
    stepLabel: string;
    /** Optional card header title (renders the mojaboard blue header band when set). */
    title?: React$1.ReactNode;
    /** Optional subtitle under the header title. */
    subtitle?: React$1.ReactNode;
    /** Optional trailing actions in the header band (e.g. draft status badge). */
    headerActions?: React$1.ReactNode;
    /** Optional back handler rendered on the left of the header band. */
    onBack?: () => void;
    /** Optional step click handler for completed/accessible steps. */
    onStepClick?: (index: number) => void;
    children: React$1.ReactNode;
    className?: string;
}
/** Multi-step wizard card with horizontal circle stepper matching live mojaboard. */
declare function StepWizard({ steps, current, stepLabel, title, subtitle, headerActions, onBack, onStepClick, children, className }: StepWizardProps): React$1.JSX.Element;

interface SearchableSelectProps {
    options: SelectOption[];
    value?: string;
    onValueChange?: (value: string) => void;
    placeholder?: string;
    searchPlaceholder?: string;
    emptyText?: string;
    clearLabel?: string;
    clearable?: boolean;
    disabled?: boolean;
    invalid?: boolean;
    /** Hide search input when total options <= searchThreshold. Defaults to 0 (always show). */
    searchThreshold?: number;
    id?: string;
    "aria-label"?: string;
    className?: string;
}
/**
 * Filterable single-value select built on Popover.
 * Labels and empty text are passed as props so the app owns translations.
 */
declare function SearchableSelect({ options, value, onValueChange, placeholder, searchPlaceholder, emptyText, clearLabel, clearable, disabled, invalid, searchThreshold, id, "aria-label": ariaLabel, className, }: SearchableSelectProps): React$1.JSX.Element;

interface BulkActionBarProps {
    /** Number of selected items. When 0, the bar is hidden. */
    selectedCount: number;
    /** Singular/plural label, e.g. "3 selected". App owns formatting/i18n. */
    selectedLabel?: string;
    /** Clear selection callback. */
    onClear?: () => void;
    clearLabel?: string;
    /** Action buttons rendered on the right. */
    children?: React$1.ReactNode;
    className?: string;
}
/** Floating action bar anchored to the bottom of the viewport for multi-row selection. */
declare function BulkActionBar({ selectedCount, selectedLabel, onClear, clearLabel, children, className, }: BulkActionBarProps): React$1.JSX.Element | null;

interface ViewModeSwitcherOption<T extends string = string> {
    value: T;
    label: string;
    icon: React$1.ReactNode;
}
interface ViewModeSwitcherProps<T extends string = "table" | "cards"> {
    value: T;
    onValueChange: (value: T) => void;
    options?: ViewModeSwitcherOption<T>[];
    label?: string;
    size?: "sm" | "md";
    className?: string;
}
/**
 * Compact view-mode toggle (list/table vs cards/grid) matching MojaBoard's
 * muted track with elevated white active surface.
 */
declare function ViewModeSwitcher<T extends string = "table" | "cards">({ value, onValueChange, options, label, size, className, }: ViewModeSwitcherProps<T>): React$1.JSX.Element;

interface SettingsNavItemProps extends Omit<React$1.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
    /** Section title shown on the first line (e.g. "Company Setting"). */
    title: React$1.ReactNode;
    /** Short one-line description shown on the second line (e.g. "Manage company details"). */
    description?: React$1.ReactNode;
    /** Optional leading 16-18px outline icon (used in Account/Profile rails; omitted in standard org settings). */
    icon?: React$1.ReactNode;
    /** Highlights the card with the MojaBoard pale-green active pill. Also activates when Radix sets `data-state="active"`. */
    active?: boolean;
    "data-state"?: "active" | "inactive";
}
/**
 * Two-line vertical navigation button for `SettingsLayout`.
 * Supports both controlled `active` usage and Radix `<TabsTrigger asChild>`.
 */
declare const SettingsNavItem: React$1.ForwardRefExoticComponent<SettingsNavItemProps & React$1.RefAttributes<HTMLButtonElement>>;
interface SettingsPageHeaderProps {
    title: React$1.ReactNode;
    subtitle?: React$1.ReactNode;
    /** Optional quiet inline badge beside the title (e.g. `<Badge tone="neutral">View only</Badge>`). */
    badge?: React$1.ReactNode;
    /** Optional trailing utility action (rare; primary Save belongs in `SettingsFooter`). */
    actions?: React$1.ReactNode;
    className?: string;
}
/**
 * Right-pane settings title block: 24px title (+ optional inline badge), plain-English subtitle, and hairline divider.
 */
declare function SettingsPageHeader({ title, subtitle, badge, actions, className }: SettingsPageHeaderProps): React$1.JSX.Element;
declare const statusBannerVariants: (props?: ({
    tone?: "danger" | "neutral" | "success" | "warning" | "info" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface SettingsStatusBannerProps extends VariantProps<typeof statusBannerVariants> {
    icon?: React$1.ReactNode;
    title: React$1.ReactNode;
    description?: React$1.ReactNode;
    action?: React$1.ReactNode;
    role?: "status" | "alert";
    className?: string;
}
/**
 * Compact inline callout for settings readiness or policy notices
 * (e.g. "AI is configured. Every AI feature your plan includes is available." or "Two-factor authentication is always on").
 */
declare function SettingsStatusBanner({ tone, icon, title, description, action, role, className, }: SettingsStatusBannerProps): React$1.JSX.Element;
interface SettingsGroupListProps {
    children: React$1.ReactNode;
    className?: string;
}
/** Hairline-divided container for stacked `SettingsSection` blocks and `SettingsFooter`. */
declare function SettingsGroupList({ children, className }: SettingsGroupListProps): React$1.JSX.Element;
interface SettingsSectionProps {
    /** Group heading shown in the left 1/3 annotation column (14px semibold). */
    title: React$1.ReactNode;
    /** Concise 1-2 sentence explanation under the heading in the left 1/3 column. */
    description?: React$1.ReactNode;
    /** Optional supporting link or note under the description in the left 1/3 column. */
    aside?: React$1.ReactNode;
    /** Form fields and switch rows rendered in the right 2/3 column (`gap-5`). */
    children: React$1.ReactNode;
    className?: string;
}
/**
 * Annotated two-column settings group matching live MojaBoard:
 * 1/3 left column (`title` + `description`), 2/3 right column (`gap-5` stacked controls).
 */
declare function SettingsSection({ title, description, aside, children, className }: SettingsSectionProps): React$1.JSX.Element;
interface SettingsSwitchRowProps {
    id?: string;
    /** Optional 20px brand-colored outline icon before the label (e.g. `MonitorCheck`, `MessageSquare`). */
    icon?: React$1.ReactNode;
    label: React$1.ReactNode;
    description?: React$1.ReactNode;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
    disabled?: boolean;
    className?: string;
}
/**
 * Clean full-width boolean toggle row inside `SettingsSection`:
 * optional brand icon + medium label + calm description on the left, `Switch` aligned top-right.
 */
declare function SettingsSwitchRow({ id, icon, label, description, checked, onCheckedChange, disabled, className, }: SettingsSwitchRowProps): React$1.JSX.Element;
interface SettingsFooterProps {
    /** Optional quiet scope note on the left of the footer. */
    note?: React$1.ReactNode;
    /** Right-aligned primary save button (and optional secondary reset/cancel button). */
    children: React$1.ReactNode;
    className?: string;
}
/** Bottom-right save bar placed at the end of a `SettingsGroupList` / settings `<form>`. */
declare function SettingsFooter({ note, children, className }: SettingsFooterProps): React$1.JSX.Element;

interface SidebarNavItem {
    id: string;
    label: string;
    icon?: React$1.ReactNode;
    /** Target path or URL. Apps decide routing; the library only renders. */
    href?: string;
    active?: boolean;
    /** Nested items. The group opens when any child is active. */
    children?: SidebarNavItem[];
    /** Hide the item for users without permission. Apps compute this. */
    hidden?: boolean;
    /** Controlled expansion for a group. Omit to let the group manage its own state. */
    expanded?: boolean;
    /** Called with the next expanded value when a group is toggled. */
    onExpandedChange?: (expanded: boolean) => void;
    /** Count shown as a red pill on the right. Hidden when 0 or missing. */
    badge?: number;
    /** Runs on click, for example to switch a tab. Works with or without href. */
    onSelect?: () => void;
}
/** A labelled group of nav items, e.g. a tier or module area. */
interface SidebarSection {
    id: string;
    label: string;
    items: SidebarNavItem[];
}
interface SidebarProps {
    /** Brand block at the top, e.g. logo and product name. */
    brand?: React$1.ReactNode;
    /** Flat list of items. Ignored when `sections` is given. */
    items?: SidebarNavItem[];
    /** Labelled groups. Each label is shown above its items. */
    sections?: SidebarSection[];
    /** Footer block, for example the logout button. */
    footer?: React$1.ReactNode;
    /** Collapsed to icons only. */
    collapsed?: boolean;
    /**
     * Renders a link. Keeps the library router-agnostic.
     * Default renders a plain anchor. Apps pass next/link or react-router Link.
     */
    renderLink?: (props: LinkProps) => React$1.ReactNode;
    /** Accessible name for the nav landmark. Translated by the app. */
    label: string;
    className?: string;
}
interface LinkProps {
    href: string;
    className: string;
    children: React$1.ReactNode;
    onClick?: () => void;
    title?: string;
    "aria-current"?: "page";
}
/** Dark navy sidebar. Nested groups expand inline. Active item is highlighted. */
declare function Sidebar({ brand, items, sections, footer, collapsed, renderLink, label, className }: SidebarProps): React$1.JSX.Element;

interface TopbarProps {
    /** Left side: menu button on mobile, breadcrumb or title. */
    leading?: React$1.ReactNode;
    /** Right side: search, notifications, user menu. */
    trailing?: React$1.ReactNode;
    className?: string;
}
/** Top bar, 56px tall, dark navy to match the sidebar. */
declare function Topbar({ leading, trailing, className }: TopbarProps): React$1.JSX.Element;
interface AppShellProps {
    sidebar: Omit<SidebarProps, "className">;
    topbar?: React$1.ReactNode;
    /** Breadcrumb + back link bar rendered above the main content card. */
    breadcrumb?: React$1.ReactNode;
    /** Wrap main page content in the MojaBoard white surface card. Defaults to "card". */
    contentSurface?: "card" | "plain";
    /** Label on the mobile menu button. Translated by the app. */
    menuLabel: string;
    children: React$1.ReactNode;
    className?: string;
}
/**
 * Full app layout: fixed sidebar on desktop, drawer on mobile, topbar, scrolling content.
 * Renders an optional breadcrumb bar above a white surface card (`contentSurface="card"`).
 * Routes and data stay in the app; this only places the chrome.
 */
declare function AppShell({ sidebar, topbar, breadcrumb, contentSurface, menuLabel, children, className }: AppShellProps): React$1.JSX.Element;
interface PageContainerProps {
    children: React$1.ReactNode;
    /** Optional breadcrumb + back bar rendered above the content card. */
    breadcrumb?: React$1.ReactNode;
    /** Wrap content in the MojaBoard white surface card. Defaults to "card". */
    surface?: "card" | "plain";
    /** Max width for the content column. */
    width?: "md" | "lg" | "xl" | "full";
    className?: string;
}
/** Content column with optional breadcrumb bar, white surface card, consistent max width, and 24px section gap. */
declare function PageContainer({ children, breadcrumb, surface, width, className }: PageContainerProps): React$1.JSX.Element;
interface AuthLayoutProps {
    /** Brand block shown above the form. */
    brand?: React$1.ReactNode;
    children: React$1.ReactNode;
    className?: string;
}
/** Centered card layout for login, sign-up, password reset and invitation pages. */
declare function AuthLayout({ brand, children, className }: AuthLayoutProps): React$1.JSX.Element;
interface SettingsLayoutProps {
    /** Optional heading rendered above the left section list (e.g. "Settings"). */
    title?: React$1.ReactNode;
    /** Optional subtitle rendered under the heading (e.g. "Manage subscriber settings"). */
    subtitle?: React$1.ReactNode;
    /** Accessible name for the left navigation landmark. */
    navLabel?: string;
    /** Side list of settings sections (typically `SettingsNavItem` nodes). */
    nav: React$1.ReactNode;
    /** Constrain the right pane to `max-w-4xl` for readable forms (default `true`). */
    constrainContent?: boolean;
    children: React$1.ReactNode;
    className?: string;
    contentClassName?: string;
}
/**
 * Two-column settings workspace matching live MojaBoard:
 * 256px sticky left navigation rail with right hairline divider, and a `max-w-4xl` content column on the right.
 * Stacks cleanly on mobile.
 */
declare function SettingsLayout({ title, subtitle, navLabel, nav, constrainContent, children, className, contentClassName, }: SettingsLayoutProps): React$1.JSX.Element;

/** Merge class names, resolving Tailwind conflicts. Use for every component. */
declare function cn(...inputs: ClassValue[]): string;

export { ActionRow, AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger, AppShell, AuthLayout, Avatar, Badge, Breadcrumb, BulkActionBar, Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Checkbox, ColumnVisibilityMenu, ConfirmDialog, ContactCard, DataTable, DatePicker, DateRangePicker, DetailCard, DetailField, DetailGrid, DetailHeader, DetailPage, DetailRail, DetailSection, DetailSheet, DetailStack, DetailTabs, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger, DocumentPreviewFrame, DocumentReader, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger, Ellipsis, EmptyState, ErrorState, Field, FileUpload, FilterBar, FormSection, IconButton, Input, LanguageSwitcher, NoticeBanner, NotificationBellButton, PageContainer, PageHeader, Pagination, PasswordInput, Popover, PopoverClose, PopoverContent, PopoverTrigger, Progress, ProgressCard, QuickAction, QuickActionGrid, RadioGroup, RadioGroupItem, RailRow, RailRows, RailSection, ReadinessChecklist, RowActions, SearchInput, SearchableSelect, SectionCard, SegmentedControl, Select, Separator, SettingsFooter, SettingsGroupList, SettingsLayout, SettingsNavItem, SettingsPageHeader, SettingsSection, SettingsStatusBanner, SettingsSwitchRow, Sheet, SheetClose, SheetContent, SheetTrigger, Sidebar, Skeleton, Spinner, StatCard, StatusActionCallout, StatusBadge, StepWizard, Stepper, Switch, Table, TableBody, TableCaption, TableCard, TableCell, TableFooter, TableHead, TableHeader, TablePagination, TableRow, Tabs, TabsContent, TabsList, TabsTrigger, Text, Textarea, Timeline, Toaster, Tooltip, TooltipProvider, Topbar, TopbarSearch, UserMenu, ViewModeSwitcher, badgeVariants, buttonVariants, cn, textVariants, useColumnVisibility };
export type { ActionRowProps, AppShellProps, AuthLayoutProps, AvatarProps, BadgeProps, BreadcrumbBackAction, BreadcrumbItem, BreadcrumbProps, BulkActionBarProps, ButtonProps, CalloutTone, CardProps, CheckboxProps, ColumnOption, ColumnVisibilityMenuProps, ConfirmDialogProps, ContactCardProps, DataTableLabels, DataTableProps, DatePickerProps, DateRangePickerProps, DetailCardProps, DetailFieldProps, DetailGridProps, DetailHeaderProps, DetailPageProps, DetailRailProps, DetailSectionProps, DetailSheetProps, DetailTabItem, DetailTabsProps, DocumentPreviewFrameProps, DocumentReaderProps, DropdownMenuItemProps, EmptyStateProps, ErrorStateProps, FieldProps, FileUploadProps, FilterBarProps, IconButtonProps, InputProps, LanguageOption, LanguageSwitcherProps, LinkProps, NoticeBannerProps, NotificationBellButtonProps, PageContainerProps, PageHeaderProps, PaginationProps, PasswordInputProps, ProgressCardProps, ProgressProps, ProgressRow, ProgressTone, QuickActionProps, QuickActionTone, RailRowProps, RailSectionProps, ReadinessChecklistProps, ReadinessItem, RowAction, RowActionsProps, SearchInputProps, SearchableSelectProps, SectionCardProps, SegmentedControlProps, SegmentedOption, SelectOption, SelectProps, SettingsFooterProps, SettingsGroupListProps, SettingsLayoutProps, SettingsNavItemProps, SettingsPageHeaderProps, SettingsSectionProps, SettingsStatusBannerProps, SettingsSwitchRowProps, SheetContentProps, SidebarNavItem, SidebarProps, SidebarSection, SpinnerProps, StatCardProps, StatTone, StatusActionCalloutProps, StatusBadgeProps, StatusTone, StepWizardProps, StepWizardStep, StepperProps, SwitchProps, TableCardProps, TablePaginationProps, TableProps, TabsListProps, TabsTriggerProps, TabsVariant, TextProps, TextareaProps, TimelineItem, TooltipProps, TopbarProps, TopbarSearchProps, UserMenuProps, ViewModeSwitcherOption, ViewModeSwitcherProps };
