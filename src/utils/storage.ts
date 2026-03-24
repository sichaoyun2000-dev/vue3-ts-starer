const storage = {
  /**
   * 本地存储 - 获取
   */
  get(key: string) {
    const value = localStorage.getItem(key)
    if (!value) return null
    try {
      return JSON.parse(value)
    } catch {
      return value
    }
  },

  /**
   * 本地存储 - 设置
   */
  set(key: string, value: any) {
    if (typeof value === 'object') {
      value = JSON.stringify(value)
    }
    localStorage.setItem(key, value)
  },

  /**
   * 本地存储 - 删除
   */
  remove(key: string) {
    localStorage.removeItem(key)
  },

  /**
   * 本地存储 - 清空所有
   */
  clear() {
    localStorage.clear()
  }
}

export const sessionStorage = {
  /**
   * 会话存储 - 获取
   */
  get(key: string) {
    const value = window.sessionStorage.getItem(key)
    if (!value) return null
    try {
      return JSON.parse(value)
    } catch {
      return value
    }
  },

  /**
   * 会话存储 - 设置
   */
  set(key: string, value: any) {
    if (typeof value === 'object') {
      value = JSON.stringify(value)
    }
    window.sessionStorage.setItem(key, value)
  },

  /**
   * 会话存储 - 删除
   */
  remove(key: string) {
    window.sessionStorage.removeItem(key)
  },

  /**
   * 会话存储 - 清空
   */
  clear() {
    window.sessionStorage.clear()
  }
}

export default storage
