import { LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import mitsLogo from '../assets/mits-logo.png'
import { useAuth } from '../context/useAuth'
import { getRoleConfig } from '../data/rolesData'

/**
 * Simple institutional placeholder dashboard shared by role dashboard pages.
 */
function DashboardPlaceholder({ roleId, title, summary }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const roleConfig = getRoleConfig(roleId)
  const RoleIcon = roleConfig?.icon

  function handleLogout() {
    logout()
    navigate('/roles', { replace: true })
  }

  return (
    <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 py-8 sm:px-8 sm:py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-[#2B3752] px-5 py-3.5 shadow-md shadow-black/20">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-surface p-1 shadow-sm">
            <img
              src={mitsLogo}
              alt="MITS Gwalior Logo"
              className="h-9 w-auto object-contain"
            />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] text-white uppercase">
              MITS-LMS
            </p>
            <p className="text-xs text-muted">
              {roleConfig?.label} Portal (Demo Session)
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/15 bg-primary/85 px-3.5 py-2 text-xs font-semibold text-on-primary transition-colors hover:border-sky-300/40 hover:bg-primary"
        >
          <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>

      <div className="mt-10 flex flex-1 items-center justify-center">
        <div className="w-full max-w-xl rounded-2xl border border-border bg-[#2B3752] p-8 text-center shadow-xl shadow-black/30">
          {RoleIcon && (
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-primary/85 text-sky-300">
              <RoleIcon className="h-6 w-6" aria-hidden="true" />
            </div>
          )}

          <span className="inline-block rounded-full border border-sky-400/30 bg-primary/70 px-3 py-1 text-xs font-semibold tracking-[0.12em] text-sky-300 uppercase">
            {roleConfig?.label} Dashboard
          </span>

          <h1 className="mt-4 text-2xl font-semibold tracking-tight text-white">
            {title}
          </h1>

          {user && (
            <p className="mt-2 text-sm text-muted">
              Signed in as <span className="font-semibold">{user.name}</span> (
              <span className="font-mono text-sky-200">{user.id}</span>) ·{' '}
              {user.department}
            </p>
          )}

          <p className="mt-4 text-sm leading-relaxed text-muted">
            {summary}
          </p>
        </div>
      </div>
    </section>
  )
}

export default DashboardPlaceholder
