import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore(
  'app',
  () => {
    const sidebarCollapsed = ref(false)
    const isMobile = ref(false)
    const loading = ref(false)

    function toggleSidebar() {
      sidebarCollapsed.value = !sidebarCollapsed.value
    }

    function setSidebarCollapsed(collapsed: boolean) {
      sidebarCollapsed.value = collapsed
    }

    function setIsMobile(mobile: boolean) {
      isMobile.value = mobile
    }

    function setLoading(status: boolean) {
      loading.value = status
    }

    return {
      sidebarCollapsed,
      isMobile,
      loading,
      toggleSidebar,
      setSidebarCollapsed,
      setIsMobile,
      setLoading
    }
  },
  {
    persist: {
      key: 'app-store',
      storage: localStorage,
      paths: ['sidebarCollapsed']
    }
  }
)
