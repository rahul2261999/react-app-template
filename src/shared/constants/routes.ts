// Centralised route path constants — import here instead of using raw strings
export const ROUTES = {
  HOME: '/',
  AUTH: {
    LOGIN: '/login',
    REGISTER: '/register',
    FORGOT_PASSWORD: '/forgot-password',
  },
  DASHBOARD: {
    ROOT: '/dashboard',
  },
  USERS: {
    ROOT: '/users',
    DETAIL: '/users/:id',
    detail: (id: string | number) => `/users/${id}`,
  },
  ORDERS: {
    ROOT: '/orders',
    DETAIL: '/orders/:id',
    detail: (id: string | number) => `/orders/${id}`,
  },
} as const
