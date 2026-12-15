import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useUiStore = defineStore('ui', () => {
  const plannerPlaceId = ref(null)
  const toast = ref('')
  let timeout
  function openPlanner(id) {
    plannerPlaceId.value = id
  }
  function closePlanner() {
    plannerPlaceId.value = null
  }
  function notify(message) {
    clearTimeout(timeout)
    toast.value = message
    timeout = setTimeout(() => {
      toast.value = ''
    }, 4000)
  }
  return { plannerPlaceId, toast, openPlanner, closePlanner, notify }
})
