import { LogOut, PanelLeftClose, PanelLeftOpen, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import mitsLogo from '../../assets/mits-logo.png'
import { useAuth } from '../../context/useAuth'
import { adminNavItems } from '../../data/adminNavigation'

const COLLAPSE_STORAGE_KEY = 'mits_lms_sidebar_collapsed'

function getInitialCollapsed() {
  try {
    return localStorage.getItem(COLLAPSE_STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

/**
 * Institutional ERP sidebar with desktop expand/collapse and mobile drawer support.
 */
function AdminSidebar({
  mobileOpen,
  onClose,
  navItems = adminNavItems,
  portalLabel = 'IoT Dept · Admin ERP',
}) {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const [collapsed, setCollapsed] = useState(getInitialCollapsed)

  useEffect(() => {
    try {
      localStorage.setItem(COLLAPSE_STORAGE_KEY, String(collapsed))
    } catch {
      // Ignore storage errors.
    }
  }, [collapsed])

  function handleLogout() {
    logout()
    onClose?.()
    navigate('/roles', { replace: true })
  }

  function renderSidebarContent(isCollapsed) {
    return (
      <div className="flex h-full flex-col bg-surface text-text">
        {/* Sidebar Header */}
        <div
          className={`flex items-center border-b border-border py-4 ${
            isCollapsed
              ? 'flex-col justify-center gap-2.5 px-2'
              : 'justify-between gap-2 px-4'
          }`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="shrink-0 rounded-md border border-border bg-surface p-1">
              <img
                src={mitsLogo}
                alt="MITS Gwalior Logo"
                className="h-8 w-auto object-contain"
              />
            </div>
            {!isCollapsed && (
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold tracking-wider text-text uppercase">
                  MITS-LMS
                </p>
                <p className="truncate text-xs text-muted">{portalLabel}</p>
              </div>
            )}
          </div>

          {/* Desktop Expand / Collapse Toggle */}
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden cursor-pointer rounded-md p-1.5 text-muted transition-colors hover:bg-surface-muted hover:text-text lg:inline-flex"
          >
            {isCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <PanelLeftClose className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          {/* Mobile Drawer Close */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="cursor-pointer rounded-md p-1.5 text-muted hover:bg-surface-muted hover:text-text lg:hidden"
          >
            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Portal sidebar navigation"
          className="flex-1 overflow-y-auto px-2.5 py-4"
        >
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    onClick={onClose}
                    title={isCollapsed ? item.label : undefined}
                    aria-label={isCollapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      `flex items-center rounded-md py-2 text-sm font-medium transition-colors ${
                        isCollapsed
                          ? 'justify-center px-2'
                          : 'gap-3 px-3'
                      } ${
                        isActive
                          ? 'bg-surface-muted font-semibold text-text'
                          : 'text-muted hover:bg-surface-muted hover:text-text'
                      }`
                    }
                  >
                    <Icon
                      className="h-4 w-4 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    {!isCollapsed && <span className="truncate">{item.label}</span>}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Logout Action */}
        <div className="border-t border-border p-2.5">
          <button
            type="button"
            onClick={handleLogout}
            title={isCollapsed ? 'Logout' : undefined}
            aria-label={isCollapsed ? 'Logout' : undefined}
            className={`flex w-full cursor-pointer items-center rounded-md py-2 text-sm font-medium text-muted transition-colors hover:bg-surface-muted hover:text-text ${
              isCollapsed ? 'justify-center px-2' : 'gap-3 px-3 text-left'
            }`}
          >
            <LogOut
              className="h-4 w-4 shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </div>
    )
  }

  return (
    <>
      <aside
        className={`hidden shrink-0 border-r border-border transition-all duration-200 ease-out lg:block ${
          collapsed ? 'w-16' : 'w-64'
        }`}
      >
        <div className="sticky top-0 h-screen">
          {renderSidebarContent(collapsed)}
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/30"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-50 h-full w-64 max-w-[80vw] border-r border-border shadow-lg">
            {renderSidebarContent(false)}
          </aside>
        </div>
      )}
    </>
  )
}

export default AdminSidebar
