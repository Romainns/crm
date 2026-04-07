import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navItems = [
    { to: '/', label: 'Dashboard' },
    { to: '/clients', label: 'Clients' },
    { to: '/products', label: 'Produits' },
    { to: '/orders', label: 'Commandes' },
]

export default function MainLayout() {
    const { user, logout } = useAuth()
    const location = useLocation()

    const pageTitleMap: Record<string, string> = {
        '/': 'Dashboard',
        '/clients': 'Clients',
        '/products': 'Produits',
        '/orders': 'Commandes',
        '/admin/users': 'Utilisateurs',
    }

    const pageTitle = pageTitleMap[location.pathname] ?? 'CRM Dashboard'

    return (
        <div className="app-shell">
        <aside className="sidebar">
            <div className="sidebar__brand">
            <div className="sidebar__logo">C</div>
            <div>
                <h2>CRM Panel</h2>
                <p>Gestion commerciale</p>
            </div>
            </div>

            <nav className="sidebar__nav">
            {navItems.map((item) => (
                <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                    isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
                }
                >
                {item.label}
                </NavLink>
            ))}

            {user?.role === 'admin' && (
                <NavLink
                to="/admin/users"
                className={({ isActive }) =>
                    isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
                }
                >
                Administration
                </NavLink>
            )}
            </nav>
        </aside>

        <div className="main-wrapper">
            <header className="topbar">
            <div>
                <p className="topbar__eyebrow">Tableau de bord</p>
                <h1>{pageTitle}</h1>
            </div>

            <div className="topbar__user">
                <div>
                <strong>{user?.name}</strong>
                <p>{user?.role}</p>
                </div>
                <button className="btn btn--secondary" onClick={logout}>
                Déconnexion
                </button>
            </div>
            </header>

            <main className="page-content">
            <Outlet />
            </main>
        </div>
        </div>
    )
}