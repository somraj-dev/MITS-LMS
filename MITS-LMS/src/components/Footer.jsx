import mitsLogo from '../assets/mits-logo.png'

/**
 * Unified institutional footer shared across every page in MITS-LMS.
 */
function Footer() {
  return (
    <footer className="border-t border-border bg-surface px-5 py-3.5 sm:px-8">
      <div className="flex w-full flex-col items-center justify-between gap-2 text-center text-xs text-muted md:flex-row md:text-left">
        <p>© 2026 Laboratory Management System · MITS Gwalior</p>

        <p>
          Developed by{' '}
          <a
            href="/developers"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-text underline underline-offset-2 transition-colors hover:opacity-80"
          >
            Somraj Lodhi &amp; Tanishk Pal
          </a>
        </p>

        <div className="flex items-center gap-2">
          <span>Powered by</span>
          <img
            src={mitsLogo}
            alt="MITS Gwalior"
            className="h-5 w-5 rounded-full bg-white object-contain p-0.5"
          />
          <span className="font-semibold text-text">MITS Gwalior</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
