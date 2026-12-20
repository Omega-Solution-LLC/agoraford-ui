import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  AppShell,
  Badge,
  Breadcrumb,
  Button,
  ConfirmDialog,
  DataTable,
  DetailTabs,
  EmptyState,
  Field,
  IconButton,
  Input,
  NotificationBellButton,
  PageHeader,
  SegmentedControl,
  SettingsFooter,
  SettingsGroupList,
  SettingsLayout,
  SettingsNavItem,
  SettingsPageHeader,
  SettingsSection,
  SettingsStatusBanner,
  SettingsSwitchRow,
  StatusBadge,
  TableCard,
  TablePagination,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TooltipProvider,
} from "../index";

afterEach(() => cleanup());

describe("Button", () => {
  it("uses the primary variant and the control radius by default", () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole("button", { name: "Save" });
    expect(button.className).toContain("bg-brand");
    expect(button.className).toContain("rounded-control");
  });

  it("disables itself and shows a spinner while loading", () => {
    render(<Button loading>Save</Button>);
    const button = screen.getByRole("button", { name: /Save/ }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(button.querySelector("svg")).not.toBeNull();
  });

  it("passes click events through", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(onClick).toHaveBeenCalledOnce();
  });
});

describe("IconButton", () => {
  it("uses its required label as the accessible name", () => {
    render(
      <TooltipProvider>
        <IconButton label="Notifications">
          <span />
        </IconButton>
      </TooltipProvider>,
    );
    expect(screen.getByRole("button", { name: "Notifications" })).toBeTruthy();
  });
});

describe("Button class merging", () => {
  it("lets h-auto override the control height token", () => {
    render(<Button className="h-auto">Tall button</Button>);
    const button = screen.getByRole("button", { name: "Tall button" });
    expect(button.className).toContain("h-auto");
    expect(button.className).not.toContain("h-control-md");
  });
});

describe("PageHeader", () => {
  it("stacks actions below the title on mobile and aligns them right from sm", () => {
    const { container } = render(
      <PageHeader title="Conflict of interest register" subtitle="Long subtitle" actions={<button>Export</button>} />,
    );
    const header = container.querySelector("header");
    expect(header?.className).toContain("flex-col");
    expect(header?.className).toContain("sm:flex-row");
    expect(header?.lastElementChild?.className).toContain("flex-wrap");
  });
});

describe("DetailTabs", () => {
  it("wraps tabs at narrow widths instead of clipping them horizontally", () => {
    render(<DetailTabs items={[{ value: "a", label: "Overview", content: "A" }]} />);
    const list = screen.getByRole("tablist");
    expect(list.className).toContain("flex-wrap");
    expect(list.className).not.toContain("min-w-max");
  });
});

describe("Field", () => {
  it("links the label to its control through htmlFor", () => {
    render(
      <Field label="Owner" htmlFor="owner" required>
        <Input id="owner" />
      </Field>,
    );
    expect(screen.getByLabelText(/Owner/)).toBe(document.getElementById("owner"));
  });

  it("shows the error text", () => {
    render(
      <Field label="Owner" error="Required">
        <Input />
      </Field>,
    );
    expect(screen.getByText("Required")).toBeTruthy();
  });
});

describe("Badges", () => {
  it("renders a plain text pill with no status dot", () => {
    const { container } = render(<StatusBadge tone="success" label="Open" />);
    expect(screen.getByText("Open")).toBeTruthy();
    expect(container.querySelector(".size-1\\.5, .size-2")).toBeNull();
  });

  it("maps tone to a token-based text color", () => {
    render(<Badge tone="danger">Overdue</Badge>);
    expect(screen.getByText("Overdue").className).toContain("text-danger");
  });
});

