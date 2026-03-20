import { useEffect, useMemo, useState } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from 'chart.js'
import Panel from '../ui/Panel'
import Spinner from '../ui/Spinner'
import Alert from '../ui/Alert'
import { getAllOrders } from '../../services/salesService'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

function formatLocalDate(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function addDays(date, n) {
  const d = new Date(date)
  d.setDate(d.getDate() + n)
  return d
}

export default function SalesLineChart({ days = 7 }) {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [chartData, setChartData] = useState(null)

  useEffect(() => {
    let mounted = true

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const today = new Date()
        const fromDate = addDays(today, -(days - 1))

        const from = formatLocalDate(fromDate)
        const to = formatLocalDate(today)

        const orders = await getAllOrders({ from, to })

        const labels = []
        for (let i = 0; i < days; i++) {
          labels.push(formatLocalDate(addDays(fromDate, i)))
        }

        const totals = {}
        for (const o of orders) {
          const key = formatLocalDate(new Date(o.createdAt))
          totals[key] = (totals[key] || 0) + o.totalAmount
        }

        const values = labels.map((l) => totals[l] || 0)

        if (!mounted) return
        setChartData({
          labels,
          datasets: [
            {
              label: 'Revenue',
              data: values,
              borderColor: '#16a34a',
              backgroundColor: 'rgba(22, 163, 74, 0.15)',
              fill: true,
              tension: 0.25
            }
          ]
        })
      } catch (e) {
        if (!mounted) return
        setError(e?.response?.data?.message || e?.message || 'Failed to load sales chart')
      } finally {
        if (!mounted) return
        setLoading(false)
      }
    }

    load()
    return () => {
      mounted = false
    }
  }, [days])

  const options = useMemo(() => {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' }
      },
      scales: {
        y: {
          ticks: {
            callback: (v) => Number(v).toLocaleString()
          }
        }
      }
    }
  }, [])

  return (
    <Panel title={`Sales Revenue (Last ${days} Days)`}>
      {loading && <Spinner label="Loading chart..." />}
      {error && <Alert type="error" message={error} />}
      {!loading && !error && chartData && (
        <div className="h-72">
          <Line options={options} data={chartData} />
        </div>
      )}
    </Panel>
  )
}

