import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <li className="flex flex-col gap-2 rounded-lg border bg-white p-4 shadow-sm">
      <h2 className="break-words text-lg font-semibold">{product.title}</h2>
      <p className="text-sm text-gray-600">{product.category}</p>
      <p className="font-medium">{product.price}</p>
      <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
        <Link to={'/products/' + product.id} className="text-blue-700 underline">
          Подробнее
        </Link>
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className="rounded border border-blue-600 px-3 py-1 text-sm text-blue-700 hover:bg-blue-50"
        >
          {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
      </div>
    </li>
  )
}