describe("Navigation and tabs", () => {
  it("renders the labelled trail and the back action", () => {
    render(
      <Breadcrumb
        label="Breadcrumb"
        items={[{ label: "Dashboard", href: "/" }, { label: "Matter" }]}
        backAction={{ label: "Back to Dashboard", href: "/" }}
      />,
    );
    expect(screen.getByRole("navigation", { name: "Breadcrumb" })).toBeTruthy();
    expect(screen.getByText("Back to Dashboard")).toBeTruthy();
  });

  it("defaults tabs to the segmented style and switches content", () => {
    render(
      <Tabs defaultValue="a">
        <TabsList>
          <TabsTrigger value="a">Alpha</TabsTrigger>
          <TabsTrigger value="b">Beta</TabsTrigger>
        </TabsList>
        <TabsContent value="a">First body</TabsContent>
        <TabsContent value="b">Second body</TabsContent>
      </Tabs>,
    );
    expect(screen.getByRole("tablist").className).toContain("rounded-control");
    fireEvent.mouseDown(screen.getByRole("tab", { name: "Beta" }));
    fireEvent.click(screen.getByRole("tab", { name: "Beta" }));
    expect(screen.getByText("Second body")).toBeTruthy();
  });

  it("renders a labelled segmented control", () => {
    render(
      <SegmentedControl
        label="Status"
        value="all"
        onValueChange={() => {}}
        options={[
          { value: "all", label: "All", count: 7 },
          { value: "open", label: "Open" },
        ]}
      />,
    );
    expect(screen.getByRole("radiogroup", { name: "Status" })).toBeTruthy();
  });
});

