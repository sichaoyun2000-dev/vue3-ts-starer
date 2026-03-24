import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'
import { ElMessage, ElMessageBox } from 'element-plus'
import router from '@/router'
import { pinia } from '@/stores'
import { useUserStore } from '@/stores/modules/user'

interface ResponseData<T = any> {
  code: number
  message: string
  data: T
}

const service: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_API,
  timeout: 15000
})

// 请求拦截器
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const userStore = useUserStore(pinia)
    if (userStore.token && config.headers) {
      config.headers['Authorization'] = `Bearer ${userStore.token}`
    }
    return config
  },
  (error) => {
    console.error('Request error:', error)
    return Promise.reject(error)
  }
)

// 防止多次弹出 401 确认框
let isHandlingUnauthorized = false

// 处理 401 错误
function handleUnauthorized() {
  if (isHandlingUnauthorized) return
  isHandlingUnauthorized = true

  const userStore = useUserStore(pinia)
  ElMessageBox.confirm('登录状态已过期，您可以继续留在该页面，或者重新登录', '系统提示', {
    confirmButtonText: '重新登录',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    userStore.logout()
    router.push('/login')
  }).catch(() => {
    // 用户取消，不做操作
  }).finally(() => {
    isHandlingUnauthorized = false
  })
}

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse<ResponseData>): AxiosResponse<ResponseData> => {
    const res = response.data

    if (res.code !== 200) {
      ElMessage({
        message: res.message || 'Error',
        type: 'error',
        duration: 5 * 1000
      })

      // 401: 未登录或 token 过期
      if (res.code === 401) {
        handleUnauthorized()
      }
      throw new Error(res.message || 'Error')
    }
    return response
  },
  (error) => {
    console.error('Response error:', error)
    // 处理 HTTP 401 状态码
    if (error.response?.status === 401) {
      handleUnauthorized()
    } else {
      ElMessage({
        message: error.message || '网络错误',
        type: 'error',
        duration: 5 * 1000
      })
    }
    return Promise.reject(error)
  }
)

export default service

// 常用请求方法封装
export function request<T = any>(config: AxiosRequestConfig): Promise<ResponseData<T>> {
  return service.request(config).then(res => res.data)
}

export function get<T = any>(url: string, config?: AxiosRequestConfig): Promise<ResponseData<T>> {
  return service.get(url, config).then(res => res.data)
}

export function post<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ResponseData<T>> {
  return service.post(url, data, config).then(res => res.data)
}

export function put<T = any>(url: string, data?: any, config?: AxiosRequestConfig): Promise<ResponseData<T>> {
  return service.put(url, data, config).then(res => res.data)
}

export function del<T = any>(url: string, config?: AxiosRequestConfig): Promise<ResponseData<T>> {
  return service.delete(url, config).then(res => res.data)
}
