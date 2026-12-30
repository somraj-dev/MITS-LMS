import { useMemo, useState } from 'react'
import {
  initialBorrowingRecords,
  initialComponents,
  initialFacultyList,
  initialLabFiles,
  initialStudentsList,
  initialSystemActivities,
  iotDepartmentInfo,
} from '../data/adminMockData'
import { IOT_CATEGORIES } from '../data/adminNavigation'
import { AdminDataContext } from './useAdminData'

const STATE_STORAGE_KEY = 'mits_lms_iot_state_v2'
const LEGACY_STORAGE_KEY = 'mits_lms_iot_state_v1'

function todayIsoDate() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function computeComponentStatus(availableQty, minThreshold) {
  if (availableQty <= 0) return 'Out of Stock'
  if (availableQty <= minThreshold) return 'Low Stock'
  return 'Available'
}

function generatePartCode(category, name) {
  const prefixMap = {
    Sensors: 'SEN',
    Actuators: 'ACT',
    Microcontrollers: 'MCU',
    'Other Components': 'OTH',
  }
  const prefix = prefixMap[category] ?? 'IOT'
  const slug = name
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 8)
  const suffix = Date.now().toString().slice(-3)
  return `${prefix}-${slug || 'CMP'}-${suffix}`
}

function enrichStoredComponents(storedList) {
  const defaultsById = new Map(initialComponents.map((c) => [c.id, c]))
  return storedList.map((item) => {
    const def = defaultsById.get(item.id)
    if (!def) return item
    return {
      ...def,
      ...item,
      specifications: item.specifications ?? def.specifications,
      workingPrinciple: item.workingPrinciple ?? def.workingPrinciple,
      applications: item.applications ?? def.applications,
    }
  })
}

function loadInitialState() {
  try {
    const rawLocal = localStorage.getItem(STATE_STORAGE_KEY)
    const rawLegacy = !rawLocal ? sessionStorage.getItem(LEGACY_STORAGE_KEY) : null
    const raw = rawLocal || rawLegacy
    if (raw) {
      const parsed = JSON.parse(raw)
      if (
        Array.isArray(parsed.components) &&
        Array.isArray(parsed.borrowingRecords) &&
        Array.isArray(parsed.activities)
      ) {
        return {
          components: enrichStoredComponents(parsed.components),
          borrowingRecords: parsed.borrowingRecords,
          activities: parsed.activities,
        }
      }
    }
  } catch {
    // Fallback to initial mock data when storage is unavailable.
  }

  return {
    components: initialComponents,
    borrowingRecords: initialBorrowingRecords,
    activities: initialSystemActivities,
  }
}

/**
 * Provides synchronized IoT Department inventory, dynamic component metadata/images,
 * borrowing requests, and Borrowed Components register state across portals.
 */
