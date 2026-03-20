import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../auth/AuthProvider'
import Panel from '../components/ui/Panel'
import Spinner from '../components/ui/Spinner'
import Alert from '../components/ui/Alert'
import DataTable from '../components/ui/DataTable'
import {
  addItem,
  getAllItems,
  updateQuantity,
  deleteItem
} from '../services/inventoryService'

export default function Inventory() {
  const { user } = useAuth()
  const canDelete = user?.role === 'admin'

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [items, setItems] = useState([])

  const [form, setForm] = useState({
    itemName: '',
    quantity: '',
    unit: '',
    status: 'normal'
  })

  const [actionError, setActionError] = useState(null)
  const [editingId, setEditingId] = useState(null)
  const [editQuantity, setEditQuantity] = useState('')
  const [editStatus, setEditStatus] = useState('normal')

  async function refresh() {
    setLoading(true)
    setError(null)
    try {
      const data = await getAllItems()
      setItems(data)
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to load items')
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
      await addItem({
        itemName: form.itemName,
        quantity: Number(form.quantity),
        unit: form.unit,
        status: form.status
      })
      setForm({ itemName: '', quantity: '', unit: '', status: 'normal' })
      await refresh()
    } catch (err) {
      setActionError(err?.response?.data?.message || err?.message || 'Failed to add item')
    }
  }

  async function handleUpdate(e) {
    e.preventDefault()
    if (!editingId) return
    setActionError(null)

    try {
      await updateQuantity(editingId, {
        quantity: Number(editQuantity),
        status: editStatus
      })
      setEditingId(null)
      setEditQuantity('')
      setEditStatus('normal')
      await refresh()
    } catch (err) {
      setActionError(err?.response?.data?.message || err?.message || 'Failed to update quantity')
    }
  }

  async function handleDelete(id) {
    setActionError(null)
    try {
      await deleteItem(id)
      if (editingId === id) setEditingId(null)
      await refresh()
    } catch (err) {
      setActionError(err?.response?.data?.message || err?.message || 'Failed to delete item')
    }
  }

  const columns = useMemo(() => {
    return [
      { key: 'itemName', title: 'Item' },
      { key: 'quantity', title: 'Quantity' },
      { key: 'unit', title: 'Unit' },
      { key: 'status', title: 'Status' },
      {
        key: 'lastUpdated',
        title: 'Last Updated',
        render: (row) => new Date(row.lastUpdated).toLocaleString()
      },
      {
        key: 'actions',
        title: 'Actions',
        render: (row) => {
          const isEditing = editingId === row._id
          if (isEditing) {
            return (
              <form onSubmit={handleUpdate} className="flex items-center gap-2">
                <input
                  className="w-24 rounded-lg border border-gray-300 p-1 text-sm"
                  type="number"
                  value={editQuantity}
                  onChange={(e) => setEditQuantity(e.target.value)}
                  required
                  min={0}
                />
                <select
                  className="w-28 rounded-lg border border-gray-300 p-1 text-sm"
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                >
                  <option value="low">low</option>
                  <option value="normal">normal</option>
                </select>
                <button className="rounded-lg bg-blue-600 px-3 py-1 text-white text-sm" type="submit">
                  Save
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-gray-200 bg-white px-3 py-1 text-sm text-gray-700"
                  onClick={() => setEditingId(null)}
                >
                  Cancel
                </button>
              </form>
            )
          }

          return (
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="rounded-lg border border-gray-200 bg-white px-3 py-1 text-sm text-gray-700 hover:bg-gray-50"
                onClick={() => {
                  setEditingId(row._id)
                  setEditQuantity(row.quantity)
                  setEditStatus(row.status)
                  setActionError(null)
                }}
              >
                Update
              </button>

              {canDelete ? (
                <button
                  type="button"
                  className="rounded-lg bg-red-600 px-3 py-1 text-white text-sm hover:bg-red-700"
                  onClick={() => handleDelete(row._id)}
                >
                  Delete
                </button>
              ) : (
                <span className="text-xs text-gray-400">Admin only</span>
              )}
            </div>
          )
        }
      }
    ]
  }, [editingId, editQuantity, editStatus, canDelete])

  return (
    <div className="space-y-4">
      <Panel title="Add Inventory Item">
        <form onSubmit={handleAdd} className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm"
            placeholder="Item name"
            value={form.itemName}
            onChange={(e) => setForm((f) => ({ ...f, itemName: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm"
            placeholder="Quantity"
            type="number"
            value={form.quantity}
            onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))}
            required
            min={0}
          />
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm"
            placeholder="Unit (pcs, liters)"
            value={form.unit}
            onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value }))}
            required
          />
          <select
            className="rounded-lg border border-gray-300 p-2 text-sm"
            value={form.status}
            onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
          >
            <option value="low">low</option>
            <option value="normal">normal</option>
          </select>

          <div className="sm:col-span-4">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Add Item
            </button>
          </div>
        </form>

        {actionError && <div className="mt-3"><Alert type="error" message={actionError} /></div>}
      </Panel>

      <Panel
        title="Inventory Items"
        right={loading ? <Spinner label="Loading items..." /> : null}
      >
        {error && <Alert type="error" message={error} />}
        {!loading && !error && (
          <DataTable columns={columns} rows={items} rowKey="_id" />
        )}
      </Panel>
    </div>
  )
}

