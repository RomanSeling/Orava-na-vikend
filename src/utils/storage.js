import { placesById } from '../data/places'
import { isValidDate, today } from './dates'

export const STORAGE_KEY = 'orava-na-vikend:v1'
export const defaultState = () => ({ favorites: [], plans: {}, selectedDate: today() })

export function sanitizeState(value) {
  const result = defaultState()
  if (!value || typeof value !== 'object') return result
  const validIds = (ids) =>
    Array.isArray(ids)
      ? [...new Set(ids.filter((id) => typeof id === 'string' && Object.hasOwn(placesById, id)))]
      : []
  result.favorites = validIds(value.favorites)
  if (isValidDate(value.selectedDate)) result.selectedDate = value.selectedDate
  if (value.plans && typeof value.plans === 'object' && !Array.isArray(value.plans)) {
    for (const [date, ids] of Object.entries(value.plans)) {
      if (isValidDate(date)) {
        const valid = validIds(ids)
        if (valid.length) result.plans[date] = valid
      }
    }
  }
  return result
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return { state: sanitizeState(raw ? JSON.parse(raw) : null), error: false }
  } catch {
    return { state: defaultState(), error: true }
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}
