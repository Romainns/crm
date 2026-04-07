export type UserRole = 'admin' | 'user'

export interface AuthUser {
    id: number
    name: string
    email: string
    role: UserRole
}

export interface LoginCredentials {
    email: string
    password: string
}