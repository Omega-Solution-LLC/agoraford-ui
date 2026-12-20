# Changelog

All notable changes to `@agoraford/ui`. Apps pin an exact tag, never a branch.

## 0.13.1

- Fixed: `cn()` now lets standard height/width utilities (`h-auto`, `w-auto`, etc.) override the custom `h-control-*`, `w-control-*`, `h-topbar`, and `w-sidebar` tokens instead of leaving conflicting classes that depend on CSS order.
- Fixed: `PageHeader` stacks actions below the title below `sm` (375px screens) and keeps them right-aligned on the title row from `sm` up, so subtitles are no longer squeezed into a narrow column beside the action buttons. Visual only; no API changes.
- Fixed: `DetailTabs` wraps underline tabs instead of clipping trailing tabs off-screen at narrow widths. Visual only; no API changes.
- Fixed: `NotificationBellButton` unread count badge now sits on the bell button's top-right corner (`-right-1.5 -top-1.5`) instead of overlapping the Bell icon, including multi-digit counts and both tones. Visual only; no API changes.
- Fixed: `StatCard` labels wrap instead of truncating with an ellipsis, so long KPI titles remain legible in narrow columns. Visual only; no API changes.
- Fixed: `Field` help tooltips open below the label row so they cannot cover a dialog title or description. Visual only; no API changes.

## 0.13.0

- Changed: `Stepper` inactive steps now match live MojaBoard `Step` exactly, via new `--ui-step-inactive-{bg,icon,label}` tokens (`#F3F4F6`/`#9CA3AF`/`#6B7280` light, `#212529`/`#9EA3AE` dark; border gray-300 light, border token dark). All step labels are medium weight at body size like MojaBoard (was semibold/small, muted-foreground). Visual only; no API changes.
- Changed: `TableRow` hover background now matches live MojaBoard (foreground at 10% in light, surface-muted `#343A40` in dark; was surface-muted in both). Visual only; no API changes.
- Changed: `Button` outline variant and `ColumnVisibilityMenu` trigger are now regular weight (400) like select triggers, so toolbar controls (Export, Filters, column selector, selects) share one weight. Primary stays semibold. Visual only; no API changes.
- Fixed: `Select` trigger value truncates on one line, left-aligned (`min-w-0 flex-1 truncate`), instead of wrapping to two centered lines and growing the control past `h-control-md`. Full label remains in the dropdown. Visual only; no API changes.
- Fixed: `PageHeader` actions stay pinned to the right at narrow widths (title block is now `flex-1`, so a long subtitle wraps inside it instead of pushing actions below it). Visual only; no API changes.

## 0.12.0

- New: `DataTable` column headers drag to reorder (drop indicator on the target edge, Arrow Left/Right on the grip for keyboard users). Works uncontrolled, or controlled via the existing `columnOrder` / `onColumnOrderChange` (pair with `useColumnVisibility` to persist and stay in sync with `ColumnVisibilityMenu`). Sticky columns and `meta: { reorderable: false }` columns never move; hidden columns keep their relative order. `columnReorder={false}` restores the previous fixed-order behaviour exactly. Sorting clicks unchanged. No breaking API changes.
- New: optional `labels.reorderColumn` on `DataTable` for the drag-handle accessible name (falls back to `Reorder <header> column`).
- Changed: `useColumnVisibility` setters accept a TanStack-style updater-or-value, so they pass straight to `DataTable` `onColumnVisibilityChange` / `onColumnOrderChange`. Existing value-only callers unchanged.

## 0.11.0

Settings pattern family. Minor release; no breaking API changes, but visuals change as noted.

