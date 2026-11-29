import { Fragment, useMemo, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { Card, CardDescription, CardTitle } from '../Card'
import { Input } from '../Input'
import { Pagination } from '../Pagination'
import { Skeleton } from '../Skeleton'
import { TableCheckbox } from './TableCheckbox'

export type SortDirection = 'asc' | 'desc'
export interface SortState {
  key: string
  direction: SortDirection
}

export interface TableColumn<T> {
  key: string
  header: ReactNode
  /** Custom cell renderer. Defaults to `String(row[key])`. */
  cell?: (row: T) => ReactNode
  /** Raw value used for sorting and search. Defaults to `row[key]`. */
  value?: (row: T) => string | number
  sortable?: boolean
  align?: 'left' | 'right' | 'center'
  className?: string
}

export interface TableProps<T> {
  columns: TableColumn<T>[]
  rows: T[]
  getRowId: (row: T) => string
  title?: ReactNode
  description?: ReactNode
  /** Accessible table name when there's no `title`. */
  caption?: string
  /** Adds a search box that filters across every column's value. */
  searchable?: boolean
  searchPlaceholder?: string
  /** Rows per page — enables the pager and the "Showing X-Y of Z" summary. */
  pageSize?: number
  /** Adds a checkbox column with select-all for the current page. */
  selectable?: boolean
  selectedIds?: string[]
  onSelectionChange?: (ids: string[]) => void
  /** Adds an expand chevron per row; the returned node renders in a full-width row beneath it. */
  renderExpanded?: (row: T) => ReactNode
  loading?: boolean
  emptyMessage?: ReactNode
  /** Rows glitch in (staggered) whenever the visible page changes — sort, search, paging. */
  glitch?: boolean
  className?: string
}

function valueOf<T>(col: TableColumn<T>, row: T): string | number {
  if (col.value) return col.value(row)
  const v = (row as Record<string, unknown>)[col.key]
  return typeof v === 'number' ? v : String(v ?? '')
}

const ALIGN: Record<NonNullable<TableColumn<unknown>['align']>, string> = {
  left: 'text-left',
  right: 'text-right',
  center: 'text-center',
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" aria-hidden="true">
      <path d="M10 3a7 7 0 100 14 7 7 0 000-14zM15 15l6 6" />
    </svg>
  )
}

function SortGlyph({ direction }: { direction?: SortDirection }) {
  return (
    <svg viewBox="0 0 12 14" width="10" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
      <path d="M2 5l4-3 4 3" className={direction === 'asc' ? 'stroke-brand-primary' : 'opacity-40'} />
      <path d="M2 9l4 3 4-3" className={direction === 'desc' ? 'stroke-brand-primary' : 'opacity-40'} />
    </svg>
  )
}

function ChevronGlyph({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true">
      <path d="M5 9l7 7 7-7" />
    </svg>
  )
}

