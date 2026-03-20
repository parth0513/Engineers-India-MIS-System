export default function Alert({ type = 'error', title, message }) {
  const variants = {
    error: 'border-red-200 bg-red-50 text-red-700',
    success: 'border-green-200 bg-green-50 text-green-700',
    info: 'border-blue-200 bg-blue-50 text-blue-700'
  }

  const cls = variants[type] || variants.error

  return (
    <div className={`rounded-lg border p-3 text-sm ${cls}`}>
      {title && <div className="font-semibold">{title}</div>}
      {message && <div className="mt-1">{message}</div>}
    </div>
  )
}

