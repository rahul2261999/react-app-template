// Custom Redux middleware — add logger, analytics tracking, or error reporters here
import type { Middleware } from '@reduxjs/toolkit'

export const loggerMiddleware: Middleware = (_store) => (next) => (action) => {
  if (import.meta.env.DEV) {
    console.log('[action]', action)
  }
  return next(action)
}
