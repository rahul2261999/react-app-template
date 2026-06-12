// Axios instance — all API calls should go through this client
import axios from 'axios'
import { API_TIMEOUT } from '@/shared/constants/app'
import { attachInterceptors } from './interceptors'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api',
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
})

attachInterceptors(apiClient)