- New: MojaBoard Settings pattern family (`SettingsNavItem`, `SettingsPageHeader`, `SettingsStatusBanner`, `SettingsGroupList`, `SettingsSection`, `SettingsSwitchRow`, `SettingsFooter`) and `--ui-settings-active-{bg,border,text}` tokens (`#DCFCE7` / `#BBF7D0` / `#15803D` in light, emerald dark tint in `.dark`).
- Changed: `SettingsLayout` now renders the 256px sticky left navigation rail with right hairline divider, optional `title`/`subtitle` rail heading, and `max-w-4xl` content column matching live MojaBoard.
- New: `Field` accepts an optional `description` prop for concise inline supporting copy below settings controls.
- New: `DataTable` accepts `columnOrder` / `onColumnOrderChange`; `ColumnVisibilityMenu` supports drag/keyboard reordering and an `N columns selected` trigger (`order`, `onOrderChange`, `labels.selectedCount`).
- Changed: `primary` and `danger` buttons are semibold (600), `outline` is medium (500) (was bold 700).
- Changed: `DetailHeader` has the 8px card radius; `RowActions` icons are muted gray with brand hover.

## 0.10.0

Visual parity with live MojaBoard. No API changes; every app that upgrades will look different.

- New: `--ui-radius-page` (16px) / `rounded-page`. `AppShell` and `PageContainer` content cards use it, with 20px padding.
- Changed: `primary`, `outline` and `danger` buttons are bold (700).
- Changed: the active `Sidebar` item is semibold; items are 38px high.
- Changed: `Table` and `DataTable` are compact: header 12px text with 8px padding, cells `6px 8px`.
- Changed: `StatusBadge` is a 28px borderless pill with 14px text. `Badge` is unchanged.
- Changed: `SearchInput`, and selects inside `FilterBar`, use the 8px card radius.
- Changed: `DetailHeader` has square corners and 24px padding; detail field values are regular weight.
- Fixed: `cn()` now resolves conflicts between the token radius classes (`rounded-control`, `rounded-card`, ...).

## 0.9.0

- New: `TableCard` primitive (`rounded-card border border-border bg-surface overflow-hidden`), matching live MojaBoard table containers even when nested inside an outer page surface card.
- New: `--ui-table-header` / `bg-table-header` design token (`#F8FAFC` light, `#212529` dark) applied to `TableHeader` and `DataTable` `<thead>` so dark-mode table headers match live MojaBoard.
- Changed: `TablePagination` updated to match live MojaBoard pagination: range summary on the left, numbered page buttons with ellipses, jump-to-page input + `Go` button, and `{size}/Page` select on the right (removing `first`/`last` chevron buttons; `labels.first` and `labels.last` kept optional for backwards compatibility).
- `TableRow` includes `group` so sticky cells hover in sync with the row.

## 0.8.2

- Fixed: `DatePicker` and `DateRangePicker` calendars rendered unstyled (cramped grid, no spacing, no selected or today state). Added token-based `classNames` for react-day-picker, shared by both pickers. Visual change for every app that uses them.

## 0.8.1

- New: `Sidebar` collapsed rail shows a flyout panel for nav groups and a tooltip for leaf items. Visual change for apps that collapse the sidebar.
- New: `LinkProps.title` (optional), passed to the rendered link so apps can show a native tooltip.
- Known gap: the flyout uses arbitrary widths (`min-w-[210px]`, tracked in CONTRIBUTING known gaps) and `shadow-lg`.

## 0.8.0

- New: Tailwind v4 entry point `@agoraford/ui/tailwind-v4.css`. It maps the same tokens to v4 theme variables, declares the z-index utilities, sets `dark:` to follow the `.dark` class, and scans `dist/`. The v3 preset is unchanged.
- Fixed: `shadow-card` is defined (`--ui-shadow-card`, preset `boxShadow.card`). `AppShell` and `PageContainer` referenced an undefined class, so content cards had no elevation. Visual change: they now gain a subtle shadow. Values are unverified against live.
- Fixed: `package.json` pointed `main` at a CommonJS build that is never produced. Removed. The package is ESM only, as documented.
- Changed: `Checkbox` radius is written as `rounded-xs` instead of `rounded-[4px]`. Same 4px value.
- New: Vitest suite (`pnpm run test`): v3/v4 token parity, undefined-token check, raw-hex scan, and render tests for core components. Included in `pnpm run check`.
- New: Storybook (`pnpm run storybook`, `pnpm run build-storybook`) with stories for the core components, in light and dark.
- Docs: README rewritten as the entry point. New `docs/GETTING-STARTED.md`, `docs/TOKENS.md`, `docs/PATTERNS.md`, `docs/CONTRIBUTING.md`. `docs/COMPONENTS.md` is the full API reference.
- Dev: added `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/dom`, `storybook` and `@storybook/react-vite`, `vite` and `@types/node`. None is a runtime dependency.

