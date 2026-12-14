import type { Meta, StoryObj } from "@storybook/react-vite";
import type { ColumnDef } from "@tanstack/react-table";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { ColumnVisibilityMenu, DataTable, EmptyState, RowActions, StatusBadge, TablePagination, useColumnVisibility } from "../index";

type Row = { id: string; name: string; status: "open" | "closed"; amount: number };

const rows: Row[] = [
  { id: "1", name: "Harbour lease renewal", status: "open", amount: 12000 },
  { id: "2", name: "Supplier agreement", status: "closed", amount: 4800 },
  { id: "3", name: "Office fit-out", status: "open", amount: 36500 },
];

const columns: ColumnDef<Row, unknown>[] = [
  { accessorKey: "name", header: "Name" },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <StatusBadge
        tone={row.original.status === "open" ? "success" : "neutral"}
        label={row.original.status === "open" ? "Open" : "Closed"}
      />
    ),
  },
  {
    accessorKey: "amount",
    header: "Amount",
    meta: { align: "right" },
    cell: ({ row }) => row.original.amount.toLocaleString("en-US"),
  },
  {
    id: "actions",
    header: "Actions",
    enableSorting: false,
    meta: { sticky: "right", align: "right" },
    cell: () => (
      <RowActions
        moreLabel="More actions"
        actions={[
          { key: "view", label: "View", icon: <Eye />, onClick: () => {} },
          { key: "edit", label: "Edit", icon: <Pencil />, onClick: () => {} },
          { key: "delete", label: "Delete", icon: <Trash2 />, destructive: true, onClick: () => {} },
        ]}
      />
    ),
  },
];

const labels = { empty: "No matters", sortAscending: "Sort ascending", sortDescending: "Sort descending" };

const meta = {
  title: "Patterns/DataTable",
  component: DataTable,
  args: { columns, data: rows, labels },
} satisfies Meta<typeof DataTable<Row>>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Loading: Story = { args: { loading: true, loadingRows: 3 } };

export const Empty: Story = {
  args: {
    data: [],
    emptyState: <EmptyState title="No matters yet" description="Create a matter to get started." />,
  },
};

/** Drag a column header (or use Arrow Left/Right on its grip) to reorder; order persists and stays in sync with the Columns menu. The sticky Actions column never moves. */
function ReorderableTable() {
  const [visibility, setVisibility, order, setOrder] = useColumnVisibility("story.datatable.columns");
  return (
    <div className="flex flex-col gap-3">
      <div className="flex justify-end">
        <ColumnVisibilityMenu
          columns={[
            { id: "name", label: "Name", locked: true },
            { id: "status", label: "Status" },
            { id: "amount", label: "Amount" },
            { id: "actions", label: "Actions", locked: true },
          ]}
          visibility={visibility}
          onChange={setVisibility}
          order={order}
          onOrderChange={setOrder}
          labels={{ button: "Columns", selectedCount: (n) => `${n} columns selected`, reset: "Reset columns" }}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        labels={labels}
        columnVisibility={visibility}
        onColumnVisibilityChange={setVisibility}
        columnOrder={order}
        onColumnOrderChange={setOrder}
      />
    </div>
  );
}

export const ColumnReorder: Story = { render: () => <ReorderableTable /> };

export const WithPagination: Story = {
  args: {
    footer: (
      <TablePagination
        page={1}
        pageSize={20}
        total={54}
        onPageChange={() => {}}
        onPageSizeChange={() => {}}
        labels={{
          showing: (from, to, total) => `Showing ${from} - ${to} of ${total} results`,
          perPage: "Per page",
          previous: "Previous page",
          next: "Next page",
          go: "Go",
        }}
      />
    ),
  },
};
