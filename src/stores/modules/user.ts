import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { UserInfo } from '@/types/user'

export const useUserStore = defineStore(
  'user',
  () => {
    const token = ref<string>('')
    const userInfo = ref<UserInfo | null>(null)

    const isLoggedIn = computed(() => !!token.value)
    const username = computed(() => userInfo.value?.username || '')

    function setToken(newToken: string) {
      token.value = newToken
    }

    function setUserInfo(info: UserInfo | null) {
      userInfo.value = info
    }

    function login(newToken: string, info: UserInfo) {
      token.value = newToken
      userInfo.value = info
    }

    function logout() {
      token.value = ''
      userInfo.value = null
    }

    return {
      token,
      userInfo,
      isLoggedIn,
      username,
      setToken,
      setUserInfo,
      login,
      logout
    }
  },
  {
    persist: {
      key: 'user-store',
      storage: localStorage,
      paths: ['token', 'userInfo']
    }
  }
)
