import { Menu } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/useAuth'
import ThemeToggle from '../common/ThemeToggle'

function getInitials(name = 'User') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('') || 'U'
}

/**
 * Institutional ERP header bar above the main workspace.
 */
function AdminTopbar({
  title,
  subtitle,
  onOpenSidebar,
  roleBadgeLabel = 'ADMIN',
}) {
  const { user } = useAuth()
  const displayName = user?.name ?? 'User'
  const initials = getInitials(displayName)
  const profilePath = `/${user?.role ?? 'student'}/profile`
  const avatarTitle = `${displayName}${user?.id ? ` (${user.id})` : ''} · ${roleBadgeLabel} — View Profile`

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-surface px-4 py-3 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenSidebar}
            aria-label="Open navigation menu"
            className="cursor-pointer rounded-md border border-border p-1.5 text-text hover:bg-surface-muted lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>

          <div className="min-w-0">
            <h1 className="truncate text-lg font-semibold tracking-tight text-text sm:text-xl">
              {title}
            </h1>
            {subtitle && (
              <p className="truncate text-xs text-muted">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <ThemeToggle />

          <Link
            to={profilePath}
            title={avatarTitle}
            aria-label={avatarTitle}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-border-strong bg-surface-muted text-xs font-semibold text-text transition-colors select-none hover:border-primary"
          >
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={displayName}
                className="h-full w-full object-cover"
              />
            ) : (
              <span>{initials}</span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}

export default AdminTopbar
