import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, SIZE_OPTIONS, formatPrice } from '../data/flowers';

const BADGE_MAP = {
  hit: { label: 'Хит', className: 'pill pill-hit' },
  new: { label: 'Новинка', className: 'pill pill-new' },
  sale: { label: 'Скидка', className: 'pill pill-sale' },
};

const CATEGORY_LABELS = Object.fromEntries(
  CATEGORIES.map((cat) => [cat.id, cat.label])
);

export default function FlowerCard({
  flower,
  isFavorite,
  onToggleFavorite,
  onAddToCart,
}) {
  const [sizeKey, setSizeKey] = useState('S');
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const activeSize =
    SIZE_OPTIONS.find((item) => item.key === sizeKey) || SIZE_OPTIONS[0];
  const currentPrice = Math.round(flower.price * activeSize.multiplier);
  const currentOldPrice = flower.oldPrice
    ? Math.round(flower.oldPrice * activeSize.multiplier)
    : null;

  const badge = flower.badge ? BADGE_MAP[flower.badge] : null;
  const stemsLabel =
    flower.category === 'plants' ? 'в кашпо' : `${flower.stems} шт.`;

  function handleAdd() {
    onAddToCart(flower, activeSize.key, currentPrice);
    setJustAdded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setJustAdded(false), 1100);
  }

  return (
    <article className="card">
      <div className="card-media">
        <img
          src={flower.image}
          alt={flower.name}
          className="card-img"
          loading="lazy"
        />

        {badge && (
          <div className="card-badges">
            <span className={badge.className}>{badge.label}</span>
          </div>
        )}

        <button
          type="button"
          className={isFavorite ? 'fav-btn active' : 'fav-btn'}
          onClick={() => onToggleFavorite(flower.id)}
          aria-label={
            isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'
          }
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>

      <div className="card-body">
        <div className="card-meta">
          <span>{CATEGORY_LABELS[flower.category] || flower.category}</span>
          <span>{stemsLabel}</span>
        </div>

        <h3 className="card-title">{flower.name}</h3>
        <p className="card-comp">{flower.composition}</p>

        <div className="size-row" role="group" aria-label="Размер букета">
          {SIZE_OPTIONS.map((option) => (
            <button
              key={option.key}
              type="button"
              className={
                sizeKey === option.key ? 'size-btn active' : 'size-btn'
              }
              onClick={() => setSizeKey(option.key)}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="card-footer">
          <div>
            <span className="price-now">{formatPrice(currentPrice)}</span>
            {currentOldPrice && (
              <span className="price-old">{formatPrice(currentOldPrice)}</span>
            )}
          </div>

          <button
            type="button"
            className={justAdded ? 'add-btn added' : 'add-btn'}
            onClick={handleAdd}
          >
            {justAdded ? 'Добавлено ✓' : 'В корзину'}
          </button>
        </div>
      </div>
    </article>
  );
}