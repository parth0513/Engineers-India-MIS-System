import { useEffect, useMemo, useState } from 'react'
import { Pie } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'
import Panel from '../ui/Panel'
import Spinner from '../ui/Spinner'
import Alert from '../ui/Alert'
import { getAllItems } from '../../services/inventoryService'

ChartJS.register(ArcElement, Tooltip, Legend)

export default function InventoryStatusPieChart() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [chartData, setChartData] = useState(null)

  useEffect(() => {
    let mounted = true

    async function load() {
      setLoading(true)
      setError(null)
      try {
        const items = await getAllItems()
        const low = items.filter((i) => i.status === 'low').length
        const normal = items.filter((i) => i.status === 'normal').length

        if (!mounted) return
        setChartData({
          labels: ['Low', 'Normal'],
          datasets: [
            {
              data: [low, normal],
              backgroundColor: ['#ef4444', '#3b82f6'],
              borderWidth: 0
            }
          ]
        })
      } catch (e) {
        if (!mounted) return
        setError(e?.response?.data?.message || e?.message || 'Failed to load inventory chart')
      } finally {
        if (!mounted) return
        setLoading(false)
      }
    }

    load()
    return () => {
      mounted = false
    }
  }, [])

  const options = useMemo(() => {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  }, [])

  return (
    <Panel title="Inventory Status">
      {loading && <Spinner label="Loading chart..." />}
      {error && <Alert type="error" message={error} />}
      {!loading && !error && chartData && (
        <div className="h-72">
          <Pie options={options} data={chartData} />
        </div>
      )}
    </Panel>
  )
}

