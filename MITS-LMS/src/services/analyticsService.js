/**
 * Centralized analytics calculation service for MITS-LMS.
 *
 * All metrics are derived strictly from existing application records
 * (`components`, `borrowingRecords`, `studentsList`, `facultyList`).
 * No fabricated historical trends, login counts, or synthetic transactions are generated.
 */

export const DATE_RANGE_OPTIONS = [
  { id: 'ALL', label: 'All Time', days: null },
  { id: '7D', label: 'Last 7 Days', days: 7 },
  { id: '30D', label: 'Last 30 Days', days: 30 },
  { id: '90D', label: 'Last 90 Days', days: 90 },
  { id: '180D', label: 'Last 6 Months', days: 180 },
  { id: '365D', label: 'Last 1 Year', days: 365 },
]

export const SEMANTIC_COLORS = {
  activity: '#244B73',
  available: '#23845B',
  pending: '#B7791F',
  danger: '#C44747',
  inactive: '#667085',
  borrowed: '#3B82F6',
}

function parseIsoDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return null
  const parsed = new Date(`${dateStr}T00:00:00`)
  return Number.isNaN(parsed.getTime()) ? null : parsed
}

function getLatestRecordDate(records) {
  let latest = null
  for (const r of records) {
    for (const field of ['requestDate', 'issueDate', 'returnDate', 'expectedReturnDate']) {
      const d = parseIsoDate(r?.[field])
      if (d && (!latest || d > latest)) latest = d
    }
  }
  return latest ?? new Date()
}

export function filterRecords({
  borrowingRecords = [],
  dateRange = 'ALL',
  category = 'ALL',
  status = 'ALL',
  studentId = 'ALL',
  customStart = '',
  customEnd = '',
}) {
  const refDate = getLatestRecordDate(borrowingRecords)
  const rangeObj = DATE_RANGE_OPTIONS.find((opt) => opt.id === dateRange)
  const startCutoff =
    rangeObj?.days != null
      ? new Date(refDate.getTime() - rangeObj.days * 86400000)
      : parseIsoDate(customStart)
  const endCutoff = customEnd ? parseIsoDate(customEnd) : null

  return borrowingRecords.filter((rec) => {
    if (!rec) return false
    if (category !== 'ALL' && rec.category !== category) return false
    if (status !== 'ALL' && rec.status !== status) return false
    if (
      studentId !== 'ALL' &&
      String(rec.borrowerId).toLowerCase() !== String(studentId).toLowerCase()
    ) {
      return false
    }

    const reqDate = parseIsoDate(rec.requestDate)
    if (startCutoff && reqDate && reqDate < startCutoff) return false
    if (endCutoff && reqDate && reqDate > endCutoff) return false
    return true
  })
}

export function filterComponents({ components = [], category = 'ALL' }) {
  if (category === 'ALL') return components
  return components.filter((c) => c.category === category)
}

export function getOverviewStatistics({
  components = [],
  borrowingRecords = [],
  studentsList = [],
  facultyList = [],
}) {
  const totalEquipmentUnits = components.reduce((s, c) => s + (Number(c.totalQty) || 0), 0)
  const availableEquipmentUnits = components.reduce((s, c) => s + (Number(c.availableQty) || 0), 0)
  const borrowedEquipmentUnits = components.reduce((s, c) => s + (Number(c.borrowedQty) || 0), 0)
  const damagedEquipmentUnits = components.reduce((s, c) => s + (Number(c.damagedQty) || 0), 0)

  const pendingRequests = borrowingRecords.filter((r) => r.status === 'Pending').length
  const approvedRequests = borrowingRecords.filter(
    (r) => r.status === 'Issued' || r.status === 'Returned' || r.status === 'Overdue',
  ).length
  const rejectedRequests = borrowingRecords.filter((r) => r.status === 'Rejected').length
  const activeBorrowings = borrowingRecords.filter(
    (r) => r.status === 'Issued' || r.status === 'Overdue',
  ).length
  const returnedRequests = borrowingRecords.filter((r) => r.status === 'Returned').length
  const overdueBorrowings = borrowingRecords.filter((r) => r.status === 'Overdue').length

  return {
    totalStudents: studentsList.length,
    totalFaculty: facultyList.length,
    totalEquipmentTypes: components.length,
    totalEquipmentUnits,
    availableEquipmentUnits,
    borrowedEquipmentUnits,
    damagedEquipmentUnits,
    availabilityRate:
      totalEquipmentUnits > 0
        ? Math.round((availableEquipmentUnits / totalEquipmentUnits) * 100)
        : 0,
    totalRequests: borrowingRecords.length,
    pendingRequests,
    approvedRequests,
    rejectedRequests,
    activeBorrowings,
    returnedRequests,
    overdueBorrowings,
  }
}

