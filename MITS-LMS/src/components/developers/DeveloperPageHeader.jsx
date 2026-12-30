import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import mitsLogo from '../../assets/mits-logo.png'

/**
 * Minimal institutional header for the Meet the Developers page.
 */
export default function DeveloperPageHeader() {
  return (
    <header className="border-b border-[#343A46] bg-[#1D222D]">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link to="/" className="flex items-center gap-3 min-w-0">
          <div className="shrink-0 rounded-md bg-white p-1">
            <img
              src={mitsLogo}
              alt="MITS Gwalior Logo"
              className="h-9 w-auto object-contain"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#F5F6F8]">
              MITS-LMS
            </p>
            <p className="truncate text-xs text-[#A3AAB8]">
              Madhav Institute of Technology & Science, Gwalior
            </p>
          </div>
        </Link>

        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#343A46] bg-[#191D26] px-3 py-1.5 text-xs font-medium text-[#F5F6F8] transition-colors hover:border-[#A99BFF]/60 hover:text-[#A99BFF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Back to MITS-LMS</span>
        </Link>
      </div>
    </header>
  )
}
