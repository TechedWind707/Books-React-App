import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { api } from '../services/api'
import type { Book } from '../types/book'

export default function BookDetail() {
  const { id } = useParams<{ id: string }>()
  const [book, setBook] = useState<Book | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    api.getBook(Number(id))
      .then(setBook)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="text-center py-12">Loading…</div>
  if (error) return <div className="text-red-600 text-center">Error: {error}</div>
  if (!book) return <div className="text-center py-12">Not found</div>

  const cover = book.coverImageUrl || book.uploadedCoverUrl || 'https://via.placeholder.com/300x450?text=No+Cover'
  const publishedReviews = (book.reviews ?? []).filter(r => r.isPublished)
  const averageRating = publishedReviews.length > 0 ? publishedReviews.reduce((acc, r) => acc + r.rating, 0) / publishedReviews.length : 0
  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary mb-6">
        ← Back to all books
      </Link>
      <div className="bg-white rounded-2xl shadow-sm p-6 md:flex gap-8">
        <img src={cover} alt={book.title} className="w-full self-start aspect-[5/8] md:w-64 object-cover rounded-lg bg-gray-100" />
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900">{book.title}</h1>
          <p className="text-gray-600 mt-2">by {book.author}</p>
          <div className="flex flex-wrap gap-2 mt-3 text-sm">
            <span className="px-2 py-1 bg-primary/10 text-primary rounded-full">{book.genre.title}</span>
            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full">{book.audienceCategory.title}</span>
            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full">{book.yearPublished}</span>
          </div>
          <div className="mt-6 prose max-w-none">
            <p className="whitespace-pre-wrap">{book.description || 'No description.'}</p>
          </div>
          {book.isbn && <p className="mt-4 text-sm text-gray-500">ISBN: {book.isbn}</p>}
          {book.id && <p className="mt-4 text-sm text-gray-500">Book ID: {book.id}</p>}
          {averageRating > 0 && <p className="mt-4 text-sm text-gray-500">Average Rating: {averageRating.toFixed(1)}<span> out of 5</span></p>}

          
          {publishedReviews.length > 0 && (
            <section className="mt-8 border-t pt-6">
              <h2 className="text-xl font-semibold mb-3">Reviews ({publishedReviews.length})</h2>
              <div className="space-y-4">
                {publishedReviews.map(r => (
                  <div key={r.id} className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{r.user?.name || 'Anonymous'}</span>
                      <span className="text-yellow-600">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
                    </div>
                    <p className="text-sm text-gray-700">{r.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}