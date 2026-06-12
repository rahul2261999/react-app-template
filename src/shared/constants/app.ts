// App-wide constants — environment-aware values live here
export const APP_NAME = 'React App Template'
export const APP_VERSION = '1.0.0'

export const API_TIMEOUT = 30_000 // ms

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const

export const DATE_FORMATS = {
  DISPLAY: 'MMM d, yyyy',
  DISPLAY_WITH_TIME: 'MMM d, yyyy h:mm a',
  ISO: "yyyy-MM-dd'T'HH:mm:ssxxx",
} as const
