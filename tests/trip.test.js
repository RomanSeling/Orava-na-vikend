// @vitest-environment jsdom
import { beforeEach, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { places } from '../src/data/places'
import { useTripStore } from '../src/stores/trip'
import { STORAGE_KEY } from '../src/utils/storage'

const [first, second] = places
const date = '2028-02-29'

beforeEach(() => {
  localStorage.clear()
  setActivePinia(createPinia())
})

it('obnoví obľúbené miesta a plán po opätovnom načítaní', () => {
  const trip = useTripStore()
  trip.toggleFavorite(first.id)
  trip.addPlace(second.id, date)

  setActivePinia(createPinia())
  const restored = useTripStore()
  expect(restored.favorites).toEqual([first.id])
  expect(restored.selectedDate).toBe(date)
  expect(restored.dayPlaces).toEqual([second])
})

it('odmietne duplicity, neexistujúce miesta a neplatné dátumy', () => {
  const trip = useTripStore()
  expect(trip.addPlace(first.id, date)).toBe(true)
  expect(trip.addPlace(first.id, date)).toBe(false)
  expect(trip.addPlace('unknown', date)).toBe(false)
  expect(trip.addPlace(second.id, '2027-02-29')).toBe(false)
  expect(trip.totalStops).toBe(1)
})

it('zmení poradie zastávok a po odstránení poslednej vyčistí deň', () => {
  const trip = useTripStore()
  trip.addPlace(first.id, date)
  trip.addPlace(second.id, date)
  trip.movePlace(second.id, -1)
  expect(trip.dayPlaces).toEqual([second, first])
  trip.removePlace(first.id)
  expect(trip.dayDuration).toBe(second.duration)
  trip.removePlace(second.id)
  expect(trip.plannedDates).toEqual([])
})

it('pri poškodenom zázname načíta prázdny plán a oznámi chybu', () => {
  localStorage.setItem(STORAGE_KEY, '{')
  const trip = useTripStore()
  expect(trip.storageError).toBe(true)
  expect(trip.totalStops).toBe(0)
})
