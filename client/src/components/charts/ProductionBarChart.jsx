import { useEffect, useMemo, useState } from 'react'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'
import Panel from '../ui/Panel'
import Spinner from '../ui/Spinner'
import Alert from '../ui/Alert'
import { getProduction } from '../../services/productionService'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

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

export default function ProductionBarChart({ days = 7 }) {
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

        const productions = await getProduction({ from, to })

        const labels = []
        for (let i = 0; i < days; i++) {
          labels.push(formatLocalDate(addDays(fromDate, i)))
        }

        const totals = {}
        for (const p of productions) {
          const key = formatLocalDate(new Date(p.date))
          totals[key] = (totals[key] || 0) + p.outputQuantity
        }

        const values = labels.map((l) => totals[l] || 0)

        if (!mounted) return
        setChartData({
          labels,
          datasets: [
            {
              label: 'Output Quantity',
              data: values,
              backgroundColor: '#2563eb'
            }
          ]
        })
      } catch (e) {
        if (!mounted) return
        setError(e?.response?.data?.message || e?.message || 'Failed to load production chart')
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
        legend: { position: 'bottom' },
        title: { display: false }
      }
    }
  }, [])

  return (
    <Panel title={`Production Output (Last ${days} Days)`}>
      {loading && <Spinner label="Loading chart..." />}
      {error && <Alert type="error" message={error} />}
      {!loading && !error && chartData && (
        <div className="h-72">
          <Bar options={options} data={chartData} />
        </div>
      )}
    </Panel>
  )
}

