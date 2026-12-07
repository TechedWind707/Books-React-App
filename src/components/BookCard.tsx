import { Link } from 'react-router-dom'
import type { Book } from '../types/book'

interface Props { book: Book }

export default function BookCard({ book }: Props) {
  const cover = book.coverImageUrl || book.uploadedCoverUrl || 'https://via.placeholder.com/128x192?text=No+Cover'
  return (
    <Link to={`/books/${book.id}`} className="group block bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 border border-gray-100">
      <div className="flex gap-4">
        <img src={cover} alt={book.title} className="w-20 h-32 object-cover rounded-lg bg-gray-100" />
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-gray-900 truncate group-hover:text-primary transition">{book.title}</h3>
          <p className="text-sm text-gray-500">by {book.author}</p>
          <p className="text-xs text-gray-400 mt-1">{book.genre?.title ?? 'Unknown genre'} • {book.audienceCategory?.title ?? 'General'}</p>
        </div>
      </div>
    </Link>
  )
}
