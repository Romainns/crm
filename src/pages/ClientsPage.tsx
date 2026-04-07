import { useState } from 'react'
import { useData } from '../context/DataContext'
import type { Client } from '../types/entities'

const initialForm = {
    name: '',
    email: '',
    phone: '',
    city: '',
}

export default function ClientsPage() {
    const { clients, addClient, updateClient, deleteClient } = useData()
    const [form, setForm] = useState(initialForm)
    const [editingClient, setEditingClient] = useState<Client | null>(null)
    const [error, setError] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!form.name.trim() || !form.email.trim()) {
        setError('Le nom et l’email sont obligatoires.')
        return
        }

        setError('')

        if (editingClient) {
        updateClient(editingClient.id, form)
        setEditingClient(null)
        } else {
        addClient(form)
        }

        setForm(initialForm)
    }

    const handleEdit = (client: Client) => {
        setEditingClient(client)
        setError('')
        setForm({
        name: client.name,
        email: client.email,
        phone: client.phone,
        city: client.city,
        })
    }

    return (
        <section className="page-section">
        <div className="form-card">
            <h2 style={{ marginBottom: '1rem' }}>
            {editingClient ? 'Modifier un client' : 'Ajouter un client'}
            </h2>

            <form className="form-grid" onSubmit={handleSubmit}>
            <input className="input" name="name" placeholder="Nom" value={form.name} onChange={handleChange} />
            <input className="input" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
            <input className="input" name="phone" placeholder="Téléphone" value={form.phone} onChange={handleChange} />
            <input className="input" name="city" placeholder="Ville" value={form.city} onChange={handleChange} />

            {error && <p className="form-error">{error}</p>}

            <div className="actions-row">
                <button className="btn btn--primary" type="submit">
                {editingClient ? 'Enregistrer' : 'Ajouter'}
                </button>

                {editingClient && (
                <button
                    className="btn btn--secondary"
                    type="button"
                    onClick={() => {
                    setEditingClient(null)
                    setError('')
                    setForm(initialForm)
                    }}
                >
                    Annuler
                </button>
                )}
            </div>
            </form>
        </div>

        <div className="list-grid">
            {clients.length === 0 ? (
            <div className="empty-state">
                <p>Aucun client pour le moment.</p>
            </div>
            ) : (
            clients.map((client) => (
                <article key={client.id} className="entity-card">
                <p><strong>{client.name}</strong></p>
                <p>{client.email}</p>
                <p>{client.phone}</p>
                <p>{client.city}</p>

                <div className="actions-row" style={{ marginTop: '1rem' }}>
                    <button className="btn btn--secondary" onClick={() => handleEdit(client)}>
                    Modifier
                    </button>
                    <button className="btn btn--danger" onClick={() => deleteClient(client.id)}>
                    Supprimer
                    </button>
                </div>
                </article>
            ))
            )}
        </div>
        </section>
    )
}