describe("DataTable and states", () => {
  it("shows the translated empty label when there are no rows", () => {
    render(
      <DataTable
        columns={[{ accessorKey: "name", header: "Name" }]}
        data={[]}
        labels={{ empty: "No matters", sortAscending: "Sort ascending", sortDescending: "Sort descending" }}
      />,
    );
    expect(screen.getByText("No matters")).toBeTruthy();
  });

  it("uses the empty state node when one is given", () => {
    render(
      <DataTable
        columns={[{ accessorKey: "name", header: "Name" }]}
        data={[]}
        labels={{ empty: "No matters", sortAscending: "a", sortDescending: "d" }}
        emptyState={<EmptyState title="Nothing yet" />}
      />,
    );
    expect(screen.getByText("Nothing yet")).toBeTruthy();
  });

  describe("column reorder", () => {
    const labels = { empty: "No matters", sortAscending: "Sort ascending", sortDescending: "Sort descending" };
    const reorderColumns = [
      { accessorKey: "name", header: "Name" },
      { accessorKey: "status", header: "Status" },
      { accessorKey: "amount", header: "Amount" },
      { id: "actions", header: "Actions", enableSorting: false, meta: { sticky: "right" as const }, cell: () => "row actions" },
    ];
    const reorderData = [{ name: "Harbour lease", status: "Open", amount: 12000 }];
    const headerTexts = () => [...document.querySelectorAll("thead th")].map((th) => th.textContent?.trim());
    const headerCell = (text: string) => [...document.querySelectorAll("thead th")].find((th) => th.textContent?.trim() === text) as HTMLElement;
    const dataTransfer = (sourceId = "name") => ({
      effectAllowed: "",
      dropEffect: "",
      setData: vi.fn(),
      getData: vi.fn(() => sourceId),
    });

    it("dragging a header reorders columns and cells when uncontrolled", () => {
      const onColumnOrderChange = vi.fn();
      render(<DataTable columns={reorderColumns} data={reorderData} labels={labels} onColumnOrderChange={onColumnOrderChange} />);
      expect(headerTexts()).toEqual(["Name", "Status", "Amount", "Actions"]);

      fireEvent.dragStart(headerCell("Name"), { dataTransfer: dataTransfer() });
      fireEvent.dragOver(headerCell("Amount"), { dataTransfer: dataTransfer() });
      fireEvent.drop(headerCell("Amount"), { dataTransfer: dataTransfer() });

      expect(onColumnOrderChange).toHaveBeenCalledWith(["status", "amount", "name", "actions"]);
      expect(headerTexts()).toEqual(["Status", "Amount", "Name", "Actions"]);
      expect([...document.querySelectorAll("tbody td")].map((td) => td.textContent)).toEqual(["Open", "12000", "Harbour lease", "row actions"]);
    });

    it("dropping on the left half inserts before the target", () => {
      render(<DataTable columns={reorderColumns} data={reorderData} labels={labels} />);
      const amount = headerCell("Amount");
      amount.getBoundingClientRect = () => ({ left: 0, width: 100, top: 0, bottom: 0, right: 100, height: 0, x: 0, y: 0, toJSON: () => ({}) }) as DOMRect;

      fireEvent.dragStart(headerCell("Name"), { dataTransfer: dataTransfer() });
      fireEvent.drop(amount, { dataTransfer: dataTransfer(), clientX: 10 });

      expect(headerTexts()).toEqual(["Status", "Name", "Amount", "Actions"]);
    });

    it("calls onColumnOrderChange when controlled and leaves rendering to the owner", () => {
      const onColumnOrderChange = vi.fn();
      render(
        <DataTable
          columns={reorderColumns}
          data={reorderData}
          labels={labels}
          columnOrder={["name", "status", "amount", "actions"]}
          onColumnOrderChange={onColumnOrderChange}
        />,
      );

      fireEvent.dragStart(headerCell("Name"), { dataTransfer: dataTransfer() });
      fireEvent.drop(headerCell("Amount"), { dataTransfer: dataTransfer() });

      expect(onColumnOrderChange).toHaveBeenCalledWith(["status", "amount", "name", "actions"]);
      expect(headerTexts()).toEqual(["Name", "Status", "Amount", "Actions"]);
    });

    it("never drags or accepts drops on sticky and meta-locked columns", () => {
      const onColumnOrderChange = vi.fn();
      render(
        <DataTable
          columns={[
            { accessorKey: "name", header: "Name" },
            { accessorKey: "status", header: "Status", meta: { reorderable: false } },
            { accessorKey: "amount", header: "Amount" },
            { id: "actions", header: "Actions", enableSorting: false, meta: { sticky: "right" as const }, cell: () => "row actions" },
          ]}
          data={reorderData}
          labels={labels}
          onColumnOrderChange={onColumnOrderChange}
        />,
      );

      expect(headerCell("Actions").getAttribute("draggable")).toBe("false");
      expect(headerCell("Status").getAttribute("draggable")).toBe("false");
      expect(screen.getAllByRole("button", { name: /Reorder/ })).toHaveLength(2);

      fireEvent.dragStart(headerCell("Name"), { dataTransfer: dataTransfer() });
      fireEvent.drop(headerCell("Actions"), { dataTransfer: dataTransfer() });
      fireEvent.dragStart(headerCell("Name"), { dataTransfer: dataTransfer() });
      fireEvent.drop(headerCell("Status"), { dataTransfer: dataTransfer() });

      expect(onColumnOrderChange).not.toHaveBeenCalled();
      expect(headerTexts()).toEqual(["Name", "Status", "Amount", "Actions"]);
    });

    it("moves a column with ArrowRight on the drag handle, without crossing locked columns", () => {
      render(<DataTable columns={reorderColumns} data={reorderData} labels={labels} />);
      expect(screen.getAllByRole("button", { name: /Reorder/ })).toHaveLength(3);

      fireEvent.keyDown(screen.getByRole("button", { name: "Reorder Name column" }), { key: "ArrowRight" });
      expect(headerTexts()).toEqual(["Status", "Name", "Amount", "Actions"]);

      fireEvent.keyDown(screen.getByRole("button", { name: "Reorder Name column" }), { key: "ArrowRight" });
      expect(headerTexts()).toEqual(["Status", "Amount", "Name", "Actions"]);

      // Last free column: ArrowRight is a no-op and never crosses the sticky Actions column.
      fireEvent.keyDown(screen.getByRole("button", { name: "Reorder Name column" }), { key: "ArrowRight" });
      expect(headerTexts()).toEqual(["Status", "Amount", "Name", "Actions"]);
    });

    it("renders exactly as before when columnReorder is false", () => {
      render(<DataTable columns={reorderColumns} data={reorderData} labels={labels} columnReorder={false} />);
      expect(screen.queryAllByRole("button", { name: /Reorder/ })).toHaveLength(0);
      expect([...document.querySelectorAll("thead th")].every((th) => th.getAttribute("draggable") === "false")).toBe(true);
      expect(headerTexts()).toEqual(["Name", "Status", "Amount", "Actions"]);
    });

    it("still sorts on header click", () => {
      render(<DataTable columns={reorderColumns} data={reorderData} labels={labels} />);
      fireEvent.click(screen.getAllByRole("button", { name: "Sort ascending" })[0]);
      expect(screen.getAllByRole("button", { name: "Sort descending" })).toHaveLength(1);
    });
  });
});

