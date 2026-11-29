import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="text-center">
      <p className="text-6xl font-bold text-slate-300">404</p>
      <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
      <Link to="/" className="mt-6 inline-block rounded-md bg-slate-900 px-5 py-2.5 text-white">
        Back to home
      </Link>
    </section>
  )
}
