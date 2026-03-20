import { useEffect, useMemo, useState } from 'react'
import Panel from '../components/ui/Panel'
import Spinner from '../components/ui/Spinner'
import Alert from '../components/ui/Alert'
import DataTable from '../components/ui/DataTable'
import { addEmployee, getEmployees, updateAttendance } from '../services/employeeService'

export default function Employees() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [employees, setEmployees] = useState([])

  const [form, setForm] = useState({
    name: '',
    department: '',
    role: '',
    attendance: '',
    salary: ''
  })

  const [actionError, setActionError] = useState(null)
  const [attendanceById, setAttendanceById] = useState({})

  async function refresh() {
    setLoading(true)
    setError(null)
    try {
      const data = await getEmployees()
      setEmployees(data)
      setAttendanceById((prev) => {
        const next = { ...prev }
        for (const e of data) {
          if (next[e._id] == null) next[e._id] = e.attendance
        }
        return next
      })
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to load employees')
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
      await addEmployee({
        name: form.name,
        department: form.department,
        role: form.role,
        attendance: Number(form.attendance),
        salary: Number(form.salary)
      })
      setForm({ name: '', department: '', role: '', attendance: '', salary: '' })
      await refresh()
    } catch (err) {
      setActionError(err?.response?.data?.message || err?.message || 'Failed to add employee')
    }
  }

  async function handleUpdateAttendance(id) {
    setActionError(null)
    try {
      const att = attendanceById[id]
      await updateAttendance(id, Number(att))
      await refresh()
    } catch (err) {
      setActionError(err?.response?.data?.message || err?.message || 'Failed to update attendance')
    }
  }

  const columns = useMemo(() => {
    return [
      { key: 'name', title: 'Name' },
      { key: 'department', title: 'Department' },
      { key: 'role', title: 'Role' },
      {
        key: 'attendance',
        title: 'Attendance (%)',
        render: (row) => (
          <input
            className="w-28 rounded-lg border border-gray-300 p-1 text-sm"
            type="number"
            min={0}
            max={100}
            value={attendanceById[row._id] ?? row.attendance}
            onChange={(e) => setAttendanceById((prev) => ({ ...prev, [row._id]: e.target.value }))}
          />
        )
      },
      {
        key: 'salary',
        title: 'Salary',
        render: (row) => row.salary.toLocaleString()
      },
      {
        key: 'actions',
        title: 'Update',
        render: (row) => (
          <button
            type="button"
            className="rounded-lg bg-blue-600 px-3 py-1 text-white text-sm hover:bg-blue-700"
            onClick={() => handleUpdateAttendance(row._id)}
          >
            Save
          </button>
        )
      }
    ]
  }, [attendanceById])

  return (
    <div className="space-y-4">
      <Panel title="Add Employee">
        <form onSubmit={handleAdd} className="grid grid-cols-1 gap-3 sm:grid-cols-5">
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-2"
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-1"
            placeholder="Department"
            value={form.department}
            onChange={(e) => setForm((f) => ({ ...f, department: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-1"
            placeholder="Role"
            value={form.role}
            onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-1"
            type="number"
            min={0}
            max={100}
            placeholder="Attendance"
            value={form.attendance}
            onChange={(e) => setForm((f) => ({ ...f, attendance: e.target.value }))}
            required
          />
          <input
            className="rounded-lg border border-gray-300 p-2 text-sm sm:col-span-2"
            type="number"
            min={0}
            placeholder="Salary"
            value={form.salary}
            onChange={(e) => setForm((f) => ({ ...f, salary: e.target.value }))}
            required
          />
          <div className="sm:col-span-5">
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Add Employee
            </button>
          </div>
        </form>

        {actionError && (
          <div className="mt-3">
            <Alert type="error" message={actionError} />
          </div>
        )}
      </Panel>

      <Panel
        title="Employees"
        right={loading ? <Spinner label="Loading..." /> : null}
      >
        {error && <Alert type="error" message={error} />}
        {!loading && !error && (
          <DataTable columns={columns} rows={employees} rowKey="_id" />
        )}
      </Panel>
    </div>
  )
}

