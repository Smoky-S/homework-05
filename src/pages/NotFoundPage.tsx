import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="py-8 text-center">
      <p className="mb-4 text-xl">Маршрут не найден</p>
      <Link to="/" className="text-blue-700 underline">
        В каталог
      </Link>
    </section>
  )
}