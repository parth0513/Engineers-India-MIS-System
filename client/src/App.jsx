import { useEffect, useState } from 'react'
import Home from './pages/Home.jsx'
import Header from './components/Header.jsx'

export default function App() {
  const [title, setTitle] = useState('Engineers India MIS System')

  // Small example hook so the app isn't completely static.
  useEffect(() => {
    setTitle('Engineers India MIS System')
  }, [])

  return (
    <div className="app">
      <Header title={title} />
      <Home />
    </div>
  )
}

