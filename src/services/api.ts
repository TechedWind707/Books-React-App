import type { Book } from '../types/book'

const API_BASE = import.meta.env.DEV 
  ? 'https://nscc-0527734-booksapi-c9b2dgesfzecg2fe.westus3-01.azurewebsites.net'           // local API port (check launchSettings.json)
  : 'https://localhost:7137'

async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return res.json()
}

export const api = {
  getBooks: () => fetchJson<Book[]>(`${API_BASE}/api/books`),
  getBook: (id: number) => fetchJson<Book>(`${API_BASE}/api/books/${id}`),
}
