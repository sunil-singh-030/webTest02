import React, { useEffect, useState } from 'react'
import MemeCard from './components/MemeCard'

export default function App() {
  const [memes, setMemes] = useState([])
  const [filtered, setFiltered] = useState([])
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchMemes() {
      setLoading(true)
      try {
        const res = await fetch('https://api.imgflip.com/get_memes')
        const data = await res.json()
        if (data.success && data.data && data.data.memes) {
          setMemes(data.data.memes)
          setFiltered(data.data.memes)
        }
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchMemes()
  }, [])

  useEffect(() => {
    if (!query) return setFiltered(memes)
    const q = query.toLowerCase()
    setFiltered(memes.filter(m => m.name.toLowerCase().includes(q)))
  }, [query, memes])

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="max-w-6xl mx-auto p-6">
        <h1 className="text-3xl font-extrabold text-center">Meme Template Viewer</h1>
      </header>

      <main className="max-w-6xl mx-auto px-4 pb-12">
        <div className="mb-6">
          <input
            className="w-full border rounded-md p-3 bg-white"
            placeholder="Search memes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="text-center text-gray-500">Loading memes…</div>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map(meme => (
              <MemeCard key={meme.id} meme={meme} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
