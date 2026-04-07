import { useEffect, useState } from 'react'
import { fetchUsers } from '../services/userService'
import type { AdminUser } from '../types/admin'
import type { UserRole } from '../types/auth'

const initialForm = {
    name: '',
    email: '',
    role: 'user' as UserRole,
}

export default function AdminUsersPage() {
    const [users, setUsers] = useState<AdminUser[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [form, setForm] = useState(initialForm)

    useEffect(() => {
        const loadUsers = async () => {
        try {
            const data = await fetchUsers()
            setUsers(data)
        } catch {
            setError('Impossible de charger les utilisateurs')
        } finally {
            setLoading(false)
        }
        }

        loadUsers()
    }, [])

    const handleDelete = (id: number) => {
        setUsers((prev) => prev.filter((user) => user.id !== id))
    }

    const handleRoleChange = (id: number, role: UserRole) => {
        setUsers((prev) =>
        prev.map((user) => (user.id === id ? { ...user, role } : user))
        )
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setForm((prev) => ({
        ...prev,
        [name]: value,
        }))
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!form.name.trim() || !form.email.trim()) return

        const newUser: AdminUser = {
        id: Date.now(),
        name: form.name,
        email: form.email,
        role: form.role,
        }

        setUsers((prev) => [...prev, newUser])
        setForm(initialForm)
    }

    return (
        <section className="page-section">
        <div className="form-card">
            <h2 style={{ marginBottom: '1rem' }}>Ajouter un utilisateur</h2>

            <form className="form-grid" onSubmit={handleSubmit}>
            <input className="input" name="name" placeholder="Nom" value={form.name} onChange={handleChange} />
            <input className="input" name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} />

            <select className="select" name="role" value={form.role} onChange={handleChange}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
            </select>

            <div className="actions-row">
                <button className="btn btn--primary" type="submit">
                Ajouter
                </button>
            </div>
            </form>
        </div>

        {loading ? (
            <div className="empty-state">
            <p>Chargement des utilisateurs...</p>
            </div>
        ) : error ? (
            <div className="empty-state">
            <p>{error}</p>
            </div>
        ) : users.length === 0 ? (
            <div className="empty-state">
            <p>Aucun utilisateur disponible.</p>
            </div>
        ) : (
            <div className="list-grid">
            {users.map((user) => (
                <article key={user.id} className="entity-card">
                <p><strong>{user.name}</strong></p>
                <p>{user.email}</p>

                <div style={{ marginTop: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Rôle</label>
                    <select
                    className="select"
                    value={user.role}
                    onChange={(e) => handleRoleChange(user.id, e.target.value as UserRole)}
                    >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                    </select>
                </div>

                <div className="actions-row" style={{ marginTop: '1rem' }}>
                    <button className="btn btn--danger" onClick={() => handleDelete(user.id)}>
                    Supprimer
                    </button>
                </div>
                </article>
            ))}
            </div>
        )}
        </section>
    )
}