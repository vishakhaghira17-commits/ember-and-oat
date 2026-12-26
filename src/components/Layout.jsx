import { Outlet, useLocation } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useParallax } from '../hooks/useParallax';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import Toast from './Toast';
import PawStamp from './PawStamp';
import ParticleBurst from './ParticleBurst';
import CafeWallpaper from './CafeWallpaper';

export default function Layout() {
  const { pathname } = useLocation();
  useScrollReveal(pathname);
  useParallax(pathname);

  return (
    <>
      <CafeWallpaper />
      <a className="btn skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <Toast />
      <PawStamp />
      <ParticleBurst />
    </>
  );
}
