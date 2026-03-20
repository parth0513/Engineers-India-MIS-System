import { useEffect, useMemo, useState } from 'react'
import Panel from '../components/ui/Panel'
import Spinner from '../components/ui/Spinner'
import Alert from '../components/ui/Alert'
import DataTable from '../components/ui/DataTable'
import { getDashboard } from '../services/dashboardService'
import ProductionBarChart from '../components/charts/ProductionBarChart'
import InventoryStatusPieChart from '../components/charts/InventoryStatusPieChart'
import SalesLineChart from '../components/charts/SalesLineChart'

export default function Dashboard() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [data, setData] = useState(null)

  useEffect(() => {
    let mounted = true
    getDashboard()
      .then((res) => {
        if (!mounted) return
        setData(res)
        setError(null)
      })
      .catch((e) => {
        if (!mounted) return
        setError(
          e?.response?.data?.message ||
            e?.message ||
            'Failed to load dashboard'
        )
        setData(null)
      })
      .finally(() => {
        if (!mounted) return
        setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  const activeOrders = data?.activeOrders || []

  const orderColumns = useMemo(() => {
    return [
      { key: 'orderId', title: 'Order ID' },
      { key: 'clientName', title: 'Client' },
      { key: 'product', title: 'Product' },
      { key: 'quantity', title: 'Qty' },
      {
        key: 'totalAmount',
        title: 'Amount',
        render: (row) => row.totalAmount.toLocaleString()
      },
      { key: 'orderStatus', title: 'Status' }
    ]
  }, [])

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900">Dashboard</h2>

      {/* Metric Cards */}
      {loading && (
        <div className="space-y-3">
          <Spinner label="Loading dashboard..." />
        </div>
      )}
      {!loading && error && <Alert type="error" message={error} />}

      {!loading && !error && data && (
        <>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Panel>
              <div className="text-xs font-medium text-gray-500">Total Inventory</div>
              <div className="mt-2 text-3xl font-semibold text-gray-900">
                {data.totalInventoryCount}
              </div>
            </Panel>

            <Panel>
              <div className="text-xs font-medium text-gray-500">Total Production Today</div>
              <div className="mt-2 text-3xl font-semibold text-gray-900">
                {data.totalProductionToday}
              </div>
            </Panel>

            <Panel>
              <div className="text-xs font-medium text-gray-500">Total Revenue</div>
              <div className="mt-2 text-3xl font-semibold text-gray-900">
                {Number(data.totalSalesRevenue).toLocaleString()}
              </div>
            </Panel>

            <Panel>
              <div className="text-xs font-medium text-gray-500">Active Orders</div>
              <div className="mt-2 text-3xl font-semibold text-gray-900">
                {data.activeOrdersCount}
              </div>
              <div className="mt-1 text-xs text-gray-500">
                Pending, Processing, Shipped
              </div>
            </Panel>
          </div>

          {/* Charts + Active Orders */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <ProductionBarChart days={7} />
                <InventoryStatusPieChart />
              </div>
              <SalesLineChart days={7} />
            </div>

            <div className="lg:col-span-1 space-y-4">
              <Panel title="Active Orders">
                {activeOrders.length === 0 ? (
                  <div className="text-sm text-gray-600">No active orders right now.</div>
                ) : (
                  <DataTable columns={orderColumns} rows={activeOrders} rowKey="_id" />
                )}
              </Panel>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

