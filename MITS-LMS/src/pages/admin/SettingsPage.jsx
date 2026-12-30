import { CheckCircle2, Save } from 'lucide-react'
import { useState } from 'react'
import SectionCard from '../../components/admin/SectionCard'

/**
 * Demo ERP configuration settings for the Admin portal.
 */
function SettingsPage() {
  const [academicSession, setAcademicSession] = useState('2026-27 (Odd Sem)')
  const [defaultLoanDays, setDefaultLoanDays] = useState('7')
  const [lowStockThreshold, setLowStockThreshold] = useState('20')
  const [requireFacultyApproval, setRequireFacultyApproval] = useState(true)
  const [savedNotice, setSavedNotice] = useState(false)

  function handleSave(event) {
    event.preventDefault()
    setSavedNotice(true)
  }

  return (
    <div className="mx-auto max-w-3xl">
      <SectionCard
        title="Institutional ERP Settings"
        subtitle="Configure academic session defaults and borrowing policy parameters (demo state)"
      >
        <form onSubmit={handleSave} className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="setting-session"
                className="mb-1.5 block text-xs font-semibold tracking-wider text-muted uppercase"
              >
                Active Academic Session
              </label>
              <input
                id="setting-session"
                type="text"
                value={academicSession}
                onChange={(e) => {
                  setAcademicSession(e.target.value)
                  setSavedNotice(false)
                }}
                className="w-full rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
              />
            </div>

            <div>
              <label
                htmlFor="setting-loan-days"
                className="mb-1.5 block text-xs font-semibold tracking-wider text-muted uppercase"
              >
                Default Borrowing Window (Days)
              </label>
              <input
                id="setting-loan-days"
                type="number"
                min="1"
                max="60"
                value={defaultLoanDays}
                onChange={(e) => {
                  setDefaultLoanDays(e.target.value)
                  setSavedNotice(false)
                }}
                className="w-full rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="setting-threshold"
              className="mb-1.5 block text-xs font-semibold tracking-wider text-muted uppercase"
            >
              Low-Stock Alert Threshold (%)
            </label>
            <input
              id="setting-threshold"
              type="number"
              min="5"
              max="50"
              value={lowStockThreshold}
              onChange={(e) => {
                setLowStockThreshold(e.target.value)
                setSavedNotice(false)
              }}
              className="w-full max-w-xs rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-surface-muted px-4 py-3 text-sm text-text">
            <input
              type="checkbox"
              checked={requireFacultyApproval}
              onChange={(e) => {
                setRequireFacultyApproval(e.target.checked)
                setSavedNotice(false)
              }}
              className="h-4 w-4 rounded border-border-strong accent-[#202A40]"
            />
            <span>
              Require faculty lab coordinator approval before student equipment
              issue
            </span>
          </label>

          {savedNotice && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Demo settings saved for current session ({academicSession}).
              </span>
            </div>
          )}

          <div className="flex justify-end border-t border-border pt-4">
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-xs font-semibold tracking-wider text-on-primary uppercase hover:bg-primary-hover"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Save Settings</span>
            </button>
          </div>
        </form>
      </SectionCard>
    </div>
  )
}

export default SettingsPage
