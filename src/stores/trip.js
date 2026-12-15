import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { placesById } from '../data/places'
import { isValidDate } from '../utils/dates'
import { loadState, saveState } from '../utils/storage'

export const useTripStore = defineStore('trip', () => {
  const loaded = loadState()
  const favorites = ref(loaded.state.favorites)
  const plans = ref(loaded.state.plans)
  const selectedDate = ref(loaded.state.selectedDate)
  const storageError = ref(loaded.error)

  const favoritePlaces = computed(() => favorites.value.map((id) => placesById[id]))
  const dayPlaces = computed(() =>
    (plans.value[selectedDate.value] || []).map((id) => placesById[id]),
  )
  const dayDuration = computed(() =>
    dayPlaces.value.reduce((sum, place) => sum + place.duration, 0),
  )
  const plannedDates = computed(() => Object.keys(plans.value).sort())
  const totalStops = computed(() =>
    Object.values(plans.value).reduce((sum, ids) => sum + ids.length, 0),
  )

  function toggleFavorite(id) {
    if (!Object.hasOwn(placesById, id)) return
    favorites.value = favorites.value.includes(id)
      ? favorites.value.filter((savedId) => savedId !== id)
      : [...favorites.value, id]
  }

  function setDate(date) {
    if (isValidDate(date)) selectedDate.value = date
  }

  function addPlace(id, date) {
    if (!Object.hasOwn(placesById, id) || !isValidDate(date)) return false
    const ids = plans.value[date] || []
    if (ids.includes(id)) return false
    plans.value[date] = [...ids, id]
    selectedDate.value = date
    return true
  }

  function removePlace(id, date = selectedDate.value) {
    if (!Object.hasOwn(plans.value, date)) return
    const remaining = plans.value[date].filter((savedId) => savedId !== id)
    if (remaining.length) plans.value[date] = remaining
    else delete plans.value[date]
  }

  function movePlace(id, direction) {
    if (direction !== -1 && direction !== 1) return
    const ids = [...(plans.value[selectedDate.value] || [])]
    const from = ids.indexOf(id)
    const to = from + direction
    if (from < 0 || to < 0 || to >= ids.length) return
    ;[ids[from], ids[to]] = [ids[to], ids[from]]
    plans.value[selectedDate.value] = ids
  }

  watch(
    [favorites, plans, selectedDate],
    () => {
      storageError.value = !saveState({
        favorites: favorites.value,
        plans: plans.value,
        selectedDate: selectedDate.value,
      })
    },
    { deep: true, flush: 'sync' },
  )

  return {
    favorites,
    plans,
    selectedDate,
    storageError,
    favoritePlaces,
    dayPlaces,
    dayDuration,
    plannedDates,
    totalStops,
    toggleFavorite,
    setDate,
    addPlace,
    removePlace,
    movePlace,
  }
})
