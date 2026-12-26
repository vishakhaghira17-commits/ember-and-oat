import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { NAV_LINKS } from '../data/site';
import { useStore } from '../context/StoreContext';
import Icon from './Icon';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bumping, setBumping] = useState(false);
  const { cartCount, cartBump, setCartOpen } = useStore();
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!cartBump) return undefined;
    setBumping(false);
    const raf = requestAnimationFrame(() => setBumping(true));
    const t = setTimeout(() => setBumping(false), 550);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [cartBump]);

  return (
    <header className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap">
        <Link className="logo" to="/">
          Ember &amp; Oat
        </Link>
        <nav id="links" className={menuOpen ? 'open' : ''}>
          {NAV_LINKS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => (isActive ? 'on' : '')}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="icons">
          <Link className="ib" to="/menu#search" aria-label="Search menu">
            <Icon name="search" />
          </Link>
          <Link className="ib" to="/account" aria-label="Account">
            <Icon name="user" />
          </Link>
          <button
            className={`ib ${bumping ? 'cart-bump' : ''}`}
            type="button"
            aria-label="Open cart"
            onClick={() => setCartOpen(true)}
          >
            <Icon name="bag" />
            <span className={`badge ${bumping ? 'badge-pop' : ''}`} data-n={cartCount}>
              {cartCount || ''}
            </span>
          </button>
          <button
            className="ib burger"
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>
    </header>
  );
}
