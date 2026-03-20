import { useEffect, useMemo, useState } from 'react'
import Panel from '../components/ui/Panel'
import Spinner from '../components/ui/Spinner'
import Alert from '../components/ui/Alert'
import DataTable from '../components/ui/DataTable'
import { createOrder, getAllOrders, updateOrderStatus } from '../services/salesService'

export default function Sales() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [orders, setOrders] = useState([])

  const [form, setForm] = useState({
    orderId: '',
    clientName: '',
    product: '',
    quantity: '',
    totalAmount: '',
    orderStatus: 'pending'
  })

  const [actionError, setActionError] = useState(null)
  const [statusById, setStatusById] = useState({})

  async function refresh() {
    setLoading(true)
    setError(null)
    try {
      const data = await getAllOrders()
      setOrders(data)
      setStatusById((prev) => {
        const next = { ...prev }
        for (const o of data) {
          if (next[o._id] == null) next[o._id] = o.orderStatus
        }
        return next
      })
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleCreate(e) {
    e.preventDefault()
    setActionError(null)

    try {
      await createOrder({
        orderId: form.orderId,
        clientName: form.clientName,
        product: form.product,
        quantity: Number(form.quantity),
        totalAmount: Number(form.totalAmount),
        orderStatus: form.orderStatus
      })
      setForm({
        orderId: '',
        clientName: '',
        product: '',
        quantity: '',
        totalAmount: '',
        orderStatus: 'pending'
      })
      await refresh()
    } catch (err) {
      setActionError(err?.response?.data?.message || err?.message || 'Failed to create order')
    }
  }

  async function handleUpdateStatus(id) {
    setActionError(null)
    try {
      const newStatus = statusById[id]
      await updateOrderStatus(id, newStatus)
      await refresh()
    } catch (err) {
      setActionError(err?.response?.data?.message || err?.message || 'Failed to update order status')
    }
  }

  const columns = useMemo(() => {
    return [
      { key: 'orderId', title: 'Order ID' },
      { key: 'clientName', title: 'Client' },
      { key: 'product', title: 'Product' },
      { key: 'quantity', title: 'Quantity' },
      {
        key: 'totalAmount',
        title: 'Total Amount',
        render: (row) => row.totalAmount.toLocaleString()
      },
      { key: 'orderStatus', title: 'Status' },
      {
        key: 'createdAt',
        title: 'Created',
        render: (row) => new Date(row.createdAt).toLocaleString()
      },
      {
        key: 'actions',
        title: 'Update',
        render: (row) => (
          <div className="flex items-center gap-2">
            <select
              className="w-40 rounded-lg border border-gray-300 p-1 text-sm"
              value={statusById[row._id] ?? row.orderStatus}
              onChange={(e) => setStatusById((prev) => ({ ...prev, [row._id]: e.target.value }))}
            >
              <option value="pending">pending</option>
              <option value="processing">processing</option>
              <option value="shipped">shipped</option>
              <option value="delivered">delivered</option>
              <option value="cancelled">cancelled</option>
            </select>
            <button
              type="button"
              className="rounded-lg bg-blue-600 px-3 py-1 text-white text-sm hover:bg-blue-700"
              onClick={() => handleUpdateStatus(row._id)}
            >
              Save
            </button>
          </div>
        )
      }
    ]
  }, [statusById])

  return (
    <div className="space-y-4">
      <Panel title="Create Sales Order">
        <form onSubmit={handleCreate} className="grid grid-cols-1 gap-3 sm:grid-cols-6">
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-1"
            placeholder="Order ID"
            value={form.orderId}
            onChange={(e) => setForm((f) => ({ ...f, orderId: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-2"
            placeholder="Client Name"
            value={form.clientName}
            onChange={(e) => setForm((f) => ({ ...f, clientName: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-1"
            placeholder="Product"
            value={form.product}
            onChange={(e) => setForm((f) => ({ ...f, product: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-1"
            type="number"
            min={1}
            placeholder="Quantity"
            value={form.quantity}
            onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-1"
            type="number"
            min={0}
            placeholder="Total Amount"
            value={form.totalAmount}
            onChange={(e) => setForm((f) => ({ ...f, totalAmount: e.target.value }))}
            required
          />
          <select
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-2"
            value={form.orderStatus}
            onChange={(e) => setForm((f) => ({ ...f, orderStatus: e.target.value }))}
          >
            <option value="pending">pending</option>
            <option value="processing">processing</option>
            <option value="shipped">shipped</option>
            <option value="delivered">delivered</option>
            <option value="cancelled">cancelled</option>
          </select>
          <div className="sm:col-span-6">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Create Order
            </button>
          </div>
        </form>

        {actionError && (
          <div className="mt-3">
            <Alert type="error" message={actionError} />
          </div>
        )}
      </Panel>

      <Panel title="Orders">
        {error && <Alert type="error" message={error} />}
        {loading ? (
          <Spinner label="Loading orders..." />
        ) : (
          <DataTable columns={columns} rows={orders} rowKey="_id" />
        )}
      </Panel>
    </div>
  )
}

