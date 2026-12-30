import { siteConfig } from '../data/siteConfig'

/**
 * Institutional footer shared across public routes.
 */
function Footer() {
  return (
    <footer className="border-t border-border bg-surface px-5 py-4 sm:px-8">
      <div className="flex w-full flex-col items-center justify-between gap-1 text-center text-xs text-muted sm:flex-row sm:text-left">
        <p className="font-medium text-text">{siteConfig.footerLine1}</p>
        <p>Department of Internet of Things · {siteConfig.footerLine2}</p>
      </div>
    </footer>
  )
}

export default Footer
