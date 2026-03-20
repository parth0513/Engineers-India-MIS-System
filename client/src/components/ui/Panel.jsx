export default function Panel({ title, children, right }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white p-4">
      {title && (
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
          {right}
        </div>
      )}
      {children}
    </section>
  )
}

