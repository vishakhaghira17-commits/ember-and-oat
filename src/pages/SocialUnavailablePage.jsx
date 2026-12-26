import { Link, useParams } from 'react-router-dom';

const LABELS = {
  instagram: 'Instagram',
  facebook: 'Facebook',
};

export default function SocialUnavailablePage() {
  const { platform = '' } = useParams();
  const label = LABELS[platform.toLowerCase()] || 'Social';

  return (
    <section style={{ padding: '72px 0 96px' }}>
      <div className="wrap" style={{ maxWidth: 560 }}>
        <div
          className="panel"
          style={{
            textAlign: 'center',
            padding: '48px 32px',
          }}
        >
          <span className="eyebrow" style={{ marginBottom: 10 }}>
            {label} · Not Reachable
          </span>
          <h1 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', marginBottom: 14 }}>
            This page isn&apos;t reachable right now
          </h1>
          <p className="muted" style={{ lineHeight: 1.65, marginBottom: 26 }}>
            Our {label} page is temporarily unavailable. Please try again after some time, or
            reach out to us directly through our Contact page.
          </p>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn" to="/">
              Back to Home
            </Link>
            <Link className="btn ghost" to="/contact" style={{ color: 'var(--ink)' }}>
              Contact us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