export function Table<T>({
  columns,
  rows,
  getRowId,
  title,
  description,
  caption,
  searchable = false,
  searchPlaceholder = 'Search',
  pageSize,
  selectable = false,
  selectedIds,
  onSelectionChange,
  renderExpanded,
  loading = false,
  emptyMessage = '// NO RECORDS',
  glitch = true,
  className = '',
}: TableProps<T>) {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortState | null>(null)
  const [page, setPage] = useState(1)
  const [innerSelected, setInnerSelected] = useState<string[]>([])
  const [expanded, setExpanded] = useState<string[]>([])

  const selected = selectedIds ?? innerSelected
  const setSelected = (ids: string[]) => {
    if (selectedIds === undefined) setInnerSelected(ids)
    onSelectionChange?.(ids)
  }

  const processed = useMemo(() => {
    const q = query.trim().toLowerCase()
    let out = q ? rows.filter((r) => columns.some((c) => String(valueOf(c, r)).toLowerCase().includes(q))) : rows
    const col = sort && columns.find((c) => c.key === sort.key)
    if (sort && col) {
      const dir = sort.direction === 'asc' ? 1 : -1
      out = [...out].sort((a, b) => {
        const av = valueOf(col, a)
        const bv = valueOf(col, b)
        if (typeof av === 'number' && typeof bv === 'number') return (av - bv) * dir
        return String(av).localeCompare(String(bv), undefined, { numeric: true }) * dir
      })
    }
    return out
  }, [rows, columns, query, sort])

  const totalPages = pageSize ? Math.max(1, Math.ceil(processed.length / pageSize)) : 1
  const currentPage = Math.min(page, totalPages)
  const visible = pageSize ? processed.slice((currentPage - 1) * pageSize, currentPage * pageSize) : processed

  const visibleIds = visible.map(getRowId)
  const selectedOnPage = visibleIds.filter((id) => selected.includes(id))
  const allOnPage = visibleIds.length > 0 && selectedOnPage.length === visibleIds.length

  const toggleAll = () =>
    setSelected(allOnPage ? selected.filter((id) => !visibleIds.includes(id)) : [...new Set([...selected, ...visibleIds])])
  const toggleRow = (id: string) => setSelected(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id])
  const toggleExpanded = (id: string) => setExpanded((e) => (e.includes(id) ? e.filter((x) => x !== id) : [...e, id]))

  const cycleSort = (key: string) =>
    setSort((s) => (s?.key !== key ? { key, direction: 'asc' } : s.direction === 'asc' ? { key, direction: 'desc' } : null))

  const colCount = columns.length + (selectable ? 1 : 0) + (renderExpanded ? 1 : 0)
  const replayKey = `${currentPage}|${sort?.key}|${sort?.direction}|${query}`
  const stagger = (i: number): CSSProperties => ({ '--i': i, '--dir': 1 }) as CSSProperties
  const rowAnim = glitch ? 'animate-sidebar-item [animation-delay:calc(var(--i)*40ms)] motion-reduce:!animate-none' : ''

  return (
    <Card glitch={false} rounded="lg" padding="md" className={className}>
      {(title || description) && (
        <div className="space-y-1">
          {title && <CardTitle size="sm">{title}</CardTitle>}
          {description && <CardDescription>{description}</CardDescription>}
        </div>
      )}

      {(searchable || selected.length > 0) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          {searchable ? (
            <Input
              size="sm"
              type="search"
              aria-label={searchPlaceholder}
              placeholder={searchPlaceholder}
              leftIcon={<SearchIcon />}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setPage(1)
              }}
              containerClassName="w-full max-w-sm"
            />
          ) : (
            <span />
          )}
          {selected.length > 0 && (
            <span className="font-mono text-xs font-black uppercase tracking-wider text-brand-primary">[{selected.length}] selected</span>
          )}
        </div>
      )}

      <div className="overflow-x-auto border-2 border-slate-900 dark:border-white">
        <table className="w-full border-collapse text-sm">
          <caption className="sr-only">{caption ?? (typeof title === 'string' ? title : 'Data table')}</caption>
          <thead>
            <tr className="border-b-2 border-slate-900 bg-slate-50 dark:border-white dark:bg-brand-darkSurfaceSub">
              {selectable && (
                <th scope="col" className="w-12 px-4 py-3">
                  <TableCheckbox
                    aria-label="Select all rows on this page"
                    checked={allOnPage}
                    indeterminate={!allOnPage && selectedOnPage.length > 0}
                    disabled={loading || visible.length === 0}
                    onChange={toggleAll}
                  />
                </th>
              )}
              {renderExpanded && <th scope="col" className="w-10" aria-label="Expand" />}
              {columns.map((c) => {
                const dir = sort?.key === c.key ? sort.direction : undefined
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={dir ? (dir === 'asc' ? 'ascending' : 'descending') : c.sortable ? 'none' : undefined}
                    className={`px-4 py-3 font-mono text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 ${ALIGN[c.align ?? 'left']}`}
                  >
                    {c.sortable ? (
                      <button
                        type="button"
                        onClick={() => cycleSort(c.key)}
                        className={`inline-flex items-center gap-1.5 uppercase transition-colors hover:text-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary ${dir ? 'text-slate-900 dark:text-white' : ''}`}
                      >
                        {c.header}
                        <SortGlyph direction={dir} />
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                )
              })}
            </tr>
          </thead>

          <tbody key={replayKey}>
            {loading ? (
              Array.from({ length: pageSize ?? 5 }, (_, i) => (
                <tr key={i} className="border-b border-slate-200 last:border-0 dark:border-slate-800">
                  <td colSpan={colCount} className="px-4 py-3">
                    <Skeleton variant="laser" rounded="none" className="h-5 w-full" />
                  </td>
                </tr>
              ))
            ) : visible.length === 0 ? (
              <tr>
                <td colSpan={colCount} className="px-4 py-10 text-center font-mono text-xs font-black uppercase tracking-widest text-slate-400">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              visible.map((row, i) => {
                const id = getRowId(row)
                const isSelected = selected.includes(id)
                const isOpen = expanded.includes(id)
                return (
                  <Fragment key={id}>
                    <tr
                      style={stagger(i)}
                      aria-selected={selectable ? isSelected : undefined}
                      className={`border-b border-slate-200 transition-colors last:border-0 dark:border-slate-800 ${rowAnim} ${
                        isSelected ? 'bg-brand-primary/10' : 'hover:bg-slate-50 dark:hover:bg-brand-darkSurfaceSub'
                      }`}
                    >
                      {selectable && (
                        <td className={`w-12 px-4 py-3 ${isSelected ? 'shadow-[inset_4px_0_0_theme(colors.brand.primary)]' : ''}`}>
                          <TableCheckbox aria-label={`Select row ${id}`} checked={isSelected} onChange={() => toggleRow(id)} />
                        </td>
                      )}
                      {renderExpanded && (
                        <td className="w-10 pr-2">
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-label={isOpen ? `Collapse row ${id}` : `Expand row ${id}`}
                            onClick={() => toggleExpanded(id)}
                            className="flex h-7 w-7 items-center justify-center text-slate-500 transition-colors hover:text-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-primary"
                          >
                            <ChevronGlyph open={isOpen} />
                          </button>
                        </td>
                      )}
                      {columns.map((c) => (
                        <td key={c.key} className={`px-4 py-3 font-medium text-slate-900 dark:text-white ${ALIGN[c.align ?? 'left']} ${c.className ?? ''}`}>
                          {c.cell ? c.cell(row) : String(valueOf(c, row))}
                        </td>
                      ))}
                    </tr>
                    {renderExpanded && isOpen && (
                      <tr className="border-b border-slate-200 bg-slate-50 last:border-0 dark:border-slate-800 dark:bg-brand-darkSurfaceSub">
                        <td colSpan={colCount} className="p-0">
                          <div className={`px-5 py-3 text-sm text-slate-600 dark:text-slate-300 ${glitch ? 'animate-navbar-panel motion-reduce:!animate-none' : ''}`}>
                            {renderExpanded(row)}
                          </div>
                        </td>
                      </tr>
                    )}
                  </Fragment>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {pageSize && !loading && processed.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
          totalItems={processed.length}
          pageSize={pageSize}
          glitch={glitch}
          className="!border-0 !bg-transparent !p-0"
        />
      )}
    </Card>
  )
}
