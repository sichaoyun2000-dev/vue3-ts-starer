import request from '@/utils/request'
import type { LoginParams, LoginResult, UserInfo } from '@/types/user'

/**
 * 登录
 */
export function login(data: LoginParams) {
  return request.post<LoginResult>('/auth/login', data)
}

/**
 * 登出
 */
export function logout() {
  return request.post('/auth/logout')
}

/**
 * 获取当前用户信息
 */
export function getUserInfo() {
  return request.get<UserInfo>('/user/info')
}

/**
 * 获取用户列表
 */
export function getUserList(params: any) {
  return request.get('/user/list', { params })
}
