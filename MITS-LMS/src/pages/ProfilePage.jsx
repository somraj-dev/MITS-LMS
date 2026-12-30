import { ArrowRight, Lock, UserRound } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import StatusBadge from '../components/admin/StatusBadge'
import { useAdminData } from '../context/useAdminData'
import { useAuth } from '../context/useAuth'

function getInitials(name = 'User') {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'U'
  )
}

/**
 * Dynamic My Profile page shared across Student, Faculty, and Admin portals.
 * Displays account details, personal details (with honest fallbacks for missing
 * fields), and live MITS-LMS activity summary scoped to the logged-in user.
 */
function ProfilePage() {
  const { user } = useAuth()
  const { borrowingRecords, studentsList, facultyList, pendingRequests } =
    useAdminData()

  const role = user?.role ?? 'student'
  const isStudent = role === 'student'
  const displayName = user?.name ?? 'User'
  const userId = user?.id ?? '—'
  const initials = getInitials(displayName)

  const studentMeta = useMemo(() => {
    if (!isStudent) return null
    return (
      studentsList.find(
        (s) => s.id.toLowerCase() === userId.toLowerCase(),
      ) ?? null
    )
  }, [isStudent, studentsList, userId])

  const facultyMeta = useMemo(() => {
    if (role !== 'faculty') return null
    return (
      facultyList.find(
        (f) => f.id.toLowerCase() === userId.toLowerCase(),
      ) ?? null
    )
  }, [role, facultyList, userId])

  const myRecords = useMemo(() => {
    if (!isStudent) return []
    return borrowingRecords.filter(
      (r) => String(r.borrowerId).toLowerCase() === userId.toLowerCase(),
    )
  }, [isStudent, borrowingRecords, userId])

  const emailDisplay =
    user?.email ??
    facultyMeta?.email ??
    (isStudent
      ? `${userId.toLowerCase()}@mitsgwl.ac.in (Demo)`
      : 'Not provided')

  const semesterOrStatus = isStudent
    ? studentMeta?.semester ?? 'Not provided'
    : facultyMeta?.status ?? 'Active'

  const activeLoans = myRecords.filter(
    (r) => r.status === 'Issued' || r.status === 'Overdue',
  ).length
  const returnedCount = myRecords.filter((r) => r.status === 'Returned').length

  return (
    <div className="mx-auto max-w-[1180px] space-y-6">
      {/* Page Title Bar */}
      <div className="flex flex-wrap items-center gap-3.5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-muted text-text">
          <UserRound className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h2 className="text-xl font-semibold tracking-tight text-text sm:text-2xl">
            My Profile
          </h2>
          <p className="text-xs font-medium tracking-wide text-muted uppercase">
            {displayName} · {userId}
          </p>
        </div>
      </div>

      {/* 1. Profile Photo & Account */}
      <section className="rounded-lg border border-border bg-surface">
        <div className="flex items-center gap-2 border-b border-border px-5 py-3.5">
          <UserRound className="h-4 w-4 text-muted" strokeWidth={1.75} aria-hidden="true" />
          <h3 className="text-base font-semibold text-text">
            Profile Photo & Account
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-12 md:items-start">
          <div className="flex flex-col items-center md:col-span-3 md:items-start">
            <div className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-lg border border-border bg-surface-muted text-3xl font-semibold text-text select-none">
              {user?.avatar ? (
                <img
                  src={user.avatar}
                  alt={displayName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span>{initials}</span>
              )}
            </div>
            <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-muted">
              <Lock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Profile picture is locked</span>
            </p>
          </div>

          <div className="overflow-hidden rounded-md border border-border md:col-span-9">
            <dl className="divide-y divide-border text-sm">
              <div className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3">
                <dt className="text-xs font-medium text-muted">Name</dt>
                <dd className="text-sm font-semibold text-text sm:col-span-2">
                  {displayName}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3">
                <dt className="text-xs font-medium text-muted">Email</dt>
                <dd className="text-sm font-medium text-text sm:col-span-2">
                  {emailDisplay}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3">
                <dt className="text-xs font-medium text-muted">
                  {isStudent ? 'Enrollment Number' : 'Employee / Staff ID'}
                </dt>
                <dd className="font-mono text-sm font-semibold text-text sm:col-span-2">
                  {userId}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3">
                <dt className="text-xs font-medium text-muted">
                  {isStudent ? 'Branch / Department' : 'Department'}
                </dt>
                <dd className="text-sm font-medium text-text sm:col-span-2">
                  {user?.department ?? 'Department of Internet of Things (IoT)'}
                </dd>
              </div>
              <div className="grid grid-cols-1 gap-1 px-4 py-3 sm:grid-cols-3">
                <dt className="text-xs font-medium text-muted">
                  {isStudent ? 'Semester' : 'Portal Status'}
                </dt>
                <dd className="text-sm font-semibold text-text sm:col-span-2">
                  {semesterOrStatus}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 2. Personal Details */}
      <section className="rounded-lg border border-border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
          <div>
            <h3 className="text-base font-semibold text-text">
              Personal Details
            </h3>
            <p className="mt-0.5 text-xs text-muted">
              Used by your department for laboratory administration records.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded border border-border bg-surface-muted px-2.5 py-1 text-xs font-medium text-muted">
            <Lock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>Editing closed</span>
          </span>
        </div>

        <div className="p-5">
          <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <dt className="text-xs font-medium text-muted uppercase">
                Your Mobile
              </dt>
              <dd className="mt-1 text-sm font-semibold text-text">
                {user?.mobile ?? 'Not provided'}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted uppercase">
                {isStudent ? "Parent's Mobile" : 'Emergency Contact'}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-text">
                {user?.parentMobile ?? 'Not provided'}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted uppercase">
                Blood Group
              </dt>
              <dd className="mt-1 text-sm font-semibold text-text">
                {user?.bloodGroup ?? 'Not provided'}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted uppercase">
                Date of Birth
              </dt>
              <dd className="mt-1 text-sm font-semibold text-text">
                {user?.dob ?? 'Not provided'}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted uppercase">
                {isStudent ? "Father's Name" : 'Specialization'}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-text">
                {isStudent
                  ? user?.fatherName ?? 'Not provided'
                  : facultyMeta?.specialization ?? 'Not provided'}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-medium text-muted uppercase">
                {isStudent ? "Mother's Name" : 'Account Role'}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-text capitalize">
                {isStudent ? user?.motherName ?? 'Not provided' : role}
              </dd>
            </div>
            <div className="sm:col-span-2 lg:col-span-3">
              <dt className="text-xs font-medium text-muted uppercase">
                Address
              </dt>
              <dd className="mt-1 text-sm font-semibold text-text">
                {user?.address ?? 'Not provided'}
              </dd>
            </div>
          </dl>

          <p className="mt-5 border-t border-border pt-3.5 text-xs text-muted">
            Personal details are managed centrally by the institute. Contact the
            Department of Internet of Things office for any corrections.
          </p>
        </div>
      </section>

      {/* 3. Dynamic Lab Activity & Borrowing Records */}
      <section className="rounded-lg border border-border bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3.5">
          <div>
            <h3 className="text-base font-semibold text-text">
              {isStudent
                ? 'Laboratory Borrowing Summary'
                : 'Portal Responsibility Summary'}
            </h3>
            <p className="text-xs text-muted">
              {isStudent
                ? 'Live summary of your submitted and active component requests.'
                : 'Live overview of your assigned MITS-LMS administrative queue.'}
            </p>
          </div>
          <Link
            to={isStudent ? '/student/requests' : `/${role}/borrowing`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-text hover:underline"
          >
            <span>
              {isStudent ? 'View My Borrowings' : 'Open Borrowing Queue'}
            </span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="p-5">
          {isStudent ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-md border border-border bg-surface-muted p-3.5">
                  <p className="text-xs text-muted">Total Requests</p>
                  <p className="mt-1 text-xl font-semibold text-text tabular-nums">
                    {myRecords.length}
                  </p>
                </div>
                <div className="rounded-md border border-border bg-surface-muted p-3.5">
                  <p className="text-xs text-muted">Active Loans</p>
                  <p className="mt-1 text-xl font-semibold text-text tabular-nums">
                    {activeLoans}
                  </p>
                </div>
                <div className="rounded-md border border-border bg-surface-muted p-3.5">
                  <p className="text-xs text-muted">Returned</p>
                  <p className="mt-1 text-xl font-semibold text-text tabular-nums">
                    {returnedCount}
                  </p>
                </div>
              </div>

              {myRecords.length > 0 && (
                <div className="space-y-2">
                  {myRecords.slice(0, 4).map((rec) => (
                    <div
                      key={rec.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-surface-muted px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-text">
                          {rec.componentName}
                        </p>
                        <p className="text-xs text-muted">
                          {rec.id} · Qty {rec.quantity} · Requested{' '}
                          {rec.requestDate}
                        </p>
                      </div>
                      <StatusBadge status={rec.status} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-md border border-border bg-surface-muted p-3.5">
                <p className="text-xs text-muted">Pending Approvals</p>
                <p className="mt-1 text-xl font-semibold text-text tabular-nums">
                  {pendingRequests.length}
                </p>
              </div>
              <div className="rounded-md border border-border bg-surface-muted p-3.5">
                <p className="text-xs text-muted">Registered Students</p>
                <p className="mt-1 text-xl font-semibold text-text tabular-nums">
                  {studentsList.length}
                </p>
              </div>
              <div className="rounded-md border border-border bg-surface-muted p-3.5">
                <p className="text-xs text-muted">Faculty Coordinators</p>
                <p className="mt-1 text-xl font-semibold text-text tabular-nums">
                  {facultyList.length}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default ProfilePage
