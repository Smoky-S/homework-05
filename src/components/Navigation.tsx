import { Link } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export default function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-4 px-4 py-3">
        <Link to="/" className="font-semibold text-blue-700">
          Каталог
        </Link>
        <Link to="/favorites" className="font-semibold text-blue-700">
          Избранное ({favoritesCount})
        </Link>
      </div>
    </nav>
  )
}