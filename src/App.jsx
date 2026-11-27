import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import CartDrawer from './components/CartDrawer';
import Header from './components/Header';
import Catalog from './pages/Catalog';
import Home from './pages/Home';
import Studio from './pages/Studio';

const STORAGE_KEYS = {
  cart: 'krokus_cart',
  favorites: 'krokus_favorites',
  theme: 'krokus_theme',
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const [cart, setCart] = useState(() => readStorage(STORAGE_KEYS.cart, []));
  const [favorites, setFavorites] = useState(() =>
    readStorage(STORAGE_KEYS.favorites, [])
  );
  const [theme, setTheme] = useState(() =>
    readStorage(STORAGE_KEYS.theme, 'light')
  );
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify(theme));
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  function handleToggleFavorite(flowerId) {
    setFavorites((prev) =>
      prev.includes(flowerId)
        ? prev.filter((id) => id !== flowerId)
        : [...prev, flowerId]
    );
  }

  function handleAddToCart(flower, size, price) {
    const key = `${flower.id}-${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          id: flower.id,
          name: flower.name,
          image: flower.image,
          size,
          price,
          qty: 1,
        },
      ];
    });
  }

  function handleUpdateQty(key, nextQty) {
    if (nextQty <= 0) {
      handleRemoveItem(key);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, qty: nextQty } : item))
    );
  }

  function handleRemoveItem(key) {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }

  function handleClearCart() {
    setCart([]);
  }

  function handleToggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  return (
    <BrowserRouter>
      <ScrollToTop />

      <Header
        cartCount={cartCount}
        favCount={favorites.length}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onAddToCart={handleAddToCart}
              />
            }
          />
          <Route
            path="/catalog"
            element={
              <Catalog
                favorites={favorites}
                onToggleFavorite={handleToggleFavorite}
                onAddToCart={handleAddToCart}
              />
            }
          />
          <Route path="/studio" element={<Studio />} />
        </Routes>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <Link to="/" className="logo" style={{ marginBottom: 10 }}>
                <span className="logo-dot" />
                KROKUS
              </Link>
              <p>
                Цветочная мастерская с сезонными букетами, комнатными растениями
                и быстрой доставкой по городу.
              </p>
            </div>

            <div>
              <h4>Навигация</h4>
              <ul>
                <li>
                  <Link to="/">Главная</Link>
                </li>
                <li>
                  <Link to="/catalog">Каталог</Link>
                </li>
                <li>
                  <Link to="/studio">Мастерская</Link>
                </li>
              </ul>
            </div>

            <div>
              <h4>Контакты</h4>
              <ul>
                <li>Ташкент, ул. Буюк Ипак Йули, 14</li>
                <li>Ежедневно 09:00 – 21:00</li>
                <li>+998 71 200 44 10</li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 KROKUS Studio</span>
            <span>Промокоды: KROKUS15, SPRING10</span>
          </div>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </BrowserRouter>
  );
} 
