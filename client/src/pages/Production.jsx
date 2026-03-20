import { useEffect, useMemo, useState } from 'react'
import Panel from '../components/ui/Panel'
import Spinner from '../components/ui/Spinner'
import Alert from '../components/ui/Alert'
import DataTable from '../components/ui/DataTable'
import { addProductionRecord, getProduction } from '../services/productionService'

function formatLocalDate(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export default function Production() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const [form, setForm] = useState({
    machineId: '',
    productName: '',
    outputQuantity: '',
    date: '',
    status: 'planned'
  })

  const [actionError, setActionError] = useState(null)
  const [productions, setProductions] = useState([])

  async function refresh() {
    setLoading(true)
    setError(null)
    try {
      const toDate = new Date()
      const fromDate = new Date()
      fromDate.setDate(fromDate.getDate() - 6)

      const from = formatLocalDate(fromDate)
      const to = formatLocalDate(toDate)

      const data = await getProduction({ from, to })
      setProductions(data)
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to load production')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleAdd(e) {
    e.preventDefault()
    setActionError(null)
    try {
      const payload = {
        machineId: form.machineId,
        productName: form.productName,
        outputQuantity: Number(form.outputQuantity),
        status: form.status
      }
      if (form.date) payload.date = form.date

      await addProductionRecord(payload)
      setForm({
        machineId: '',
        productName: '',
        outputQuantity: '',
        date: '',
        status: 'planned'
      })
      await refresh()
    } catch (err) {
      setActionError(err?.response?.data?.message || err?.message || 'Failed to add production record')
    }
  }

  const dailyProduction = useMemo(() => {
    // Aggregate by YYYY-MM-DD.
    const map = {}
    for (const p of productions) {
      const key = new Date(p.date).toISOString().slice(0, 10)
      map[key] = map[key] ? map[key] + p.outputQuantity : p.outputQuantity
    }
    return Object.entries(map)
      .map(([date, totalOutput]) => ({ date, totalOutput }))
      .sort((a, b) => a.date.localeCompare(b.date))
  }, [productions])

  const columns = useMemo(() => {
    return [
      { key: 'date', title: 'Date' },
      {
        key: 'totalOutput',
        title: 'Total Output',
        render: (row) => row.totalOutput
      }
    ]
  }, [])

  return (
    <div className="space-y-4">
      <Panel title="Add Production Entry">
        <form onSubmit={handleAdd} className="grid grid-cols-1 gap-3 sm:grid-cols-5">
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-1"
            placeholder="Machine ID (M-001)"
            value={form.machineId}
            onChange={(e) => setForm((f) => ({ ...f, machineId: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-1"
            placeholder="Product Name"
            value={form.productName}
            onChange={(e) => setForm((f) => ({ ...f, productName: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-1"
            placeholder="Output Quantity"
            type="number"
            min={0}
            value={form.outputQuantity}
            onChange={(e) => setForm((f) => ({ ...f, outputQuantity: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-1"
            type="date"
            value={form.date}
            onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
          />
          <select
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-1"
            value={form.status}
            onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
          >
            <option value="planned">planned</option>
            <option value="in_progress">in_progress</option>
            <option value="completed">completed</option>
          </select>

          <div className="sm:col-span-5">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Add Record
            </button>
          </div>
        </form>
        {actionError && (
          <div className="mt-3">
            <Alert type="error" message={actionError} />
          </div>
        )}
      </Panel>

      <Panel title="Daily Production (Last 7 Days)" right={loading ? <Spinner label="Loading..." /> : null}>
        {error && <Alert type="error" message={error} />}
        {!loading && !error && (
          <DataTable columns={columns} rows={dailyProduction} rowKey="date" />
        )}
        {!loading && !error && dailyProduction.length === 0 && (
          <div className="mt-2 text-sm text-gray-600">No production entries found in the selected range.</div>
        )}
      </Panel>
    </div>
  )
}

