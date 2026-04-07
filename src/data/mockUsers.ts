import type { AuthUser } from '../types/auth'

interface MockUser extends AuthUser {
    password: string
}

export const mockUsers: MockUser[] = [
    {
        id: 1,
        name: 'Admin User',
        email: 'admin@test.com',
        password: 'admin123',
        role: 'admin',
    },
    {
        id: 2,
        name: 'Normal User',
        email: 'user@test.com',
        password: 'user123',
        role: 'user',
    },
]