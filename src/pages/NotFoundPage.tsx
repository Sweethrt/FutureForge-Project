import { Link } from 'react-router-dom'

// EDITABLE NOT FOUND PAGE TEXT
const notFoundPageText = {
  code: "404",
  title: "Page not found",
  homeLink: "Back to home",
};

export function NotFoundPage() {
  return (
    <section className="text-center">
      <p className="text-6xl font-bold text-slate-300">{notFoundPageText.code}</p>
      <h1 className="mt-4 text-3xl font-bold">{notFoundPageText.title}</h1>
      <Link to="/" className="mt-6 inline-block rounded-md bg-slate-900 px-5 py-2.5 text-white">
        {notFoundPageText.homeLink}
      </Link>
    </section>
  )
}
