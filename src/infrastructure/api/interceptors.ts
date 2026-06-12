// Request/response interceptors — injects auth token and normalises errors
import type { AxiosInstance, AxiosError } from 'axios'

export function attachInterceptors(client: AxiosInstance) {
  client.interceptors.request.use((config) => {
    const token = localStorage.getItem('accessToken')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  })

  client.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (error.response?.status === 401) {
        localStorage.removeItem('accessToken')
        window.location.href = '/login'
      }
      return Promise.reject(error)
    }
  )
}
