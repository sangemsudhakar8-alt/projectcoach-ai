/** App routes. Used by <Link>/<NavLink> and the router table in App.tsx. */
export const ROUTES = {
  home: '/',
  signIn: '/signin',
  signUp: '/signup',
  upload: '/upload',
  dashboard: '/dashboard',
} as const

export type RouteKey = keyof typeof ROUTES
