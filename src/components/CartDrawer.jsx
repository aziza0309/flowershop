import { useEffect, useMemo, useState } from 'react';
import { formatPrice } from '../data/flowers';

const DELIVERY_FEE = 35000;
const FREE_DELIVERY_THRESHOLD = 500000;
const PROMO_CODES = {
  KROKUS15: 0.15,
  SPRING10: 0.1,
};

export default function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [deliveryMode, setDeliveryMode] = useState('delivery');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const totals = useMemo(() => {
    const subtotal = items.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
    const discountRate = appliedPromo ? PROMO_CODES[appliedPromo] || 0 : 0;
    const discount = Math.round(subtotal * discountRate);
    const afterDiscount = subtotal - discount;
    const delivery =
      deliveryMode === 'pickup' ||
      afterDiscount === 0 ||
      afterDiscount >= FREE_DELIVERY_THRESHOLD
        ? 0
        : DELIVERY_FEE;

    return {
      subtotal,
      discount,
      delivery,
      total: afterDiscount + delivery,
    };
  }, [items, appliedPromo, deliveryMode]);

  if (!isOpen) return null;

  function handleApplyPromo(event) {
    event.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;

    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError('');
    } else {
      setAppliedPromo(null);
      setPromoError('Промокод не найден');
    }
  }

  function handleCheckout() {
    setOrderPlaced(true);
    onClearCart();
    setAppliedPromo(null);
    setPromoInput('');
  }

  function handleClose() {
    setOrderPlaced(false);
    onClose();
  }

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Корзина"
      onClick={handleClose}
    >
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Корзина</h2>
          <button
            type="button"
            className="drawer-close"
            onClick={handleClose}
            aria-label="Закрыть корзину"
          >
            ✕
          </button>
        </div>

        <div className="drawer-body">
          {orderPlaced ? (
            <div className="form-success">
              Заказ оформлен! Флорист свяжется с вами в течение 10 минут для
              подтверждения деталей и фото готового букета.
            </div>
          ) : items.length === 0 ? (
            <div className="empty-state">
              <h3>Корзина пуста</h3>
              <p>Выберите букет в каталоге, чтобы оформить доставку.</p>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={handleClose}
              >
                Перейти к покупкам
              </button>
            </div>
          ) : (
            <>
              {items.map((item) => (
                <div key={item.key} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-img"
                  />
                  <div>
                    <div className="cart-item-title">{item.name}</div>
                    <div className="cart-item-meta">
                      Размер {item.size} · {formatPrice(item.price)}
                    </div>
                    <div className="cart-item-row">
                      <div className="qty-control">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, item.qty - 1)}
                          aria-label="Уменьшить количество"
                        >
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, item.qty + 1)}
                          aria-label="Увеличить количество"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => onRemoveItem(item.key)}
                      >
                        Удалить
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              <div className="delivery-toggle">
                <button
                  type="button"
                  className={
                    deliveryMode === 'delivery'
                      ? 'delivery-opt active'
                      : 'delivery-opt'
                  }
                  onClick={() => setDeliveryMode('delivery')}
                >
                  Доставка курьером
                </button>
                <button
                  type="button"
                  className={
                    deliveryMode === 'pickup'
                      ? 'delivery-opt active'
                      : 'delivery-opt'
                  }
                  onClick={() => setDeliveryMode('pickup')}
                >
                  Самовывоз (0 сум)
                </button>
              </div>

              <form className="promo-row" onSubmit={handleApplyPromo}>
                <input
                  type="text"
                  className="promo-input"
                  placeholder="Промокод (KROKUS15)"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
                <button type="submit" className="btn btn-outline btn-sm">
                  Применить
                </button>
              </form>

              {appliedPromo && (
                <div className="promo-msg">
                  Промокод {appliedPromo} активирован (−
                  {PROMO_CODES[appliedPromo] * 100}%)
                </div>
              )}
              {promoError && (
                <div className="remove-btn">{promoError}</div>
              )}
            </>
          )}
        </div>

        {items.length > 0 && !orderPlaced && (
          <div className="drawer-footer">
            <div className="summary-row">
              <span>Товары</span>
              <span>{formatPrice(totals.subtotal)}</span>
            </div>
            {totals.discount > 0 && (
              <div className="summary-row">
                <span>Скидка</span>
                <span>−{formatPrice(totals.discount)}</span>
              </div>
            )}
            <div className="summary-row">
              <span>
                {deliveryMode === 'pickup' ? 'Самовывоз' : 'Доставка'}
              </span>
              <span>
                {totals.delivery === 0
                  ? 'Бесплатно'
                  : formatPrice(totals.delivery)}
              </span>
            </div>
            <div className="summary-total">
              <span>Итого</span>
              <span>{formatPrice(totals.total)}</span>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={handleCheckout}
            >
              Оформить заказ
            </button>
          </div>
        )}
      </div>
    </div>
  );
}