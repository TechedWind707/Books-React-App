import { Link } from 'react-router-dom'
import logoUrl from '../assets/goodreads_logo.png'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-center">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoUrl} alt="Books logo" className="h-10 w-auto" />
          </Link>
        </div>
      </header>
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        {children}
      </main>
      <footer className="bg-white border-t py-6 text-center text-sm text-gray-500">
        Books API Demo • NSCC IT Programming
      </footer>
    </div>
  )
}
