import type { UserRole } from './auth'

export interface AdminUser {
    id: number
    name: string
    email: string
    role: UserRole
}