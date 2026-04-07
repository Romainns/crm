import { Link } from 'react-router-dom'
import { useData } from '../context/DataContext'

export default function DashboardPage() {
    const { clients, products, orders } = useData()

    const cards = [
        {
        title: 'Clients',
        value: clients.length,
        link: '/clients',
        helper: 'Voir la liste clients',
        },
        {
        title: 'Produits',
        value: products.length,
        link: '/products',
        helper: 'Voir les produits',
        },
        {
        title: 'Commandes',
        value: orders.length,
        link: '/orders',
        helper: 'Voir les commandes',
        },
    ]

    return (
        <section className="page-section">
        <div className="card-grid">
            {cards.map((card) => (
            <Link key={card.title} to={card.link} className="metric-card">
                <p className="metric-card__label">{card.title}</p>
                <p className="metric-card__value">{card.value}</p>
                <p className="metric-card__link">{card.helper}</p>
            </Link>
            ))}
        </div>
        </section>
    )
}