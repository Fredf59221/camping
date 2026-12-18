import { useState } from 'react'
import { Link } from 'react-router'
import logo from '../../../Ressources/Images/Logo.svg'
import './Header.css'

function Header({ variant = 'clair' }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <header className={`site-header site-header--${variant}`}>
      <nav aria-label="Navigation principale">
        <Link to="/" className="header-logo">
          <img src={logo} alt="Natura Lodge Accueil" />
        </Link>

        <button
          type="button"
          className="header-menu-toggle"
          aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isMenuOpen}
          aria-controls="header-menu"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
          <span aria-hidden="true"></span>
        </button>

        <div className={isMenuOpen ? 'header-menu header-menu--open' : 'header-menu'} id="header-menu">
          <Link to="/about" onClick={closeMenu}>À propos</Link>

          <Link to="/Hébergements" onClick={closeMenu}>Hébergements</Link>

          <Link to="/Activités" onClick={closeMenu}>Activités</Link>

          <Link to="/Actualités" onClick={closeMenu}>Actualités</Link>

          <Link to="/Contact" onClick={closeMenu}>Contact</Link>

          <div className="Btn-Header">
            <Link to="/login" className="btnClassique" onClick={closeMenu}>Se connecter</Link>

            <Link to="/register" className="btnClassique" onClick={closeMenu}>S'inscrire</Link>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
