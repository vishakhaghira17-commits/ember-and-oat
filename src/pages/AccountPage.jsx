import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MENU, fmt } from '../data/menu';
import { useStore } from '../context/StoreContext';
import { isAdminUser } from '../config/admin';
import MenuCard from '../components/MenuCard';
import {
  validateEmail,
  validatePassword,
  validateRequired,
} from '../utils/validation';

const DASH_TABS = [
  ['active', 'Active orders'],
  ['past', 'Past orders'],
  ['fav', 'Favorites'],
  ['res', 'Reservations'],
  ['work', 'Workshops'],
];

const ORDER_STATUS_META = {
  pending: { label: 'Pending', cls: 'st-pending', pct: 22 },
  received: { label: 'Pending', cls: 'st-pending', pct: 22 },
  preparing: { label: 'Preparing', cls: 'st-preparing', pct: 58 },
  ready: { label: 'Ready', cls: 'st-ready', pct: 86 },
  completed: { label: 'Completed', cls: 'st-completed', pct: 100 },
  collected: { label: 'Completed', cls: 'st-completed', pct: 100 },
  cancelled: { label: 'Cancelled', cls: 'st-cancelled', pct: 0 },
};

const SIMPLE_STATUS_META = {
  confirmed: { label: 'Confirmed', cls: 'st-ready' },
  reserved: { label: 'Reserved', cls: 'st-ready' },
  completed: { label: 'Completed', cls: 'st-completed' },
  cancelled: { label: 'Cancelled', cls: 'st-cancelled' },
};

function getOrderMeta(status) {
  const key = (status || 'preparing').toLowerCase();
  return ORDER_STATUS_META[key] || ORDER_STATUS_META.preparing;
}

function getSimpleMeta(status) {
  const key = (status || 'confirmed').toLowerCase();
  return SIMPLE_STATUS_META[key] || { label: status || 'Confirmed', cls: 'st-preparing' };
}

