export interface Genre { id: number; title: string }
export interface AudienceCategory { id: number; title: string }
export interface User { name: string }
export interface BookReview {
  id: number
  bookId: number
  description: string
  rating: number
  isPublished: boolean
  createdBy: string
  createdAt: string
  user: User
}
export interface Book {
  id: number
  title: string
  author: string
  description: string
  genreId: number
  genre: Genre
  yearPublished: number
  audienceCategoryId: number
  audienceCategory: AudienceCategory
  uploadedCoverUrl?: string
  isbn?: string
  coverImageUrl?: string
  reviews: BookReview[]
}
