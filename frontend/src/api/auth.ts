import request from './request'
import type { LoginRequest, RegisterRequest, User, Result } from '@/types'

export function login(data: LoginRequest) {
  return request.post<Result<{ token: string; user: User }>>('/auth/login', data)
}

export function register(data: RegisterRequest) {
  return request.post<Result<null>>('/auth/register', data)
}

export function getUserInfo() {
  return request.get<Result<User>>('/user/info')
}

export function updateUserInfo(data: Partial<User>) {
  return request.put<Result<User>>('/user/info', data)
}
