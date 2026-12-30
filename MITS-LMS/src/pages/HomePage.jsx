import { ArrowRight, Cpu } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import iotBackground from '../assets/iot-background.jpg'
import mitsLogo from '../assets/mits-logo.png'
import ThemeToggle from '../components/common/ThemeToggle'

/**
 * Institutional landing page for MITS-LMS (Department of Internet of Things).
 */
function HomePage() {
  const navigate = useNavigate()

  return (
    <div className="flex flex-1 flex-col bg-background text-text">
      {/* Top Institutional Navigation Bar */}
      <header className="border-b border-border bg-surface">
        <div className="flex w-full items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <Link to="/" className="flex items-center gap-3 min-w-0">
            <img
              src={mitsLogo}
              alt="MITS Gwalior Logo"
              className="h-10 w-auto shrink-0 object-contain"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-primary">
                MITS-LMS
              </p>
              <p className="truncate text-xs text-muted">
                Madhav Institute of Technology & Science, Gwalior
              </p>
            </div>
          </Link>

          <div className="flex shrink-0 items-center gap-2.5">
            <ThemeToggle />
            <a
              href="/developers"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-md bg-primary px-4 py-2 text-xs font-medium text-on-primary transition-colors hover:bg-primary-hover"
            >
              <span>Creators</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Institutional Hero Section */}
      <section className="relative flex flex-1 items-center overflow-hidden bg-[#172b4d] dark:bg-[#14171D]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={iotBackground}
            alt=""
            className="h-full w-full object-cover object-center opacity-45 dark:opacity-25"
          />
          <div className="absolute inset-0 bg-[#172b4d]/45 dark:bg-[#14171D]/75" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center px-5 py-16 text-center sm:px-8">
          <div className="inline-flex items-center gap-2 rounded border border-white/20 bg-white/10 px-2.5 py-1 text-xs font-medium text-sky-100">
            <Cpu className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Department of Internet of Things</span>
          </div>

          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Laboratory Equipment & Inventory Management System
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-[length:var(--font-size-md)]">
            Official hardware catalogue, stock register, and borrowing workflow
            platform for students, faculty coordinators, and laboratory
            administrators at Madhav Institute of Technology & Science, Gwalior.
          </p>

          <div className="mt-7">
            <button
              type="button"
              onClick={() => navigate('/roles')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-white px-6 py-2.5 text-sm font-medium text-[#171717] transition-colors hover:bg-slate-100"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
