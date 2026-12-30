import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-lg flex-1 flex-col items-center justify-center px-6 py-16 text-center">
      <p className="font-mono text-sm font-semibold text-secondary">404</p>
      <h1 className="mt-2 text-2xl font-semibold text-text">Page Not Found</h1>
      <p className="mt-2 text-sm text-muted">
        The page you requested does not exist in the MITS-LMS portal.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-xs font-medium text-on-primary hover:bg-primary-hover"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
        <span>Return Home</span>
      </Link>
    </section>
  )
}

export default NotFoundPage
