import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import type { Product, ProductsResponse } from './types'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'

const API_URL = 'https://dummyjson.com/products?limit=30'

export type Status = 'loading' | 'error' | 'success'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<Status>('loading')
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch(API_URL)
        if (!response.ok) {
          throw new Error('HTTP ' + response.status)
        }
        const data: ProductsResponse = await response.json()
        setProducts(data.products)
        setStatus('success')
      } catch {
        setStatus('error')
      }
    }
    loadProducts()
  }, [])

  function toggleFavorite(id: number) {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navigation favoritesCount={favoriteIds.length} />
      <main className="mx-auto max-w-5xl px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                products={products}
                status={status}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                products={products}
                status={status}
                favoriteIds={favoriteIds}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/products/:id"
            element={<ProductPage products={products} status={status} />}
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}