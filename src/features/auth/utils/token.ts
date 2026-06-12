// Token helpers — encode/decode JWT payload without a library dependency
export function decodeJwtPayload<T = Record<string, unknown>>(token: string): T {
  const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
  return JSON.parse(atob(base64)) as T
}

export function isTokenExpired(token: string): boolean {
  try {
    const { exp } = decodeJwtPayload<{ exp: number }>(token)
    return Date.now() >= exp * 1000
  } catch {
    return true
  }
}
