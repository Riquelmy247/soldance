import { useState } from 'react'
import { siteData } from '../../data/siteData'
import styles from './Header.module.css'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [logoError, setLogoError] = useState(false)

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className={styles.logoLink}
        >
          {!logoError ? (
            <img
              src={siteData.logoPath}
              alt={siteData.companyName}
              className={styles.logoImg}
              onError={() => setLogoError(true)}
            />
          ) : (
            <span className={styles.logoText}>{siteData.companyName}</span>
          )}
        </a>

        <nav className={styles.navDesktop}>
          {siteData.menu.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={styles.navLink}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className={styles.menuButton}
          aria-label="Abrir menu"
        >
          <svg className={styles.menuIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <nav className={styles.navMobile}>
          <div className={styles.navMobileInner}>
            {siteData.menu.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={styles.navMobileLink}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}

export default Header
