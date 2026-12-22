/** Mock signed-in user (matches the Figma design). Replace with real auth state. */
export interface CurrentUser {
  name: string
  initials: string
  subtitle: string
  email: string
}

export const CURRENT_USER: CurrentUser = {
  name: 'Aarav Sharma',
  initials: 'AS',
  subtitle: 'B.Tech CSE · Final Year',
  email: 'aarav.sharma@btech.edu',
}