export default function AccountPage() {
  const {
    authUser,
    authLoading,
    signIn,
    signUp,
    signOut,
    menuItems,
    orders,
    wishlist,
    reservations,
    workshopBookings,
    cancelReservation,
    cancelWorkshop,
    addToCart,
    setCartOpen,
    showToast,
  } = useStore();

  const sourceMenu = menuItems?.length ? menuItems : MENU;

  const [authMode, setAuthMode] = useState('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');
  const [activeTab, setActiveTab] = useState('active');
  const [cancellingResKey, setCancellingResKey] = useState(null);
  const [cancellingWorkId, setCancellingWorkId] = useState(null);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthNotice('');

    const nextErrors = {
      fullName: authMode === 'signup' ? validateRequired(fullName) : '',
      email: validateEmail(email),
      password: validatePassword(password),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      showToast('Please check your email and password (min 6 chars).', 'cup');
      return;
    }

    setSubmitting(true);
    try {
      if (authMode === 'signup') {
        const res = await signUp(fullName, email, password);
        if (!res.ok) {
          setAuthError(res.error || 'Could not create account.');
          showToast(res.error || 'Could not create account.', 'cup');
          return;
        }
        if (res.needsConfirm) {
          setAuthNotice('Account created! Check your inbox to verify your email, then log in.');
          setAuthMode('login');
        }
        setPassword('');
      } else {
        const res = await signIn(email, password);
        if (!res.ok) {
          setAuthError(res.error || 'Invalid email or password.');
          showToast(res.error || 'Could not sign in.', 'cup');
          return;
        }
        setPassword('');
      }
    } catch {
      setAuthError('Network error. Please try again.');
      showToast('Network error. Please try again.', 'cup');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReorder = (order) => {
    order.items.forEach((item) => addToCart({ ...item }));
    setCartOpen(true);
  };

  const handleCancelReservation = async (r, key) => {
    setCancellingResKey(key);
    try {
      const res = await cancelReservation(r);
      if (!res.ok) {
        showToast(res.error || 'Could not cancel reservation.', 'cup');
        return;
      }
      showToast('Reservation cancelled.', 'cup');
    } catch {
      showToast('Network error while cancelling reservation.', 'cup');
    } finally {
      setCancellingResKey(null);
    }
  };

  const handleCancelWorkshop = async (w) => {
    setCancellingWorkId(w.id);
    try {
      const res = await cancelWorkshop(w.workshop_id, w.id);
      if (res && !res.ok) {
        showToast(res.error || 'Could not cancel workshop seat.', 'cup');
        return;
      }
      showToast(`Cancelled seat for ${w.workshop_title}.`, 'cup');
    } catch {
      showToast('Network error while cancelling workshop seat.', 'cup');
    } finally {
      setCancellingWorkId(null);
    }
  };

  const favoriteItems = wishlist
    .map((id) => sourceMenu.find((m) => m.id === id))
    .filter(Boolean);

  const activeOrders = orders.filter(
    (o) => !['completed', 'collected', 'cancelled'].includes((o.status || '').toLowerCase())
  );

  const displayName =
    authUser?.user_metadata?.full_name || authUser?.email?.split('@')[0] || 'Guest';

  return (
    <>
      <div className="page-title">
        <div className="wrap">
          <h1>Your account</h1>
          <p>Orders, favorites, reservations and workshops in one place.</p>
        </div>
      </div>

      <section style={{ paddingTop: 40 }}>
        <div className="wrap" style={{ maxWidth: 820 }}>
          {authLoading ? (
            <div className="panel" style={{ textAlign: 'center', padding: 40 }}>
              <p className="muted">Checking your session…</p>
            </div>
          ) : !authUser ? (
            <div className="panel">
              <div className="seg" style={{ marginBottom: 22 }}>
                <button
                  type="button"
                  aria-pressed={authMode === 'login'}
                  onClick={() => {
                    setAuthMode('login');
                    setErrors({});
                    setAuthError('');
                    setAuthNotice('');
                  }}
                >
                  Log in
                </button>
                <button
                  type="button"
                  aria-pressed={authMode === 'signup'}
                  onClick={() => {
                    setAuthMode('signup');
                    setErrors({});
                    setAuthError('');
                    setAuthNotice('');
                  }}
                >
                  Sign up
                </button>
              </div>

              <form className="stack" onSubmit={handleAuthSubmit} noValidate>
                {authMode === 'signup' && (
                  <label className="f">
                    Full name
                    <input
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className={errors.fullName ? 'bad' : ''}
                    />
                    {errors.fullName && <span className="err">{errors.fullName}</span>}
                  </label>
                )}

                <label className="f">
                  Email
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={errors.email ? 'bad' : ''}
                  />
                  {errors.email && <span className="err">{errors.email}</span>}
                </label>

                <label className="f">
                  Password
                  <div className="pw">
                    <input
                      type={showPw ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className={errors.password ? 'bad' : ''}
                    />
                    <button
                      type="button"
                      className="link"
                      onClick={() => setShowPw((prev) => !prev)}
                    >
                      {showPw ? 'Hide' : 'Show'}
                    </button>
                  </div>
                  {errors.password && <span className="err">{errors.password}</span>}
                </label>

                {authError && <div className="err">{authError}</div>}
                {authNotice && (
                  <div className="err" style={{ color: 'var(--ok)' }}>
                    {authNotice}
                  </div>
                )}

                <button className="btn" type="submit" disabled={submitting}>
                  {submitting
                    ? authMode === 'login'
                      ? 'Signing in…'
                      : 'Creating account…'
                    : authMode === 'login'
                      ? 'Log in'
                      : 'Create account'}
                </button>
              </form>
            </div>
          ) : (
            <div>
              <div className="head" style={{ flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <h2>Welcome back, {displayName}</h2>
                  <p className="muted" style={{ fontSize: '0.9rem', marginTop: 4 }}>
                    {authUser.email}
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {isAdminUser(authUser) && (
                    <Link className="btn sm" to="/admin">
                      Admin Dashboard →
                    </Link>
                  )}
                  <button
                    className="btn ghost sm"
                    type="button"
                    style={{ color: 'var(--ink)' }}
                    onClick={signOut}
                  >
                    Log out
                  </button>
                </div>
              </div>

              <div className="tabs">
                {DASH_TABS.map(([key, label]) => (
                  <button
                    key={key}
                    className="tab"
                    type="button"
                    aria-selected={activeTab === key}
                    onClick={() => setActiveTab(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {activeTab === 'active' &&
                (activeOrders.length ? (
                  <div className="stack">
                    {activeOrders.map((o) => {
                      const meta = getOrderMeta(o.status);
                      return (
                        <div className="panel" key={o.id}>
                          <div className="sum" style={{ alignItems: 'center' }}>
                            <div>
                              <b>{o.id}</b> · {fmt(o.total)}{' '}
                              <small className="muted" style={{ marginLeft: 6 }}>
                                ({o.mode === 'delivery' ? 'Delivery' : 'Pickup'})
                              </small>
                            </div>
                            <span className={`status-badge ${meta.cls}`}>{meta.label}</span>
                          </div>
                          {o.items?.length > 0 && (
                            <p className="muted" style={{ marginTop: 8, fontSize: '0.9rem' }}>
                              {o.items
                                .map((i) => `${i.qty}× ${i.name}${i.opts ? ` (${i.opts})` : ''}`)
                                .join(' · ')}
                            </p>
                          )}
                          <div className="progress">
                            <i style={{ width: `${meta.pct}%` }} />
                          </div>
                          <small className="muted">
                            Pending → Preparing → Ready → Completed
                          </small>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="empty">
                    No active orders right now. <Link to="/menu">Start one</Link>.
                  </div>
                ))}

              {activeTab === 'past' &&
                (orders.length ? (
                  <div className="stack">
                    {orders.map((o) => {
                      const meta = getOrderMeta(o.status);
                      return (
                        <div className="panel" key={o.id}>
                          <div className="sum" style={{ alignItems: 'center', marginBottom: 6 }}>
                            <div>
                              <b>{o.id}</b>{' '}
                              <span className="muted" style={{ fontSize: '0.88rem', marginLeft: 6 }}>
                                {o.at}
                              </span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                              <span className={`status-badge ${meta.cls}`}>{meta.label}</span>
                              <b>{fmt(o.total)}</b>
                            </div>
                          </div>
                          <p className="muted" style={{ fontSize: '0.9rem', marginBottom: 12 }}>
                            {o.items
                              .map((i) => `${i.qty}× ${i.name}${i.opts ? ` (${i.opts})` : ''}`)
                              .join(', ')}
                          </p>
                          <button
                            className="btn sm ghost"
                            type="button"
                            style={{ color: 'var(--ink)' }}
                            onClick={() => handleReorder(o)}
                          >
                            Reorder
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="empty">
                    No past orders yet. <Link to="/menu">Explore the menu</Link>.
                  </div>
                ))}

              {activeTab === 'fav' &&
                (favoriteItems.length ? (
                  <div className="grid">
                    {favoriteItems.map((item) => (
                      <MenuCard key={item.id} item={item} />
                    ))}
                  </div>
                ) : (
                  <div className="empty">
                    Tap the heart on any menu item to save it here.
                  </div>
                ))}

              {activeTab === 'res' &&
                (reservations.length ? (
                  <div className="stack">
                    {reservations.map((r, i) => {
                      const rKey = r.id || `${r.date}-${r.time}-${i}`;
                      const isCancelled = (r.status || '').toLowerCase() === 'cancelled';
                      const isCompleted = (r.status || '').toLowerCase() === 'completed';
                      const meta = getSimpleMeta(r.status || 'confirmed');
                      return (
                        <div className="panel" key={rKey}>
                          <div className="sum" style={{ alignItems: 'center', gap: 10 }}>
                            <div>
                              <b>
                                {r.date} at {r.time}
                              </b>
                              <br />
                              <span className="muted" style={{ fontSize: '0.9rem' }}>
                                {r.party} {r.party === 1 ? 'guest' : 'guests'} · {r.seat} · {r.name}
                              </span>
                              {r.notes && (
                                <p className="muted" style={{ fontSize: '0.82rem', marginTop: 4 }}>
                                  Note: {r.notes}
                                </p>
                              )}
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                              <span className={`status-badge ${meta.cls}`}>{meta.label}</span>
                              {!isCancelled && !isCompleted && (
                                <button
                                  type="button"
                                  className="btn ghost sm"
                                  disabled={cancellingResKey === rKey}
                                  style={{ color: 'var(--err)', borderColor: 'rgba(179, 59, 46, 0.3)' }}
                                  onClick={() => handleCancelReservation(r, rKey)}
                                >
                                  {cancellingResKey === rKey ? 'Cancelling…' : 'Cancel booking'}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="empty">
                    No reservations yet. <Link to="/reserve">Book a table</Link>.
                  </div>
                ))}

              {activeTab === 'work' &&
                (workshopBookings?.length ? (
                  <div className="stack">
                    {workshopBookings.map((w) => {
                      const meta = getSimpleMeta(w.status || 'reserved');
                      return (
                        <div className="panel" key={w.id}>
                          <div className="sum" style={{ alignItems: 'center', gap: 10 }}>
                            <div>
                              <b>{w.workshop_title}</b>
                              <br />
                              <span className="muted" style={{ fontSize: '0.9rem' }}>
                                {w.schedule} · {w.fee}
                              </span>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
                              <span className={`status-badge ${meta.cls}`}>{meta.label}</span>
                              {w.status !== 'cancelled' && (
                                <button
                                  type="button"
                                  className="btn ghost sm"
                                  disabled={cancellingWorkId === w.id}
                                  style={{ color: 'var(--err)', borderColor: 'rgba(179, 59, 46, 0.3)' }}
                                  onClick={() => handleCancelWorkshop(w)}
                                >
                                  {cancellingWorkId === w.id ? 'Cancelling…' : 'Cancel seat'}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="empty">
                    No workshop seats booked yet. <Link to="/">Visit the Bakehouse Journal</Link>.
                  </div>
                ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