## 0.7.1

- Type scale readability: `--ui-text-body` 13.5px -> 14px, `--ui-text-small` 12.8px -> 12px (matching live MojaBoard 14px/12px hierarchy so field labels and values are clearly distinct).
- `DetailField`: label uses `font-medium` + `text-small` (12px) above `text-body` (14px) value; `DetailGrid` uses `gap-x-6 gap-y-4`.
- `Badge`: status tones (`success`, `warning`, `danger`, `info`) use opaque `color-mix` / `bg-brand-soft` fills so pills stay readable on `DetailHeader` (`bg-brand`) as well as `bg-surface`.

## 0.7.0

- Breaking for visuals only: `StatusBadge` no longer renders a leading dot. Status is text in a pill. Dots are allowed only where they carry meaning (timeline markers, unread or presence indicators, live state) and must not sit inside a badge or tag.
- `DetailPage` documents placement: the header band sits on the canvas (use `surface="plain"` on the app page container) and is never wrapped in a white card.
- Ui-audit skill: detail pages must have one approval/status line at most, no more than two header badges, and one bordered surface per group.

## 0.6.0

- New: `DetailSheet` (right drawer with the detail anatomy: icon, title, description, badges, header actions, underline tabs or body, footer). Replaces hand-built entity drawers.
- New: `ReadinessChecklist` (rail block: done/not-done items, summary text supplied by the app), `StatusActionCallout` (one next step with one CTA), `DocumentPreviewFrame` (framed document preview with header actions).
- New: `DocumentReader` archetype (DetailHeader band, notice, one reading column, optional rail) for policy and document reading pages.
- New: `design-manifest.json` is the machine-readable contract for type roles, radii, control heights and spacing. `scripts/check-manifest.mjs` fails `pnpm run check` when `tokens.css` drifts from it.
- Layout note: `DetailPage` aside split is `lg:grid-cols-3` (2 of 3 columns main, 1 of 3 aside). This is the same ratio as 8/4 of 12; no new variant was added.
- Non-breaking.

## 0.5.1

- `DetailHeader`: dark mode uses a surface band with a border (matches live MojaBoard) instead of staying brand blue; title wraps to two lines instead of truncating; icon tile hidden below `sm`; actions wrap below the title on phones.

## 0.5.0

- New: `RowActions` (icon-only row actions with tooltips, overflow into a kebab menu), `ColumnVisibilityMenu` and `useColumnVisibility` (column chooser, persisted per table in localStorage), `TablePagination` (range text, per-page select, first/prev/next/last, all 32px tall).
- `DataTable`: `columnVisibility` / `onColumnVisibilityChange` props; column `meta.sticky` (`"left" | "right"`) pins a column (use for Actions) and `meta.align: "right"`; skeleton and empty colspan follow visible columns.
- Non-breaking. See ui-audit `component-rules.md` section K2.

## 0.4.0

- New: detail-page pattern from live MojaBoard (`patterns/Detail.tsx`): `DetailPage`, `DetailHeader` (brand band with back, icon tile, title, badges, actions), `DetailTabs` (underline tabs in one card), `DetailCard`, `DetailStack`, `DetailSection`, `DetailGrid`, `DetailField` (label/value), `ContactCard`, `DetailRail`, `RailSection`, `RailRows`, `RailRow`, `QuickAction`, `QuickActionGrid`. The rail is optional; pages without side actions render full width.
- Non-breaking. Apps migrate detail pages by replacing local header, tab, label/value and side-rail markup. See the ui-audit skill, `references/detail-pages.md`.

## 0.3.0

