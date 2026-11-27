import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import FlowerCard from '../components/FlowerCard';
import { CATEGORIES, FLOWERS, OCCASIONS } from '../data/flowers';

export default function Catalog({ favorites, onToggleFavorite, onAddToCart }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [occasion, setOccasion] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  const activeCategory = searchParams.get('category') || 'all';
  const onlyFavorites = searchParams.get('favorites') === '1';

  function handleCategoryChange(categoryId) {
    const next = new URLSearchParams(searchParams);
    if (categoryId === 'all') {
      next.delete('category');
    } else {
      next.set('category', categoryId);
    }
    next.delete('favorites');
    setSearchParams(next);
  }

  function handleToggleFavoritesFilter() {
    const next = new URLSearchParams(searchParams);
    if (onlyFavorites) {
      next.delete('favorites');
    } else {
      next.set('favorites', '1');
      next.delete('category');
    }
    setSearchParams(next);
  }

  function handleResetFilters() {
    setQuery('');
    setOccasion('all');
    setSortBy('default');
    setSearchParams({});
  }

  const filteredFlowers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    const list = FLOWERS.filter((item) => {
      if (onlyFavorites && !favorites.includes(item.id)) return false;
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      if (occasion !== 'all' && item.occasion !== occasion) return false;

      if (normalizedQuery) {
        const haystack = `${item.name} ${item.composition}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }

      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'sale') {
      return [...list].sort(
        (a, b) => Number(Boolean(b.oldPrice)) - Number(Boolean(a.oldPrice))
      );
    }

    return list;
  }, [activeCategory, onlyFavorites, occasion, query, sortBy, favorites]);

  return (
    <div className="page">
      <div className="container">
        <div className="catalog-head">
          <h1 className="section-title">
            {onlyFavorites ? 'Избранные букеты' : 'Каталог букетов'}
          </h1>
          <p className="section-sub">
            24 сезонные композиции, монобукеты, сухоцветы и комнатные растения
          </p>
        </div>

        <div className="filters-bar">
          <input
            type="search"
            className="search-input"
            placeholder="Поиск по названию или составу (например, пионы, роза, эвкалипт)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <select
            className="sort-select"
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            aria-label="Фильтр по поводу"
          >
            {OCCASIONS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>

          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Сортировка"
          >
            <option value="default">По умолчанию</option>
            <option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option>
            <option value="sale">Сначала со скидкой</option>
          </select>
        </div>

        <div className="filter-pills">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={
                !onlyFavorites && activeCategory === cat.id
                  ? 'filter-pill active'
                  : 'filter-pill'
              }
              onClick={() => handleCategoryChange(cat.id)}
            >
              {cat.label}
            </button>
          ))}

          <button
            type="button"
            className={onlyFavorites ? 'filter-pill active' : 'filter-pill'}
            onClick={handleToggleFavoritesFilter}
          >
            ♥ Избранное ({favorites.length})
          </button>
        </div>

        <div className="catalog-meta">
          Найдено позиций: {filteredFlowers.length}
        </div>

        {filteredFlowers.length === 0 ? (
          <div className="empty-state">
            <h3>Ничего не нашлось</h3>
            <p>
              Попробуйте изменить запрос или сбросить активные фильтры.
            </p>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={handleResetFilters}
            >
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className="flowers-grid">
            {filteredFlowers.map((flower) => (
              <FlowerCard
                key={flower.id}
                flower={flower}
                isFavorite={favorites.includes(flower.id)}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}