describe("Dialogs and layout", () => {
  it("renders a confirm dialog and calls onConfirm", () => {
    const onConfirm = vi.fn();
    render(
      <ConfirmDialog
        open
        onOpenChange={() => {}}
        title="Delete matter?"
        confirmLabel="Delete"
        cancelLabel="Cancel"
        destructive
        onConfirm={onConfirm}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Delete" }));
    expect(onConfirm).toHaveBeenCalledOnce();
  });

  it("renders page content inside the surface card with a labelled sidebar", () => {
    render(
      <AppShell
        menuLabel="Open menu"
        sidebar={{ label: "Main navigation", items: [{ id: "home", label: "Home", href: "/", active: true }] }}
      >
        <p>Page body</p>
      </AppShell>,
    );
    expect(screen.getByText("Page body").closest(".bg-surface")).not.toBeNull();
    expect(screen.getByRole("navigation", { name: "Main navigation" })).toBeTruthy();
  });

  it("renders TableCard with rounded-card border and TablePagination with MojaBoard controls", () => {
    const onPageChange = vi.fn();
    const onPageSizeChange = vi.fn();
    render(
      <div className="flex flex-col gap-3">
        <TableCard>
          <div>Table body</div>
        </TableCard>
        <TablePagination
          page={1}
          pageSize={10}
          total={65}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
          labels={{
            showing: (from, to, total) => `Showing ${from} - ${to} of ${total} results`,
            perPage: "Per page",
            previous: "Previous page",
            next: "Next page",
            go: "Go",
          }}
        />
      </div>,
    );
    expect(screen.getByText("Showing 1 - 10 of 65 results")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Page 2" })).toBeTruthy();
    expect(screen.getByText("...")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Jump to page"), { target: { value: "4" } });
    fireEvent.click(screen.getByRole("button", { name: "Go" }));
    expect(onPageChange).toHaveBeenCalledWith(4);
    expect(screen.getByRole("combobox", { name: "Per page" })).toBeTruthy();
  });

  it("renders MojaBoard SettingsLayout, green active SettingsNavItem, annotated SettingsSection, and SettingsSwitchRow", () => {
    const onSelect = vi.fn();
    const onToggle = vi.fn();
    render(
      <SettingsLayout
        title="Settings"
        subtitle="Manage subscriber settings"
        navLabel="Settings sections"
        nav={
          <>
            <SettingsNavItem active title="Company setting" description="Manage company details" onClick={onSelect} />
            <SettingsNavItem title="Security settings" description="Manage 2FA and account security" onClick={onSelect} />
          </>
        }
      >
        <SettingsPageHeader title="Company setting" subtitle="Configure organization and platform settings" />
        <SettingsStatusBanner tone="success" title="Configuration active" />
        <SettingsGroupList>
          <SettingsSection title="Organisation identity" description="Printed on documents and emails.">
            <Field label="Company name" htmlFor="company-name" description="Official registered legal name.">
              <Input id="company-name" defaultValue="Acme Corp" />
            </Field>
            <SettingsSwitchRow
              label="Allow trusted devices"
              description="Skip 2FA on recognized browsers."
              checked={true}
              onCheckedChange={onToggle}
            />
          </SettingsSection>
          <SettingsFooter>
            <Button>Save changes</Button>
          </SettingsFooter>
        </SettingsGroupList>
      </SettingsLayout>,
    );

    const activeNav = screen.getByRole("button", { name: /Company setting/i });
    expect(activeNav.className).toContain("bg-settings-active-bg");
    expect(activeNav.getAttribute("aria-current")).toBe("page");
    expect(screen.getByText("Official registered legal name.")).toBeTruthy();
    fireEvent.click(screen.getByRole("switch", { name: "Allow trusted devices" }));
    expect(onToggle).toHaveBeenCalledWith(false);
  });
});

describe("NotificationBellButton", () => {
  it("offsets the unread badge outside the bell icon", () => {
    render(<NotificationBellButton unreadCount={98} />);
    const button = screen.getByRole("button", { name: "Notifications, 98 unread" });
    const badge = button.querySelector("span");
    expect(badge?.textContent).toBe("98");
    expect(badge?.className).toContain("-right-1.5");
    expect(badge?.className).toContain("-top-1.5");
    expect(badge?.className).not.toContain("right-1 ");
  });

  it("caps counts above 99 at 99+", () => {
    render(<NotificationBellButton unreadCount={120} tone="default" />);
    expect(screen.getByRole("button", { name: "Notifications, 120 unread" })).toBeTruthy();
    expect(screen.getByText("99+")).toBeTruthy();
  });
});
