import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../context/useTheme'

/**
 * Compact light / dark mode toggle synchronized across the entire app.
 */
export default function ThemeToggle({ onDarkSurface = false }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
        onDarkSurface
          ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
          : 'border-border-strong bg-surface text-text hover:bg-surface-muted'
      }`}
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
      ) : (
        <Moon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
      )}
      <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
    </button>
  )
}
