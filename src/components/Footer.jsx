import { useState } from 'react';
import { Link } from 'react-router-dom';
import { NAV_LINKS, SITE_ADDRESS, SOCIAL_LINKS } from '../data/site';
import { useStore } from '../context/StoreContext';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const { showToast } = useStore();

  const handleSubmit = (e) => {
    e.preventDefault();
    const ok = /^\S+@\S+\.\S+$/.test(email.trim());
    setError(ok ? '' : 'Enter a valid email address.');
    if (ok) {
      setEmail('');
      showToast('Subscribed! See you on Sunday morning.', 'cup');
    }
  };

  return (
    <footer className="site">
      <div className="wrap">
        <div className="g">
          <div>
            <h4>Ember &amp; Oat</h4>
            <p>Small-batch coffee and a proper breakfast, in a room worth staying in.</p>
          </div>
          <div>
            <h4>Visit &amp; Hours</h4>
            <p>
              Mon–Fri 7:30–21:00
              <br />
              Sat–Sun 8:00–22:00
            </p>
            <br />
            <p>
              {SITE_ADDRESS.line1}
              <br />
              {SITE_ADDRESS.line2}
            </p>
            <a href={`tel:${SITE_ADDRESS.phoneHref}`} style={{ marginTop: 6 }}>
              {SITE_ADDRESS.phone}
            </a>
            <a
              href={SITE_ADDRESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: 4, color: 'var(--accent-hover)', fontWeight: 600 }}
            >
              Get Directions ↗
            </a>
          </div>
          <div>
            <h4>Explore</h4>
            {NAV_LINKS.map(({ to, label }) => (
              <Link key={to} to={to}>
                {label}
              </Link>
            ))}
            <Link to="/account">Account</Link>
          </div>
          <div>
            <h4>The Sunday letter</h4>
            <p>New beans, events, and the occasional free pastry.</p>
            <br />
            <form onSubmit={handleSubmit} noValidate>
              <input
                type="email"
                placeholder="you@email.com"
                aria-label="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button className="btn light sm" type="submit">
                Join
              </button>
            </form>
            {error && <div className="err">{error}</div>}
            <br />
            {SOCIAL_LINKS.instagram ? (
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
            ) : (
              <Link to="/social/instagram" target="_blank" rel="noopener noreferrer">
                Instagram
              </Link>
            )}
            {SOCIAL_LINKS.facebook ? (
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            ) : (
              <Link to="/social/facebook" target="_blank" rel="noopener noreferrer">
                Facebook
              </Link>
            )}
          </div>
        </div>
        <div className="copy">© 2026 Ember &amp; Oat Coffee Roasters. All rights reserved.</div>
      </div>
    </footer>
  );
}
