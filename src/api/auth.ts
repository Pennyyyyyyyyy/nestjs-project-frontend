import { apiClient } from './client'

export type User = {
  id: number
  email: string
  name: string | null
}

export type LoginResponse = {
  message: string
  accessToken: string
  user: User
}

export type RegisterResponse = {
  message: string
  user: User
}

export function register(data: { email: string; password: string; name?: string }) {
  return apiClient.post<RegisterResponse>('/auth/register', data).then((r) => r.data)
}

export function login(data: { email: string; password: string }) {
  return apiClient.post<LoginResponse>('/auth/login', data).then((r) => r.data)
}