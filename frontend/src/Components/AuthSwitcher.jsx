import { Link, useLocation } from 'react-router'
import './AuthSwitcher.css'

function AuthSwitcher() {
  const isRegisterPage = useLocation().pathname === '/register'

  return (
    <nav
      className={`auth-switcher${isRegisterPage ? ' auth-switcher--register' : ''}`}
      aria-label="Navigation connexion et inscription"
    >
      <span className="auth-switcher__indicator" aria-hidden="true" />
      <Link to="/login" aria-current={!isRegisterPage ? 'page' : undefined}>
        Se connecter
      </Link>
      <Link to="/register" aria-current={isRegisterPage ? 'page' : undefined}>
        Créer un compte
      </Link>
    </nav>
  )
}

export default AuthSwitcher