export function AdminDataProvider({ children }) {
  const initialState = useMemo(() => loadInitialState(), [])

  const [components, setComponents] = useState(initialState.components)
  const [borrowingRecords, setBorrowingRecords] = useState(
    initialState.borrowingRecords,
  )
  const [activities, setActivities] = useState(initialState.activities)
  const [storageWarning, setStorageWarning] = useState('')
  const [labFiles] = useState(initialLabFiles)
  const [facultyList] = useState(initialFacultyList)
  const [studentsList] = useState(initialStudentsList)

  function persistState(nextComponents, nextBorrowingRecords, nextActivities) {
    try {
      localStorage.setItem(
        STATE_STORAGE_KEY,
        JSON.stringify({
          components: nextComponents,
          borrowingRecords: nextBorrowingRecords,
          activities: nextActivities,
        }),
      )
      setStorageWarning('')
      return true
    } catch {
      setStorageWarning(
        'Browser local storage limit reached. Large uploaded images may not persist across page refreshes.',
      )
      return false
    }
  }

  function appendActivity(prevActivities, action, actor = 'IoT Dept ERP', category = 'Inventory') {
    return [
      {
        id: `ACT-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        action,
        actor,
        category,
        timestamp: 'Just now',
      },
      ...prevActivities,
    ]
  }

  function addComponent(payload) {
    const totalQty = Number(payload.totalQty)
    const damagedQty = Number(payload.damagedQty ?? 0)
    const minThreshold = Number(payload.minThreshold ?? 10)

    if (!payload.name || !payload.name.trim()) {
      return { ok: false, error: 'Component name is required.' }
    }

    if (
      !Number.isInteger(totalQty) ||
      !Number.isInteger(damagedQty) ||
      totalQty < 0 ||
      damagedQty < 0
    ) {
      return {
        ok: false,
        error: 'Quantities must be zero or positive whole numbers.',
      }
    }

    if (damagedQty > totalQty) {
      return {
        ok: false,
        error: 'Damaged quantity cannot exceed total quantity.',
      }
    }

    const rawSku = payload.sku?.trim()
    const sku = rawSku
      ? rawSku.toUpperCase()
      : generatePartCode(payload.category, payload.name)

    const duplicate = components.some(
      (c) => c.sku.toLowerCase() === sku.toLowerCase(),
    )
    if (duplicate) {
      return {
        ok: false,
        error: `A component with part code "${sku}" already exists.`,
      }
    }

    const availableQty = totalQty - damagedQty
    const newComponent = {
      id: `CMP-${Date.now().toString().slice(-6)}`,
      sku,
      name: payload.name.trim(),
      category: payload.category,
      department: 'IoT',
      image: payload.image || '',
      description: payload.description?.trim() || '',
      specifications: payload.specifications?.trim() || '',
      workingPrinciple: payload.workingPrinciple?.trim() || '',
      applications: payload.applications?.trim() || '',
      totalQty,
      borrowedQty: 0,
      damagedQty,
      availableQty,
      minThreshold: Math.max(0, minThreshold),
      lastAudited: todayIsoDate(),
      status: computeComponentStatus(availableQty, minThreshold),
    }

    const nextComponents = [newComponent, ...components]
    const nextActivities = appendActivity(
      activities,
      `Added ${newComponent.name} (${newComponent.sku}) · Category: ${newComponent.category} · Total: ${totalQty}`,
      payload.actor || 'IoT Dept ERP',
      'Inventory',
    )
    setComponents(nextComponents)
    setActivities(nextActivities)
    persistState(nextComponents, borrowingRecords, nextActivities)
    return { ok: true, component: newComponent }
  }

  function updateComponent(componentId, updates) {
    const existing = components.find((c) => c.id === componentId)
    if (!existing) {
      return { ok: false, error: 'Component not found.' }
    }

    if (!updates.name || !updates.name.trim()) {
      return { ok: false, error: 'Component name is required.' }
    }

    const totalQty = Number(updates.totalQty)
    const damagedQty = Number(updates.damagedQty ?? existing.damagedQty)
    const minThreshold = Number(updates.minThreshold ?? existing.minThreshold)

    if (
      !Number.isInteger(totalQty) ||
      !Number.isInteger(damagedQty) ||
      totalQty < 0 ||
      damagedQty < 0
    ) {
      return {
        ok: false,
        error: 'Quantities must be zero or positive whole numbers.',
      }
    }

    if (totalQty < existing.borrowedQty + damagedQty) {
      return {
        ok: false,
        error: `Total quantity (${totalQty}) cannot be less than Borrowed (${existing.borrowedQty}) + Damaged (${damagedQty}).`,
      }
    }

    const sku = (updates.sku?.trim() || existing.sku).toUpperCase()
    const duplicate = components.some(
      (c) => c.id !== componentId && c.sku.toLowerCase() === sku.toLowerCase(),
    )
    if (duplicate) {
      return {
        ok: false,
        error: `Part code "${sku}" is already assigned to another component.`,
      }
    }

    const availableQty = totalQty - existing.borrowedQty - damagedQty
    const nextName = updates.name.trim()

    const nextComponents = components.map((cmp) =>
      cmp.id === componentId
        ? {
            ...cmp,
            sku,
            name: nextName,
            category: updates.category ?? cmp.category,
            image: updates.image !== undefined ? updates.image : cmp.image,
            description:
              updates.description !== undefined
                ? updates.description.trim()
                : cmp.description,
            specifications:
              updates.specifications !== undefined
                ? updates.specifications.trim()
                : cmp.specifications,
            workingPrinciple:
              updates.workingPrinciple !== undefined
                ? updates.workingPrinciple.trim()
                : cmp.workingPrinciple,
            applications:
              updates.applications !== undefined
                ? updates.applications.trim()
                : cmp.applications,
            totalQty,
            damagedQty,
            availableQty,
            minThreshold: Math.max(0, minThreshold),
            lastAudited: todayIsoDate(),
            status: computeComponentStatus(availableQty, minThreshold),
          }
        : cmp,
    )
    const nextActivities = appendActivity(
      activities,
      `Updated ${nextName} (Available: ${availableQty}/${totalQty})`,
      updates.actor || 'IoT Dept ERP',
      'Inventory',
    )
    setComponents(nextComponents)
    setActivities(nextActivities)
    persistState(nextComponents, borrowingRecords, nextActivities)
    return { ok: true }
  }

  function getDeleteSafety(componentId) {
    const existing = components.find((c) => c.id === componentId)
    if (!existing) {
      return { canDelete: false, reason: 'Component not found.' }
    }

    if (existing.borrowedQty > 0) {
      return {
        canDelete: false,
        reason: `Cannot delete "${existing.name}" while ${existing.borrowedQty} unit(s) are currently borrowed.`,
      }
    }

    const linkedRecords = borrowingRecords.filter(
      (r) =>
        r.componentId === existing.id ||
        r.componentName.toLowerCase() === existing.name.toLowerCase(),
    )
    if (linkedRecords.length > 0) {
      return {
        canDelete: false,
        reason: `Cannot delete "${existing.name}" because ${linkedRecords.length} borrowing record(s) reference this component.`,
      }
    }

    return { canDelete: true, reason: '' }
  }

  function deleteComponent(componentId, actorLabel = 'Admin ERP') {
    const existing = components.find((c) => c.id === componentId)
    const safety = getDeleteSafety(componentId)
    if (!safety.canDelete || !existing) {
      return { ok: false, error: safety.reason || 'Unable to delete component.' }
    }

    const nextComponents = components.filter((c) => c.id !== componentId)
    const nextActivities = appendActivity(
      activities,
      `Deleted component ${existing.name} (${existing.sku})`,
      actorLabel,
      'Alert',
    )
    setComponents(nextComponents)
    setActivities(nextActivities)
    persistState(nextComponents, borrowingRecords, nextActivities)
    return { ok: true }
  }

  function submitBorrowRequest({
    borrowerName,
    borrowerId,
    componentId,
    quantity,
    expectedReturnDate,
    purpose,
  }) {
    const qty = Number(quantity)
    const component = components.find((c) => c.id === componentId)
    if (!component) {
      return { ok: false, error: 'Selected component could not be found.' }
    }
    if (!Number.isInteger(qty) || qty < 1) {
      return { ok: false, error: 'Quantity must be at least 1.' }
    }
    if (qty > component.availableQty) {
      return {
        ok: false,
        error: `Only ${component.availableQty} unit(s) of ${component.name} are currently available.`,
      }
    }
    if (!expectedReturnDate) {
      return { ok: false, error: 'Please select an expected return date.' }
    }

    const newRequest = {
      id: `REQ-${Date.now().toString().slice(-5)}`,
      borrowerName,
      borrowerId,
      borrowerRole: 'Student',
      department: 'IoT',
      componentId: component.id,
      componentName: component.name,
      category: component.category,
      quantity: qty,
      requestDate: todayIsoDate(),
      issueDate: null,
      expectedReturnDate,
      returnDate: null,
      purpose: purpose?.trim() || 'IoT laboratory coursework',
      status: 'Pending',
    }

    const nextRecords = [newRequest, ...borrowingRecords]
    const nextActivities = appendActivity(
      activities,
      `Submitted borrow request ${newRequest.id} for ${component.name} (Qty: ${qty})`,
      `${borrowerName} (${borrowerId})`,
      'Borrowing',
    )
    setBorrowingRecords(nextRecords)
    setActivities(nextActivities)
    persistState(components, nextRecords, nextActivities)
    return { ok: true, request: newRequest }
  }

  function updateBorrowingStatus(requestId, nextStatus, actorLabel = 'IoT Dept ERP') {
    const target = borrowingRecords.find((item) => item.id === requestId)
    if (!target || target.status === nextStatus) {
      return { ok: false, error: 'Request not found or already updated.' }
    }

    const matchedComponent = components.find(
      (cmp) => cmp.id === target.componentId || cmp.name === target.componentName,
    )

    if (nextStatus === 'Issued') {
      if (!matchedComponent || matchedComponent.availableQty < target.quantity) {
        return {
          ok: false,
          error: `Insufficient available stock to approve ${target.id} (requested ${target.quantity}, available ${matchedComponent?.availableQty ?? 0}).`,
        }
      }
    }

    const today = todayIsoDate()

    const nextRecords = borrowingRecords.map((record) => {
      if (record.id !== requestId) return record
      if (nextStatus === 'Issued') {
        return { ...record, status: 'Issued', issueDate: today }
      }
      if (nextStatus === 'Returned') {
        return { ...record, status: 'Returned', returnDate: today }
      }
      return { ...record, status: nextStatus }
    })

    let nextComponents = components
    if (nextStatus === 'Issued' || nextStatus === 'Returned') {
      const delta = nextStatus === 'Issued' ? target.quantity : -target.quantity
      nextComponents = components.map((cmp) => {
        if (cmp.id !== target.componentId && cmp.name !== target.componentName) {
          return cmp
        }
        const nextBorrowed = Math.max(0, cmp.borrowedQty + delta)
        const nextAvailable = Math.max(
          0,
          cmp.totalQty - nextBorrowed - cmp.damagedQty,
        )
        return {
          ...cmp,
          borrowedQty: nextBorrowed,
          availableQty: nextAvailable,
          status: computeComponentStatus(nextAvailable, cmp.minThreshold),
        }
      })
    }

    const verbMap = {
      Issued: 'Approved & issued',
      Rejected: 'Rejected',
      Returned: 'Marked returned',
    }
    const verb = verbMap[nextStatus] ?? `Updated (${nextStatus})`
    const nextActivities = appendActivity(
      activities,
      `${verb} ${target.id} · ${target.componentName} (Qty: ${target.quantity})`,
      actorLabel,
      'Borrowing',
    )

    setBorrowingRecords(nextRecords)
    setComponents(nextComponents)
    setActivities(nextActivities)
    persistState(nextComponents, nextRecords, nextActivities)
    return { ok: true }
  }

  const categorySummaries = useMemo(() => {
    return IOT_CATEGORIES.map((cat) => {
      const items = components.filter((c) => c.category === cat.id)
      const totalUnits = items.reduce((sum, c) => sum + c.totalQty, 0)
      const availableUnits = items.reduce((sum, c) => sum + c.availableQty, 0)
      const borrowedUnits = items.reduce((sum, c) => sum + c.borrowedQty, 0)
      const damagedUnits = items.reduce((sum, c) => sum + c.damagedQty, 0)
      return {
        ...cat,
        itemCount: items.length,
        totalUnits,
        availableUnits,
        borrowedUnits,
        damagedUnits,
      }
    })
  }, [components])

  const borrowedComponents = useMemo(
    () =>
      borrowingRecords.filter(
        (r) => r.status === 'Issued' || r.status === 'Overdue',
      ),
    [borrowingRecords],
  )

  const pendingRequests = useMemo(
    () => borrowingRecords.filter((r) => r.status === 'Pending'),
    [borrowingRecords],
  )

  const summaryStats = useMemo(() => {
    const totalComponents = components.reduce((sum, c) => sum + c.totalQty, 0)
    const availableComponents = components.reduce(
      (sum, c) => sum + c.availableQty,
      0,
    )
    const currentlyBorrowed = components.reduce(
      (sum, c) => sum + c.borrowedQty,
      0,
    )
    const damagedComponents = components.reduce(
      (sum, c) => sum + c.damagedQty,
      0,
    )

    return {
      totalItems: components.length,
      totalCategories: IOT_CATEGORIES.length,
      totalComponents,
      availableComponents,
      currentlyBorrowed,
      damagedComponents,
      pendingBorrowRequests: pendingRequests.length,
      activeBorrowedRecords: borrowedComponents.length,
    }
  }, [borrowedComponents.length, components, pendingRequests.length])

  return (
    <AdminDataContext.Provider
      value={{
        departmentInfo: iotDepartmentInfo,
        components,
        borrowingRecords,
        borrowedComponents,
        pendingRequests,
        categorySummaries,
        labFiles,
        facultyList,
        studentsList,
        activities,
        summaryStats,
        storageWarning,
        addComponent,
        updateComponent,
        getDeleteSafety,
        deleteComponent,
        submitBorrowRequest,
        updateBorrowingStatus,
      }}
    >
      {children}
    </AdminDataContext.Provider>
  )
}
