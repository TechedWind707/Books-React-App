import { useEffect, useState } from 'react'
import { api } from '../services/api'
import BookCard from '../components/BookCard'
import type { Book } from '../types/book'

export default function Home() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    api.getBooks()
      .then(setBooks)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div className="text-center py-12">Loading…</div>
  if (error) return <div className="text-red-600 text-center">Error: {error}</div>

  return (
    <div>
      <h1 className="text-3xl font-display font-bold text-primary mb-6">All Books</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {books.map(b => <BookCard key={b.id} book={b} />)}
      </div>
    </div>
  )
}
