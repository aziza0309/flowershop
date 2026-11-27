import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import FlowerCard from '../components/FlowerCard';
import { FLOWERS } from '../data/flowers';

const MARQUEE_ITEMS = [
  'Свежая поставка из Эквадора и Голландии',
  'Фото букета перед отправкой',
  'Доставка за 60 минут',
  'Открытка с вашим текстом в подарок',
  'Бесплатная доставка от 500 000 сум',
];

const FEATURED_CATEGORIES = [
  {
    id: 'author',
    title: 'Авторские',
    subtitle: 'Сборка по настроению',
    image: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'peonies',
    title: 'Пионы',
    subtitle: 'Сезонная коллекция',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'boxes',
    title: 'В коробках',
    subtitle: 'Не нужна ваза',
    image: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'plants',
    title: 'Комнатные',
    subtitle: 'В керамических кашпо',
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&w=700&q=80',
  },
];

export default function Home({ favorites, onToggleFavorite, onAddToCart }) {
  const bestsellers = useMemo(
    () => FLOWERS.filter((item) => item.badge === 'hit').slice(0, 4),
    []
  );

  const newArrivals = useMemo(
    () => FLOWERS.filter((item) => item.badge === 'new').slice(0, 4),
    []
  );

  return (
    <div className="page">
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-eyebrow">Цветочная мастерская · Ташкент</span>
            <h1 className="hero-title">
              Живые букеты с <em>характером</em> и воздухом
            </h1>
            <p className="hero-desc">
              Собираем сезонные композиции из свежих поставок трижды в неделю.
              Без лишнего блеска — только фактура, аромат и правильная форма.
            </p>

            <div className="hero-actions">
              <Link to="/catalog" className="btn btn-primary">
                Смотреть каталог
              </Link>
              <Link to="/studio" className="btn btn-outline">
                О мастерской
              </Link>
            </div>

            <div className="hero-stats">
              <div>
                <div className="stat-value">24+</div>
                <div className="stat-label">позиций в каталоге</div>
              </div>
              <div>
                <div className="stat-value">60 мин</div>
                <div className="stat-label">средняя доставка</div>
              </div>
              <div>
                <div className="stat-value">7 дней</div>
                <div className="stat-label">гарантия свежести</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-img-frame">
              <img
                src="https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&w=900&q=80"
                alt="Авторский букет KROKUS"
              />
            </div>
            <div className="hero-float-badge">
              <strong>Свежая поставка сегодня</strong>
              <span>Пионы Сара Бернар и роза Капучино</span>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-wrap" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, index) => (
            <span key={index} className="marquee-item">
              {text}
            </span>
          ))}
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Коллекции</h2>
              <p className="section-sub">
                Выберите формат — от лаконичного монобукета до композиции в коробке
              </p>
            </div>
            <Link to="/catalog" className="section-link">
              Все категории →
            </Link>
          </div>

          <div className="categories-grid">
            {FEATURED_CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                to={`/catalog?category=${cat.id}`}
                className="category-tile"
              >
                <img src={cat.image} alt={cat.title} loading="lazy" />
                <div className="category-tile-overlay">
                  <h3>{cat.title}</h3>
                  <span>{cat.subtitle}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Хиты мастерской</h2>
              <p className="section-sub">
                Букеты, которые заказывают чаще всего
              </p>
            </div>
            <Link to="/catalog" className="section-link">
              Открыть весь каталог →
            </Link>
          </div>

          <div className="flowers-grid">
            {bestsellers.map((flower) => (
              <FlowerCard
                key={flower.id}
                flower={flower}
                isFavorite={favorites.includes(flower.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="editorial-banner">
            <div className="editorial-content">
              <span className="promo-chip">ПРОМОКОД KROKUS15</span>
              <h2>Скидка 15% на первый заказ в корзине</h2>
              <p>
                Введите промокод при оформлении — мы соберём букет, пришлём фото
                перед выездом курьера и приложим памятку по уходу.
              </p>
              <Link to="/catalog" className="btn btn-primary">
                Выбрать букет
              </Link>
            </div>
            <div className="editorial-img">
              <img
                src="https://images.unsplash.com/photo-1487530811176-3780de880c2d?auto=format&fit=crop&w=900&q=80"
                alt="Сезонный букет со скидкой"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title">Новинки сезона</h2>
              <p className="section-sub">
                Только появились в витрине на этой неделе
              </p>
            </div>
            <Link to="/catalog" className="section-link">
              Смотреть всё →
            </Link>
          </div>

          <div className="flowers-grid">
            {newArrivals.map((flower) => (
              <FlowerCard
                key={flower.id}
                flower={flower}
                isFavorite={favorites.includes(flower.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}