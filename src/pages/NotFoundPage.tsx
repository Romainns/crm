import { Link } from 'react-router-dom'

export default function NotFoundPage() {
    return (
        <div className="notfound-page">
        <div className="notfound-card">
            <p className="notfound-code">404</p>
            <h1>Page introuvable</h1>
            <p className="notfound-text">
            La page demandée n’existe pas ou a été déplacée.
            </p>

            <div className="actions-row" style={{ justifyContent: 'center', marginTop: '1.5rem' }}>
            <Link to="/" className="btn btn--primary">
                Retour au dashboard
            </Link>
            <Link to="/login" className="btn btn--secondary">
                Aller au login
            </Link>
            </div>
        </div>
        </div>
    )
}