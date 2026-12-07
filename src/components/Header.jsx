import './Header.css'

const NAV_LINKS = [
  { href: '/', label: 'Главная' },
  { href: '/music', label: 'Музыка' },
  { href: '/communities', label: 'Сообщества' },
  { href: '/friends', label: 'Друзья' },
]

function Logo() {
  return (
    <svg
      className="header__logo-icon"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="16" fill="currentColor" />
      <path d="M16 7 L25 16 L16 25 L7 16 Z" fill="#fff" />
      <circle cx="16" cy="16" r="3.5" fill="currentColor" />
    </svg>
  )
}

function Header() {
  const currentPath = window.location.pathname

  return (
    <header className="header">
      <div className="header__inner">
        <a className="header__logo" href="/" aria-label="MECK — на главную">
          <Logo />
          <span className="header__logo-text">MECK</span>
        </a>

        <nav className="header__nav" aria-label="Основная навигация">
          <ul className="header__list">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  className="header__link"
                  href={href}
                  aria-current={currentPath === href ? 'page' : undefined}
                >
                  {label}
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
