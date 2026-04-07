import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function LoginPage() {
    const navigate = useNavigate()
    const { login } = useAuth()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const success = login({ email, password })

        if (!success) {
        setError('Email ou mot de passe incorrect.')
        return
        }

        setError('')
        navigate('/')
    }

    return (
        <div className="auth-page">
        <div className="auth-card">
            <div className="auth-brand">
            <div className="auth-brand__logo">C</div>
            <div>
                <h1>CRM Dashboard</h1>
                <p>Connecte-toi pour accéder à l’application</p>
            </div>
            </div>

            <form className="form-grid" onSubmit={handleSubmit}>
            <div>
                <label className="auth-label">Email</label>
                <input
                className="input"
                type="email"
                placeholder="admin@test.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div>
                <label className="auth-label">Mot de passe</label>
                <input
                className="input"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            {error && <p className="auth-error">{error}</p>}

            <button className="btn btn--primary auth-submit" type="submit">
                Se connecter
            </button>
            </form>
        </div>
        </div>
    )
}