import type { Meta, StoryObj } from '@storybook/react-vite'
import { Table } from './Table'
import type { TableColumn } from './Table'
import { Badge } from '../Badge'
import type { BadgeVariant } from '../Badge'

interface Invoice {
  id: string
  customer: string
  plan: string
  amount: number | null
  status: 'Paid' | 'Pending' | 'Overdue'
  note: string
}

const INVOICES: Invoice[] = [
  { id: 'inv_1050', customer: 'Northwind Labs', plan: 'Pro Annual', amount: 169, status: 'Paid', note: 'Renewed automatically on May 12. Receipt sent to billing@northwind.dev.' },
  { id: 'inv_1049', customer: 'Studio Meridian', plan: 'Teams', amount: null, status: 'Pending', note: 'Awaiting custom quote approval.' },
  { id: 'inv_1048', customer: 'Orbit Systems', plan: 'Pro Lifetime', amount: 199, status: 'Paid', note: 'One-time purchase. License key delivered.' },
  { id: 'inv_1047', customer: 'Cascade AI', plan: 'Pro Annual', amount: 169, status: 'Overdue', note: 'Payment failed twice. Next retry in 3 days.' },
  { id: 'inv_1046', customer: 'Fjord Digital', plan: 'Pro Annual', amount: 169, status: 'Paid', note: 'Renewed automatically on May 3.' },
  { id: 'inv_1045', customer: 'Helix Robotics', plan: 'Teams', amount: 480, status: 'Paid', note: 'Five seats.' },
  { id: 'inv_1044', customer: 'Nimbus Co', plan: 'Pro Monthly', amount: 19, status: 'Pending', note: 'Card authorization in progress.' },
  { id: 'inv_1043', customer: 'Quanta Works', plan: 'Pro Annual', amount: 169, status: 'Paid', note: 'Renewed automatically.' },
  { id: 'inv_1042', customer: 'Redwood Media', plan: 'Pro Lifetime', amount: 199, status: 'Overdue', note: 'Invoice sent to accounts payable.' },
  { id: 'inv_1041', customer: 'Sable Interactive', plan: 'Pro Monthly', amount: 19, status: 'Paid', note: 'Monthly renewal.' },
  { id: 'inv_1040', customer: 'Tundra Systems', plan: 'Teams', amount: 960, status: 'Paid', note: 'Ten seats.' },
  { id: 'inv_1039', customer: 'Vertex Labs', plan: 'Pro Annual', amount: 169, status: 'Pending', note: 'PO number requested.' },
]

const STATUS: Record<Invoice['status'], BadgeVariant> = { Paid: 'success', Pending: 'warning', Overdue: 'alert' }

const columns: TableColumn<Invoice>[] = [
  { key: 'customer', header: 'Customer', sortable: true },
  { key: 'plan', header: 'Plan', sortable: true },
  {
    key: 'amount',
    header: 'Amount',
    sortable: true,
    value: (r) => r.amount ?? -1,
    cell: (r) => (r.amount === null ? 'Custom' : `$${r.amount.toFixed(2)}`),
  },
  {
    key: 'status',
    header: 'Status',
    sortable: true,
    cell: (r) => (
      <Badge look="outline" size="xs" variant={STATUS[r.status]} dot>
        {r.status}
      </Badge>
    ),
  },
]

const meta = {
  title: 'Components/Table',
  component: Table<Invoice>,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  decorators: [(Story) => <div className="mx-auto w-full max-w-[760px]"><Story /></div>],
  args: {
    columns,
    rows: INVOICES,
    getRowId: (r) => r.id,
    glitch: true,
  },
} satisfies Meta<typeof Table<Invoice>>

export default meta
type Story = StoryObj<typeof meta>

export const Invoices: Story = {
  args: {
    title: 'Recent invoices',
    description: 'Search, sort, select rows, page through results, and expand a row for the receipt note.',
    searchable: true,
    searchPlaceholder: 'Search invoices',
    selectable: true,
    pageSize: 5,
    renderExpanded: (r) => (
      <>
        <span className="font-mono font-black text-slate-900 dark:text-white">{r.id}.</span> {r.note}
      </>
    ),
  },
}

export const Basic: Story = { args: { title: 'Invoices', rows: INVOICES.slice(0, 4) } }

export const Selectable: Story = { args: { selectable: true, rows: INVOICES.slice(0, 5) } }

export const WithoutGlitch: Story = { args: { ...Invoices.args, glitch: false } }

export const Loading: Story = { args: { title: 'Recent invoices', loading: true, pageSize: 5 } }

export const Empty: Story = { args: { title: 'Recent invoices', rows: [], emptyMessage: '// NO INVOICES YET' } }