export function getBorrowingTrends(borrowingRecords = []) {
  const bucketMap = new Map()

  for (const rec of borrowingRecords) {
    if (!rec?.requestDate) continue
    const key = rec.requestDate
    const current = bucketMap.get(key) ?? {
      date: key,
      requests: 0,
      approved: 0,
      returned: 0,
      unitsRequested: 0,
    }
    current.requests += 1
    current.unitsRequested += Number(rec.quantity) || 0
    if (rec.status === 'Issued' || rec.status === 'Returned' || rec.status === 'Overdue') {
      current.approved += 1
    }
    if (rec.status === 'Returned') {
      current.returned += 1
    }
    bucketMap.set(key, current)
  }

  return Array.from(bucketMap.values()).sort((a, b) => a.date.localeCompare(b.date))
}

export function getRequestStatusDistribution(borrowingRecords = []) {
  const counts = {
    Pending: 0,
    Issued: 0,
    Returned: 0,
    Overdue: 0,
    Rejected: 0,
  }

  for (const rec of borrowingRecords) {
    if (rec?.status && Object.hasOwn(counts, rec.status)) {
      counts[rec.status] += 1
    }
  }

  const total = borrowingRecords.length
  const colorMap = {
    Pending: SEMANTIC_COLORS.pending,
    Issued: SEMANTIC_COLORS.activity,
    Returned: SEMANTIC_COLORS.available,
    Overdue: SEMANTIC_COLORS.danger,
    Rejected: SEMANTIC_COLORS.inactive,
  }

  return Object.entries(counts)
    .filter(([, value]) => value > 0)
    .map(([name, value]) => ({
      name,
      value,
      percentage: total > 0 ? Math.round((value / total) * 100) : 0,
      color: colorMap[name] ?? SEMANTIC_COLORS.inactive,
    }))
}

export function getEquipmentCategoryDistribution(components = []) {
  const map = new Map()

  for (const cmp of components) {
    const cat = cmp?.category || 'Other'
    const entry = map.get(cat) ?? {
      category: cat,
      itemCount: 0,
      totalQty: 0,
      availableQty: 0,
      borrowedQty: 0,
      damagedQty: 0,
    }
    entry.itemCount += 1
    entry.totalQty += Number(cmp.totalQty) || 0
    entry.availableQty += Number(cmp.availableQty) || 0
    entry.borrowedQty += Number(cmp.borrowedQty) || 0
    entry.damagedQty += Number(cmp.damagedQty) || 0
    map.set(cat, entry)
  }

  return Array.from(map.values()).sort((a, b) => b.totalQty - a.totalQty)
}

export function getMostBorrowedEquipment(borrowingRecords = [], components = [], limit = 10) {
  const byId = new Map(components.map((c) => [c.id, c]))
  const counts = new Map()

  for (const rec of borrowingRecords) {
    if (!rec?.componentId) continue
    const cmp = byId.get(rec.componentId)
    const entry = counts.get(rec.componentId) ?? {
      componentId: rec.componentId,
      name: cmp?.name ?? rec.componentName ?? rec.componentId,
      shortName: (cmp?.name ?? rec.componentName ?? rec.componentId).slice(0, 22),
      category: cmp?.category ?? rec.category ?? 'Other',
      transactions: 0,
      unitsRequested: 0,
      activeBorrowed: Number(cmp?.borrowedQty) || 0,
    }
    entry.transactions += 1
    entry.unitsRequested += Number(rec.quantity) || 0
    counts.set(rec.componentId, entry)
  }

  const sorted = Array.from(counts.values()).sort(
    (a, b) => b.unitsRequested - a.unitsRequested || b.transactions - a.transactions,
  )

  return limit === 'ALL' ? sorted : sorted.slice(0, Number(limit) || 10)
}