- New: `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`. Plain table primitives with a horizontal scroll wrapper and token-based styling. Use `DataTable` when you need sorting, selection or pagination.

## 0.2.1

- `UserMenu`: forward `ref` and button props (`...props`) so Radix `DropdownMenuTrigger asChild` works natively.
- `Button`: pass `children` directly when `asChild` is true so `Slot` does not receive a sibling `null` node.
- Title role matches live mojaboard: 24px, weight 700, line height 32px, letter spacing -0.025em (was 30px, weight 800, line 36px). `PageHeader` doc comment updated to match. Apps that override title size must drop the override.

## 0.2.0

- Radius scale is now one set of tokens, defined in `tokens.css`: `xs` 4px, `control` 6px, `card` 8px, `panel` 8px, `pill` 9999px. Card and panel were 16px.
- Breaking for apps: the Tailwind preset replaces the default `borderRadius` scale. `rounded-md` is now 6px (control), `rounded-lg`, `rounded-xl`, `rounded-2xl`, `rounded-3xl` are all 8px (card), `rounded`/`rounded-sm` are 4px. `rounded-[5px]` is removed from `ViewModeSwitcher`. Apps must not use raw radius values.
- Open decision: the 0.1.8 entry says `SegmentedControl` matches live mojaboard at 8px, but `control` is 6px. Confirm live radius before changing either.

- `Field` & `Input`: unify label typography (`text-small font-medium`), render `hint` as a hover `CircleHelp` tooltip beside the label, and ensure `font-normal placeholder:font-normal` on inputs and textareas.
- New: `Stepper` horizontal circle stepper extracted from `StepWizard`, and `headerActions` prop on `StepWizard`.
- New: `LanguageSwitcher` and `NotificationBellButton` patterns in `Chrome` matching the live mojaboard topbar (`EN` language selector and bell with top-right unread badge).
- `TabsList` & `TabsTrigger`: default to `variant="segmented"` (MojaBoard pill tabs with `bg-brand text-white` active state and `icon`/`count` support); `variant="underline"` remains available explicitly.
- `SegmentedControl`: add `variant="brand" | "subtle"`, `size="sm" | "md"`, and optional `icon` on options; `subtle` uses `bg-surface-muted` track with elevated `bg-surface shadow-sm` active tab.
- New: `ViewModeSwitcher` pattern for compact list/grid layout toggles matching MojaBoard's muted track + elevated white active surface (`List` and `LayoutGrid` icons).
- New: `PasswordInput` primitive with accessible show/hide toggle using `rounded-control` and `h-control-md`.
- New: `SearchableSelect` pattern built on `Popover` for filterable single-value selection across long option lists.
- New: `BulkActionBar` pattern for floating multi-row selection actions using `bg-sidebar` and `rounded-card` tokens.
- `Sidebar`: match live mojaboard menu item geometry (`mx-2`, `px-3 py-2`, `17px` icons, `font-normal` `13.5px` label, `ChevronRight` group indicator).
- `Breadcrumb`, `AppShell`, `PageContainer`: support inline `backAction` (`Back to <Previous Page>`) with `text-brand` links in `Breadcrumb`, and wrap page content inside the white surface card (`bg-surface rounded-card border border-border p-4 md:p-6 shadow-card`) with breadcrumb bar above it.

## 0.1.9

- New type role `section` (`22px`, weight `700`, line `28px`) for section headings inside long-form pages. Add it as `text-section`. Chapter titles keep `title`.

## 0.1.8

