import { useState } from 'react'
import { useData } from '../context/DataContext'
import type { Product } from '../types/entities'

const initialForm = {
    name: '',
    price: 0,
    stock: 0,
    category: '',
}

export default function ProductsPage() {
    const { products, addProduct, updateProduct, deleteProduct } = useData()
    const [form, setForm] = useState(initialForm)
    const [editingProduct, setEditingProduct] = useState<Product | null>(null)
    const [error, setError] = useState('')

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target

        setForm((prev) => ({
        ...prev,
        [name]: name === 'price' || name === 'stock' ? Number(value) : value,
        }))
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!form.name.trim()) {
        setError('Le nom du produit est obligatoire.')
        return
        }

        if (form.price < 0 || form.stock < 0) {
        setError('Le prix et le stock doivent être positifs ou nuls.')
        return
        }

        setError('')

        if (editingProduct) {
        updateProduct(editingProduct.id, form)
        setEditingProduct(null)
        } else {
        addProduct(form)
        }

        setForm(initialForm)
    }

    const handleEdit = (product: Product) => {
        setEditingProduct(product)
        setError('')
        setForm({
        name: product.name,
        price: product.price,
        stock: product.stock,
        category: product.category,
        })
    }

    return (
        <section className="page-section">
        <div className="form-card">
            <h2 style={{ marginBottom: '1rem' }}>
            {editingProduct ? 'Modifier un produit' : 'Ajouter un produit'}
            </h2>

            <form className="form-grid" onSubmit={handleSubmit}>
            <input className="input" name="name" placeholder="Nom" value={form.name} onChange={handleChange} />
            <input className="input" name="price" type="number" placeholder="Prix" value={form.price} onChange={handleChange} />
            <input className="input" name="stock" type="number" placeholder="Stock" value={form.stock} onChange={handleChange} />
            <input className="input" name="category" placeholder="Catégorie" value={form.category} onChange={handleChange} />

            {error && <p className="form-error">{error}</p>}

            <div className="actions-row">
                <button className="btn btn--primary" type="submit">
                {editingProduct ? 'Enregistrer' : 'Ajouter'}
                </button>

                {editingProduct && (
                <button
                    className="btn btn--secondary"
                    type="button"
                    onClick={() => {
                    setEditingProduct(null)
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
            {products.length === 0 ? (
            <div className="empty-state">
                <p>Aucun produit disponible.</p>
            </div>
            ) : (
            products.map((product) => (
                <article key={product.id} className="entity-card">
                <p><strong>{product.name}</strong></p>
                <p>Prix : {product.price} €</p>
                <p>Stock : {product.stock}</p>
                <p>{product.category}</p>

                <div className="actions-row" style={{ marginTop: '1rem' }}>
                    <button className="btn btn--secondary" onClick={() => handleEdit(product)}>
                    Modifier
                    </button>
                    <button className="btn btn--danger" onClick={() => deleteProduct(product.id)}>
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