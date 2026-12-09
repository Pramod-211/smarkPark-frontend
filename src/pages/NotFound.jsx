
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-5">
      <div className="max-w-md text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
          Error 404
        </p>

        <h1 className="mt-3 text-4xl font-bold text-slate-900">
          Page not found
        </h1>

        <p className="mt-4 leading-7 text-slate-600">
          The page you're looking for doesn't exist or may have moved.
        </p>

        <Link
          to="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
        >
          <ArrowLeft size={18} />
          Back to home
        </Link>
      </div>
    </main>
  )
}

export default NotFound