- Tokens: `--ui-weight-control` is now `600`, and dark mode defines `--ui-sidebar-active` (`#343A40`) and `--ui-sidebar-border` (`#383D43`).
- `Sidebar`: enforce `16px` (`size-4`) nav icons and mojaboard submenu hairline indent.
- `Topbar` & `UserMenu`: add bottom hairline border on `Topbar`, `font-medium` name and online status dot on `UserMenu`.
- `SegmentedControl`: rectangular `rounded-control` (`8px`) track and active segment (matching live mojaboard), with optional `count`.
- `Button` & `Tabs`: `font-semibold` labels, `text-small` on `sm` buttons.
- `Card` & `SectionCard`: subtle light-mode card shadow (`shadow-sm dark:shadow-none`) and `SectionCard` bordered header strip (`px-5 py-4 border-b`) + `p-5` body.
- `StatCard`: mojaboard horizontal layout (`border-l-4` tone accent, `36px` icon tile on the left, stacked `label` + `24px` bold `value` beside it, `hint` below a hairline, optional `progress` ring).
- `ActionRow` & `NoticeBanner`: tighter `ActionRow` (`32px` rounded-control icon tile, `py-2.5`), `NoticeBanner` with `40px` tinted icon tile.
- `DataTable` & `StepWizard`: light muted uppercase `DataTable` header (replacing dark navy header), mojaboard card + blue header band + horizontal circle stepper on `StepWizard`.

## 0.1.7

- New: `ActionRow`, a clickable list row with a tinted icon tile, caption and count pill (for attention lists).

## 0.1.6

- Fix: custom text sizes (`text-title`, `text-body`, `text-small`, ...) were dropped by `cn` next to color classes, so headings and labels lost their size. `cn` now knows the library text roles.

## 0.1.5

- `Select` accepts `aria-label` for selects without a visible label.

## 0.1.4

- Font is the system `sans-serif`, as on the live mojaboard (was Poppins, which mojaboard never applied).
- Sidebar has the right-hand border used by the live app.
- `TopbarSearch` is 320px wide from the `sm` breakpoint.
- `StatCard` shows the icon in a tinted 40px tile beside the label, with the value and hint below.

## 0.1.3

- `SidebarNavItem` gains controlled group expansion: `expanded` and `onExpandedChange`. Omit both for the uncontrolled default.

## 0.1.2

- Sidebar, topbar and card values measured from the live mojaboard UI: sidebar 220px, topbar 56px, nav items 36px with 2px gap, active item `#262B3F`, 20px cards with 16px radius.
- Tokens: `--sidebar-active`, `--sidebar-item`, `--sidebar-border`, `--sidebar-width`, `--topbar-height`, `--space-5`.
- `StatCard` gains a `tone` prop (neutral, brand, success, warning, danger, info) and uses the comfortable 20px padding.
- `Card` gains `padding="comfortable"`.
- `Sidebar` items accept `badge` (count pill) and `onSelect` (click handler). `renderLink` receives `onClick`.
- `UserMenu` button has a title.
- New: `IconButton`, `TopbarSearch`, `UserMenu`, `SectionCard`, `ProgressCard`, `NoticeBanner`.
- `Sidebar` accepts labelled `sections` (`SidebarSection`) in place of a flat `items` list.

## 0.1.0

- Tokens in `src/tokens/tokens.css`, the single source of truth for color, type, radius, control height, spacing, z-index and motion. Light and dark.
- Values taken from the live mojaboard UI, except items marked "unverified" in `tokens.css`.
- Tailwind v3 preset in `src/tokens/tailwind-preset.js`, reading only the CSS variables.
- Primitives: Button, Spinner, Field, Input, Textarea, Select, Checkbox, Switch, RadioGroup, Badge, StatusBadge, Avatar, Tooltip, Dialog, AlertDialog, Sheet, DropdownMenu, Popover, Tabs, SegmentedControl, Card, Separator, Skeleton, Progress, Text, Toaster (sonner), Breadcrumb, Pagination, Ellipsis.
- Patterns: DataTable, SearchInput, FilterBar, EmptyState, ErrorState, PageHeader, FormSection, StatCard, Timeline, ConfirmDialog, DatePicker, DateRangePicker, FileUpload, StepWizard.
- Layouts: Sidebar (with nested groups), Topbar, AppShell (desktop sidebar and mobile drawer), PageContainer, AuthLayout, SettingsLayout.
- Build: TypeScript typecheck and tsup ESM + `.d.ts`, with `"use client"` prepended.
- Not yet verified visually against live pages. Storybook and per-component tests are not set up yet.
