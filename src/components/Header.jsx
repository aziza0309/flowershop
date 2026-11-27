import { Link, NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/studio', label: 'Мастерская' },
];

export default function Header({
  cartCount,
  favCount,
  theme,
  onToggleTheme,
  onOpenCart,
}) {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="logo">
          <span className="logo-dot" />
          KROKUS
        </Link>

        <nav className="nav" aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? 'nav-link active' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label="Переключить тему"
            title={theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>

          <Link
            to="/catalog?favorites=1"
            className="icon-btn"
            aria-label="Избранное"
            title="Избранное"
          >
            ♥
            {favCount > 0 && <span className="badge">{favCount}</span>}
          </Link>

          <button
            type="button"
            className="cart-btn"
            onClick={onOpenCart}
          >
            Корзина
            {cartCount > 0 && <span>({cartCount})</span>}
          </button>
        </div>
      </div>
    </header>
  );
}