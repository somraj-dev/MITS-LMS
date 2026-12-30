import mitsLogo from '../assets/mits-logo.png'
import { siteConfig } from '../data/siteConfig'

/**
 * Institutional branding header featuring the official MITS Gwalior logo.
 */
function InstitutionalHeader({ compact = false, onDark = false }) {
  return (
    <header className="flex flex-col items-center text-center">
      <div className="mb-4 inline-flex items-center justify-center rounded-lg border border-border bg-surface p-2">
        <img
          src={mitsLogo}
          alt="Madhav Institute of Technology & Science, Gwalior Logo"
          className={
            compact
              ? 'h-14 w-auto object-contain sm:h-16'
              : 'h-16 w-auto object-contain sm:h-20'
          }
        />
      </div>

      <p
        className={`text-xs font-semibold tracking-wider uppercase ${
          onDark ? 'text-sky-200' : 'text-secondary'
        }`}
      >
        Department of Internet of Things
      </p>

      <h1
        className={`mt-1 text-xl font-semibold tracking-tight sm:text-2xl ${
          onDark ? 'text-white' : 'text-primary'
        }`}
      >
        {siteConfig.systemTitle}
      </h1>

      <p
        className={`mt-1 text-sm ${
          onDark ? 'text-slate-200' : 'text-muted'
        }`}
      >
        {siteConfig.instituteLine1} {siteConfig.instituteLine2}
      </p>
    </header>
  )
}

export default InstitutionalHeader
