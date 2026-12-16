import { Link } from 'react-router'
import logo from '../../../Ressources/Images/Logo.svg'
import './Header.css'

function Header({ variant = 'clair' }) {
  return (
    <header className={`site-header site-header--${variant}`}>
      <nav aria-label="Navigation principale">

        <Link to="/" className="header-logo">
          <img src={logo} alt="Natura Lodge Accueil" />
        </Link>

        <Link to="/about">À propos</Link>

        <Link to="/Hébergements">Hébergements</Link>

        <Link to="/Activités">Activités</Link>

        <Link to="/Actualités">Actualités</Link>

        <Link to="/Contact">Contact</Link>

        <div className="Btn-Header">
            <Link to="/login" className="btnClassique">Se connecter</Link>

            <Link to="/register" className="btnClassique">S'inscrire</Link>
        </div>
      </nav>
    </header>
  )
}

export default Header
