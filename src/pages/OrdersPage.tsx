import { useState } from 'react'
import { useData } from '../context/DataContext'
import type { Order, OrderItem, OrderStatus } from '../types/entities'

const initialForm = {
    clientId: 0,
    products: [{ productId: 0, quantity: 1 }],
    status: 'en cours' as OrderStatus,
}

export default function OrdersPage() {
    const { orders, clients, products, addOrder, updateOrder, deleteOrder } = useData()

    const [form, setForm] = useState(initialForm)
    const [editingOrder, setEditingOrder] = useState<Order | null>(null)
    const [error, setError] = useState('')

    const handleClientChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setForm((prev) => ({
        ...prev,
        clientId: Number(e.target.value),
        }))
    }

    const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setForm((prev) => ({
        ...prev,
        status: e.target.value as OrderStatus,
        }))
    }

    const handleProductRowChange = (index: number, field: keyof OrderItem, value: number) => {
        setForm((prev) => ({
        ...prev,
        products: prev.products.map((item, i) =>
            i === index ? { ...item, [field]: value } : item
        ),
        }))
    }

    const addProductRow = () => {
        setForm((prev) => ({
        ...prev,
        products: [...prev.products, { productId: 0, quantity: 1 }],
        }))
    }

    const removeProductRow = (index: number) => {
        setForm((prev) => ({
        ...prev,
        products: prev.products.filter((_, i) => i !== index),
        }))
    }

    const resetForm = () => {
        setForm(initialForm)
        setEditingOrder(null)
        setError('')
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const cleanedProducts = form.products.filter(
        (item) => item.productId !== 0 && item.quantity > 0
        )

        if (!form.clientId) {
        setError('Veuillez sélectionner un client.')
        return
        }

        if (cleanedProducts.length === 0) {
        setError('Veuillez ajouter au moins un produit valide.')
        return
        }

        setError('')

        const payload = {
        clientId: form.clientId,
        products: cleanedProducts,
        status: form.status,
        }

        if (editingOrder) {
        updateOrder(editingOrder.id, payload)
        } else {
        addOrder(payload)
        }

        resetForm()
    }

    const handleEdit = (order: Order) => {
        setEditingOrder(order)
        setError('')
        setForm({
        clientId: order.clientId,
        products: order.products,
        status: order.status,
        })
    }

    return (
        <section className="page-section">
        <div className="form-card">
            <h2 style={{ marginBottom: '1rem' }}>
            {editingOrder ? 'Modifier une commande' : 'Créer une commande'}
            </h2>

            <form className="form-grid" onSubmit={handleSubmit}>
            <select className="select" value={form.clientId} onChange={handleClientChange}>
                <option value={0}>Sélectionner un client</option>
                {clients.map((client) => (
                <option key={client.id} value={client.id}>
                    {client.name}
                </option>
                ))}
            </select>

            <select className="select" value={form.status} onChange={handleStatusChange}>
                <option value="en cours">En cours</option>
                <option value="livrée">Livrée</option>
            </select>

            <div className="list-grid">
                {form.products.map((item, index) => (
                <div key={index} className="entity-card">
                    <div className="form-grid">
                    <select
                        className="select"
                        value={item.productId}
                        onChange={(e) =>
                        handleProductRowChange(index, 'productId', Number(e.target.value))
                        }
                    >
                        <option value={0}>Sélectionner un produit</option>
                        {products.map((product) => (
                        <option key={product.id} value={product.id}>
                            {product.name}
                        </option>
                        ))}
                    </select>

                    <input
                        className="input"
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                        handleProductRowChange(index, 'quantity', Number(e.target.value))
                        }
                    />

                    {form.products.length > 1 && (
                        <button
                        className="btn btn--danger"
                        type="button"
                        onClick={() => removeProductRow(index)}
                        >
                        Supprimer cette ligne
                        </button>
                    )}
                    </div>
                </div>
                ))}
            </div>

            {error && <p className="form-error">{error}</p>}

            <div className="actions-row">
                <button className="btn btn--secondary" type="button" onClick={addProductRow}>
                Ajouter un produit
                </button>

                <button className="btn btn--primary" type="submit">
                {editingOrder ? 'Enregistrer' : 'Créer'}
                </button>

                {editingOrder && (
                <button className="btn btn--secondary" type="button" onClick={resetForm}>
                    Annuler
                </button>
                )}
            </div>
            </form>
        </div>

        <div className="list-grid">
            {orders.length === 0 ? (
            <div className="empty-state">
                <p>Aucune commande enregistrée.</p>
            </div>
            ) : (
            orders.map((order) => {
                const client = clients.find((c) => c.id === order.clientId)

                return (
                <article key={order.id} className="entity-card">
                    <p><strong>Commande #{order.id}</strong></p>
                    <p>Client : {client?.name ?? 'Inconnu'}</p>
                    <p>
                    Statut :{' '}
                    <span
                        className={
                        order.status === 'livrée'
                            ? 'status status--delivered'
                            : 'status status--pending'
                        }
                    >
                        {order.status}
                    </span>
                    </p>

                    <ul style={{ marginTop: '1rem' }}>
                    {order.products.map((item, index) => {
                        const product = products.find((p) => p.id === item.productId)

                        return (
                        <li key={index} style={{ marginBottom: '0.5rem' }}>
                            {product?.name ?? 'Produit inconnu'} x {item.quantity}
                        </li>
                        )
                    })}
                    </ul>

                    <div className="actions-row" style={{ marginTop: '1rem' }}>
                    <button className="btn btn--secondary" onClick={() => handleEdit(order)}>
                        Modifier
                    </button>
                    <button className="btn btn--danger" onClick={() => deleteOrder(order.id)}>
                        Supprimer
                    </button>
                    </div>
                </article>
                )
            })
            )}
        </div>
        </section>
    )
}