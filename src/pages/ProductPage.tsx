import { Link, useParams } from 'react-router-dom'
import type { Product } from '../types'
import type { Status } from '../App'
import RequestState from '../components/RequestState'

interface ProductPageProps {
  products: Product[]
  status: Status
}

export default function ProductPage({ products, status }: ProductPageProps) {
  const { id } = useParams()

  if (status !== 'success') {
    return <RequestState status={status} />
  }

  const product = products.find((p) => String(p.id) === id)

  if (!product) {
    return (
      <section className="py-8 text-center">
        <p className="mb-4 text-xl">Товар не найден</p>
        <Link to="/" className="text-blue-700 underline">
          В каталог
        </Link>
      </section>
    )
  }

  return (
    <section className="rounded-lg border bg-white p-6">
      <h1 className="mb-2 break-words text-2xl font-bold">{product.title}</h1>
      <p className="mb-2 text-gray-600">{product.category}</p>
      <p className="mb-4 text-lg font-medium">{product.price}</p>
      <Link to="/" className="text-blue-700 underline">
        В каталог
      </Link>
    </section>
  )
}