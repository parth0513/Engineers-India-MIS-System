export default function Header({ title }) {
  return (
    <header style={{ marginBottom: 16 }}>
      <h1 style={{ fontSize: 24, margin: 0 }}>{title}</h1>
      <div className="muted" style={{ marginTop: 4 }}>
        MIS scaffold: React + Express + MongoDB
      </div>
    </header>
  )
}

