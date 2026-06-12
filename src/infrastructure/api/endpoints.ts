// API endpoint path constants — update here when backend routes change
export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  USERS: {
    ROOT: '/users',
    BY_ID: (id: string) => `/users/${id}`,
  },
  ORDERS: {
    ROOT: '/orders',
    BY_ID: (id: string) => `/orders/${id}`,
  },
  DASHBOARD: {
    STATS: '/dashboard/stats',
    ACTIVITY: '/dashboard/activity',
  },
} as const
