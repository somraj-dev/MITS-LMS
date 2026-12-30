import { AlertCircle, ArrowLeft, Eye, EyeOff, Lock, LogIn, User } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import iotBackground from '../assets/iot-background.jpg'
import ThemeToggle from '../components/common/ThemeToggle'
import InstitutionalHeader from '../components/InstitutionalHeader'
import { useAuth } from '../context/useAuth'
import { mockUsers } from '../data/mockUsers'
import { getRoleConfig } from '../data/rolesData'

function LoginFormCard({ roleConfig }) {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')

  const RoleIcon = roleConfig.icon
  const demoAccount = mockUsers[roleConfig.id]?.[0]

  function handleSubmit(event) {
    event.preventDefault()
    const result = login(roleConfig.id, identifier, password)
    if (!result.ok) {
      setError(result.error)
      return
    }
    navigate(roleConfig.dashboardPath, { replace: true })
  }

  function handleFillDemo() {
    if (!demoAccount) return
    setIdentifier(demoAccount.id)
    setPassword(demoAccount.password)
    setError('')
  }

  return (
    <div className="mt-8 w-full max-w-md rounded-lg border border-border bg-surface p-6 sm:p-7">
      <div className="flex items-center gap-3 border-b border-border pb-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-border bg-surface-muted text-primary">
          <RoleIcon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-text">
            {roleConfig.label} Sign In
          </h2>
          <p className="text-xs text-muted">{roleConfig.subtitle}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="login-identifier"
            className="mb-1.5 block text-xs font-medium text-text"
          >
            {roleConfig.identifierLabel}
          </label>
          <div className="relative">
            <User
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              id="login-identifier"
              name="identifier"
              type="text"
              value={identifier}
              onChange={(e) => {
                setIdentifier(e.target.value)
                if (error) setError('')
              }}
              placeholder={roleConfig.identifierPlaceholder}
              autoComplete="username"
              required
              className="w-full rounded-md border border-border-strong bg-surface py-2 pr-3 pl-9 text-sm text-text placeholder-muted focus:border-secondary focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-1.5 block text-xs font-medium text-text"
          >
            Password
          </label>
          <div className="relative">
            <Lock
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <input
              id="login-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (error) setError('')
              }}
              placeholder="Enter password"
              autoComplete="current-password"
              required
              className="w-full rounded-md border border-border-strong bg-surface py-2 pr-10 pl-9 text-sm text-text placeholder-muted focus:border-secondary focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer rounded p-1 text-muted hover:bg-surface-muted hover:text-text"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 rounded-md border border-danger-border bg-danger-bg px-3 py-2.5 text-xs text-danger"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
        >
          <LogIn className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Sign In</span>
        </button>
      </form>

      {demoAccount && (
        <div className="mt-5 rounded-md border border-border bg-surface-muted p-3 text-xs text-muted">
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-text">
              Demo Credentials (Local Mock Data)
            </span>
            <button
              type="button"
              onClick={handleFillDemo}
              className="cursor-pointer font-medium text-secondary underline underline-offset-2 hover:text-primary"
            >
              Auto-fill
            </button>
          </div>
          <p className="mt-1.5">
            {roleConfig.identifierLabel}:{' '}
            <code className="rounded bg-surface px-1.5 py-0.5 text-text border border-border">
              {demoAccount.id}
            </code>{' '}
            · Password:{' '}
            <code className="rounded bg-surface px-1.5 py-0.5 text-text border border-border">
              {demoAccount.password}
            </code>
          </p>
        </div>
      )}
    </div>
  )
}

/**
 * Role-specific institutional authentication page.
 */
function LoginPage({ role: propRole }) {
  const { role: paramRole } = useParams()
  const roleKey = propRole ?? paramRole
  const roleConfig = getRoleConfig(roleKey)

  if (!roleConfig) {
    return <Navigate to="/roles" replace />
  }

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden bg-[#172b4d] dark:bg-[#14171D]">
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

      <section className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 py-8 sm:px-8 sm:py-10">
        <div className="flex items-center justify-between gap-3">
          <Link
            to="/roles"
            className="inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to Role Selection</span>
          </Link>
          <ThemeToggle onDarkSurface />
        </div>

        <div className="mt-6 flex flex-1 flex-col items-center justify-center">
          <InstitutionalHeader compact onDark />
          <LoginFormCard key={roleConfig.id} roleConfig={roleConfig} />
        </div>
      </section>
    </div>
  )
}

export default LoginPage
