export interface IAuthenticatedUser {
  id: number
  first_name: string
  last_name: string
  email: string
  is_ambassador: boolean
  revenue: number
}

export interface IUser extends Omit<IAuthenticatedUser, 'revenue'> {}