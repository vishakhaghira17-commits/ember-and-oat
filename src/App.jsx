import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import ReservePage from './pages/ReservePage';
import GalleryPage from './pages/GalleryPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import CheckoutPage from './pages/CheckoutPage';
import AccountPage from './pages/AccountPage';
import AdminPage from './pages/AdminPage';
import SocialUnavailablePage from './pages/SocialUnavailablePage';

const TITLES = {
  '/': 'Home · Ember & Oat',
  '/menu': 'Menu · Ember & Oat',
  '/reserve': 'Reserve a table · Ember & Oat',
  '/gallery': 'Gallery · Ember & Oat',
  '/about': 'Our story · Ember & Oat',
  '/contact': 'Contact · Ember & Oat',
  '/checkout': 'Checkout · Ember & Oat',
  '/account': 'Account · Ember & Oat',
  '/admin': 'Admin Dashboard · Ember & Oat',
  '/social/instagram': 'Instagram · Not Reachable · Ember & Oat',
  '/social/facebook': 'Facebook · Not Reachable · Ember & Oat',
};

export default function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    document.title = TITLES[pathname] || 'Ember & Oat';
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/reserve" element={<ReservePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/social/:platform" element={<SocialUnavailablePage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