export function getStudentActivity(studentsList = [], borrowingRecords = []) {
  const map = new Map()

  for (const student of studentsList) {
    map.set(student.id.toLowerCase(), {
      id: student.id,
      name: student.name,
      semester: student.semester,
      eligibility: student.eligibility,
      requestsSubmitted: 0,
      approvedRequests: 0,
      returnedCount: 0,
      activeBorrowings: 0,
      overdueCount: 0,
      totalUnitsRequested: 0,
    })
  }

  for (const rec of borrowingRecords) {
    const key = String(rec.borrowerId || '').toLowerCase()
    if (!key) continue
    const existing = map.get(key) ?? {
      id: rec.borrowerId,
      name: rec.borrowerName || rec.borrowerId,
      semester: '—',
      eligibility: 'Unknown',
      requestsSubmitted: 0,
      approvedRequests: 0,
      returnedCount: 0,
      activeBorrowings: 0,
      overdueCount: 0,
      totalUnitsRequested: 0,
    }
    existing.requestsSubmitted += 1
    existing.totalUnitsRequested += Number(rec.quantity) || 0
    if (rec.status === 'Issued' || rec.status === 'Returned' || rec.status === 'Overdue') {
      existing.approvedRequests += 1
    }
    if (rec.status === 'Returned') existing.returnedCount += 1
    if (rec.status === 'Issued') existing.activeBorrowings += 1
    if (rec.status === 'Overdue') {
      existing.activeBorrowings += 1
      existing.overdueCount += 1
    }
    map.set(key, existing)
  }

  return Array.from(map.values()).sort(
    (a, b) => b.requestsSubmitted - a.requestsSubmitted || b.activeBorrowings - a.activeBorrowings,
  )
}

export function getOverdueBorrowings(borrowingRecords = []) {
  const refDate = getLatestRecordDate(borrowingRecords)

  return borrowingRecords
    .filter((r) => r.status === 'Overdue')
    .map((r) => {
      const due = parseIsoDate(r.expectedReturnDate)
      const daysOverdue = due
        ? Math.max(1, Math.round((refDate.getTime() - due.getTime()) / 86400000))
        : 0
      return {
        ...r,
        daysOverdue,
      }
    })
    .sort((a, b) => b.daysOverdue - a.daysOverdue)
}

export function getEquipmentUtilization(borrowingRecords = []) {
  const completedDurations = []

  for (const rec of borrowingRecords) {
    const start = parseIsoDate(rec.issueDate)
    const end = parseIsoDate(rec.returnDate)
    if (start && end && end >= start) {
      const days = Math.max(1, Math.round((end.getTime() - start.getTime()) / 86400000))
      completedDurations.push({
        category: rec.category,
        componentName: rec.componentName,
        days,
      })
    }
  }

  const totalBorrowingDays = completedDurations.reduce((s, x) => s + x.days, 0)
  const averageBorrowingDays =
    completedDurations.length > 0
      ? Number((totalBorrowingDays / completedDurations.length).toFixed(1))
      : 0

  return {
    completedLoansCount: completedDurations.length,
    totalBorrowingDays,
    averageBorrowingDays,
  }
}

export function exportRowsToCsv(filename, headers, rows) {
  const escape = (val) => {
    const str = String(val ?? '')
    return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str
  }
  const csv = [
    headers.map(escape).join(','),
    ...rows.map((row) => row.map(escape).join(',')),
  ].join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
