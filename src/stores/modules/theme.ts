import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

type ThemeMode = 'light' | 'dark'

export const useThemeStore = defineStore(
  'theme',
  () => {
    const mode = ref<ThemeMode>('light')
    const primaryColor = ref('#409EFF')

    const isDark = computed(() => mode.value === 'dark')

    function setMode(newMode: ThemeMode) {
      mode.value = newMode
      applyTheme()
    }

    function setPrimaryColor(color: string) {
      primaryColor.value = color
    }

    function toggleMode() {
      mode.value = mode.value === 'light' ? 'dark' : 'light'
      applyTheme()
    }

    function applyTheme() {
      if (isDark.value) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }

    return {
      mode,
      primaryColor,
      isDark,
      setMode,
      setPrimaryColor,
      toggleMode,
      applyTheme
    }
  },
  {
    persist: {
      key: 'theme-store',
      storage: localStorage,
      paths: ['mode', 'primaryColor']
    }
  }
)
