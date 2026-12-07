import logo from '../../assets/logo.svg'
import styles from './Header.module.css'

const links = [
  { href: '/', label: 'Главная' },
  { href: '/music', label: 'Музыка' },
  { href: '/communities', label: 'Сообщества' },
  { href: '/friends', label: 'Друзья' },
]

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.headerContainer}>
        <a className={styles.logo} href="/">
          <img src={logo} alt="logo" />
          <span className={styles.logoText}>MECK</span>
        </a>

        <nav>
          <ul className={styles.navList}>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  className={
                    window.location.pathname === link.href
                      ? `${styles.navLink} ${styles.navLinkActive}`
                      : styles.navLink
                  }
                  href={link.href}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
