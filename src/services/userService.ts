import type { AdminUser } from '../types/admin'

interface JsonPlaceholderUser {
    id: number
    name: string
    email: string
}

export async function fetchUsers(): Promise<AdminUser[]> {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')

    if (!response.ok) {
        throw new Error('Erreur lors du chargement des utilisateurs')
    }

    const data: JsonPlaceholderUser[] = await response.json()

    return data.map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.id === 1 ? 'admin' : 'user',
    }))
}