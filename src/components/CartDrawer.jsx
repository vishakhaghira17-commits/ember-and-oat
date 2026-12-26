import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fmt } from '../data/menu';
import { useStore } from '../context/StoreContext';
import Icon from './Icon';
import { SleepingBearSvg } from './BearArt';

export default function CartDrawer() {
  const {
    cartItems,
    cartTotal,
    cartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setCartOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [setCartOpen]);

  return (
    <>
      <div
        className={`scrim ${cartOpen ? 'on' : ''}`}
        onClick={() => setCartOpen(false)}
      />
      <aside className={`drawer ${cartOpen ? 'on' : ''}`} aria-label="Cart">
        <header>
          <h3>Your order</h3>
          <button
            className="ib"
            type="button"
            aria-label="Close cart"
            onClick={() => setCartOpen(false)}
            style={{ color: 'var(--ink)' }}
          >
            <Icon name="x" />
          </button>
        </header>
        <div className="lines">
          {cartItems.length ? (
            cartItems.map((item, idx) => (
              <div className="line" key={item.key}>
                <div>
                  <b>{item.name}</b>
                  <br />
                  <small>{item.opts || 'Standard'}</small>
                </div>
                <b>{fmt(item.price * item.qty)}</b>
                <div className="qty">
                  <button
                    type="button"
                    aria-label="Decrease"
                    onClick={() => updateCartQty(idx, -1)}
                  >
                    −
                  </button>
                  <span>{item.qty}</span>
                  <button
                    type="button"
                    aria-label="Increase"
                    onClick={() => updateCartQty(idx, 1)}
                  >
                    +
                  </button>
                </div>
                <button
                  className="link"
                  type="button"
                  onClick={() => removeFromCart(idx)}
                >
                  Remove
                </button>
              </div>
            ))
          ) : (
            <div className="empty empty-bear" style={{ marginTop: 24 }}>
              <SleepingBearSvg className="bear-sleep" />
              <p style={{ marginTop: 10, fontWeight: 600, color: 'var(--text)' }}>
                Shh… your bag is napping.
              </p>
              <p style={{ fontSize: '0.9rem', margin: '4px 0 12px' }}>
                Add a warm drink or pastry to wake it up.
              </p>
              <Link className="btn sm" to="/menu" onClick={() => setCartOpen(false)}>
                Browse the menu
              </Link>
            </div>
          )}
        </div>
        <footer>
          <div className="sum big">
            <span>Subtotal</span>
            <span>{fmt(cartTotal)}</span>
          </div>
          {cartItems.length ? (
            <Link
              className="btn full"
              to="/checkout"
              onClick={() => setCartOpen(false)}
            >
              Proceed to checkout
            </Link>
          ) : (
            <button className="btn full" type="button" disabled>
              Proceed to checkout
            </button>
          )}
        </footer>
      </aside>
    </>
  );
}
