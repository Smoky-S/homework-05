import type { Product } from '../types'
import type { Status } from '../App'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'

interface FavoritesPageProps {
  products: Product[]
  status: Status
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({
  products,
  status,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favorites = products.filter((p) => favoriteIds.includes(p.id))

  return (
    <section>
      <h1 className="mb-4 text-2xl font-bold">Избранное</h1>
      {status !== 'success' ? (
        <RequestState status={status} />
      ) : favorites.length === 0 ? (
        <p className="py-8 text-center text-gray-600">В избранном пока ничего нет</p>
      ) : (
        <ProductList
          products={favorites}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}