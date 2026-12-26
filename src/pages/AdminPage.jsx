import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { useStore } from '../context/StoreContext';
import { ADMIN_EMAIL, isAdminUser } from '../config/admin';
import { fmt } from '../data/menu';
import SafeImage from '../components/SafeImage';

const ADMIN_TABS = [
  ['orders', 'Orders'],
  ['reservations', 'Reservations'],
  ['workshops', 'Workshops'],
  ['messages', 'Messages'],
  ['menu', 'Menu Items'],
];

const ORDER_STATUS_OPTIONS = ['pending', 'preparing', 'ready', 'completed', 'cancelled'];
const STATUS_CLASS = {
  pending: 'st-pending',
  received: 'st-pending',
  preparing: 'st-preparing',
  ready: 'st-ready',
  completed: 'st-completed',
  collected: 'st-completed',
  confirmed: 'st-ready',
  reserved: 'st-ready',
  cancelled: 'st-cancelled',
};

const EMPTY_MENU_FORM = {
  id: '',
  name: '',
  category: 'Hot Coffee',
  price: '',
  kcal: '120',
  prep_time: '4 min',
  badge: '',
  img_url: '',
  short_desc: '',
  details: '',
  dietary_tags: '',
  ingredients: '',
  recipe: '',
  pairings: '',
  sort_order: '20',
  is_available: true,
};

const splitComma = (str) =>
  (str || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

const splitLines = (str) =>
  (str || '')
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

function slugifyId(name) {
  return (name || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export default function AdminPage() {
  const { authUser, authLoading, signOut, showToast, refreshMenu } = useStore();
  const isAdmin = isAdminUser(authUser);

  const [tab, setTab] = useState('orders');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [workshops, setWorkshops] = useState([]);
  const [messages, setMessages] = useState([]);
  const [menuRows, setMenuRows] = useState([]);

  const [editingId, setEditingId] = useState(null); // null | 'new' | item.id
  const [form, setForm] = useState(EMPTY_MENU_FORM);
  const [savingMenu, setSavingMenu] = useState(false);

  const loadAll = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const [ordRes, resRes, workRes, msgRes, menuRes] = await Promise.all([
        supabase
          .from('orders')
          .select('*, order_items(*)')
          .order('created_at', { ascending: false }),
        supabase
          .from('reservations')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('workshop_bookings')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('messages')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('menu_items')
          .select('*')
          .order('sort_order', { ascending: true }),
      ]);

      const firstErr =
        ordRes.error || resRes.error || workRes.error || msgRes.error || menuRes.error;
      if (firstErr) {
        setErrorMsg(firstErr.message);
      }

      if (!ordRes.error) setOrders(ordRes.data || []);
      if (!resRes.error) setReservations(resRes.data || []);
      if (!workRes.error) setWorkshops(workRes.data || []);
      if (!msgRes.error) setMessages(msgRes.data || []);
      if (!menuRes.error) setMenuRows(menuRes.data || []);
    } catch (err) {
      setErrorMsg(err?.message || 'Failed to load admin data.');
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) loadAll();
  }, [isAdmin, loadAll]);

  const handleOrderStatus = async (orderId, nextStatus) => {
    const { error } = await supabase
      .from('orders')
      .update({ status: nextStatus })
      .eq('id', orderId);
    if (error) {
      showToast(error.message || 'Could not update order status.', 'cup');
      return;
    }
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
    showToast(`Order marked ${nextStatus}.`, 'cup');
  };

  const handleReservationStatus = async (resId, nextStatus) => {
    const { error } = await supabase
      .from('reservations')
      .update({ status: nextStatus })
      .eq('id', resId);
    if (error) {
      showToast(error.message || 'Could not update reservation.', 'cup');
      return;
    }
    setReservations((prev) =>
      prev.map((r) => (r.id === resId ? { ...r, status: nextStatus } : r))
    );
    showToast(`Reservation ${nextStatus}.`, 'cup');
  };

  const handleWorkshopStatus = async (workId, nextStatus) => {
    const { error } = await supabase
      .from('workshop_bookings')
      .update({ status: nextStatus })
      .eq('id', workId);
    if (error) {
      showToast(error.message || 'Could not update workshop booking.', 'cup');
      return;
    }
    setWorkshops((prev) =>
      prev.map((w) => (w.id === workId ? { ...w, status: nextStatus } : w))
    );
    showToast(`Workshop booking ${nextStatus}.`, 'cup');
  };

  const handleToggleAvailable = async (row) => {
    const nextVal = !row.is_available;
    const { error } = await supabase
      .from('menu_items')
      .update({ is_available: nextVal })
      .eq('id', row.id);
    if (error) {
      showToast(error.message || 'Could not update menu availability.', 'cup');
      return;
    }
    setMenuRows((prev) =>
      prev.map((m) => (m.id === row.id ? { ...m, is_available: nextVal } : m))
    );
    refreshMenu?.();
    showToast(`${row.name} is now ${nextVal ? 'available' : 'hidden'}.`, 'cup');
  };

  const startAddItem = () => {
    setEditingId('new');
    setForm({
      ...EMPTY_MENU_FORM,
      sort_order: String(menuRows.length + 1),
    });
  };

  const startEditItem = (row) => {
    setEditingId(row.id);
    setForm({
      id: row.id,
      name: row.name || '',
      category: row.category || 'Hot Coffee',
      price: String(row.price ?? ''),
      kcal: String(row.kcal ?? 0),
      prep_time: row.prep_time || '4 min',
      badge: row.badge || '',
      img_url: row.img_url || '',
      short_desc: row.short_desc || '',
      details: row.details || '',
      dietary_tags: (row.dietary_tags || []).join(', '),
      ingredients: (row.ingredients || []).join(', '),
      recipe: (row.recipe || []).join('\n'),
      pairings: (row.pairings || []).join(', '),
      sort_order: String(row.sort_order ?? 0),
      is_available: Boolean(row.is_available),
    });
  };

  const handleSaveMenu = async (e) => {
    e.preventDefault();
    const id = editingId === 'new' ? slugifyId(form.id || form.name) : editingId;
    if (!id || !form.name.trim() || !form.price || !form.img_url.trim()) {
      showToast('Please enter name, price, and image URL.', 'cup');
      return;
    }

    const payload = {
      id,
      name: form.name.trim(),
      category: form.category.trim() || 'Hot Coffee',
      price: Number(form.price),
      kcal: Number(form.kcal || 0),
      prep_time: form.prep_time.trim() || '4 min',
      badge: form.badge.trim() || null,
      img_url: form.img_url.trim(),
      short_desc: form.short_desc.trim() || form.name.trim(),
      details: form.details.trim() || form.short_desc.trim() || form.name.trim(),
      dietary_tags: splitComma(form.dietary_tags),
      ingredients: splitComma(form.ingredients),
      recipe: splitLines(form.recipe),
      pairings: splitComma(form.pairings),
      sort_order: Number(form.sort_order || 0),
      is_available: Boolean(form.is_available),
    };

    setSavingMenu(true);
    try {
      const { error } =
        editingId === 'new'
          ? await supabase.from('menu_items').insert(payload)
          : await supabase.from('menu_items').update(payload).eq('id', id);

      if (error) {
        showToast(error.message || 'Could not save menu item.', 'cup');
        return;
      }

      if (editingId === 'new') {
        setMenuRows((prev) => [...prev, payload].sort((a, b) => a.sort_order - b.sort_order));
      } else {
        setMenuRows((prev) =>
          prev
            .map((m) => (m.id === id ? { ...m, ...payload } : m))
            .sort((a, b) => a.sort_order - b.sort_order)
        );
      }

      refreshMenu?.();
      setEditingId(null);
      setForm(EMPTY_MENU_FORM);
      showToast(`Saved ${payload.name}!`, 'cup');
    } finally {
      setSavingMenu(false);
    }
  };

  return (
    <>
      <div className="page-title">
        <div className="wrap">
          <span className="eyebrow">Cafe Management</span>
          <h1>Admin Dashboard</h1>
          <p>Orders, reservations, workshops, messages, and live menu items.</p>
        </div>
      </div>

      <section style={{ paddingTop: 32 }}>
        <div className="wrap admin-wrap">
          {authLoading ? (
            <div className="panel" style={{ textAlign: 'center', padding: 48 }}>
              <p className="muted">Checking admin session…</p>
            </div>
          ) : !authUser ? (
            <div className="panel admin-gate">
              <h2>Sign in required</h2>
              <p className="muted" style={{ margin: '10px 0 22px' }}>
                Please log in with the admin account ({ADMIN_EMAIL}) to manage Ember &amp; Oat.
              </p>
              <Link className="btn" to="/account">
                Go to login
              </Link>
            </div>
          ) : !isAdmin ? (
            <div className="panel admin-gate">
              <h2>Admin access only</h2>
              <p className="muted" style={{ margin: '10px 0 22px' }}>
                You are signed in as <strong>{authUser.email}</strong>, which does not have admin
                access.
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link className="btn" to="/">
                  Back to cafe
                </Link>
                <button className="btn ghost" type="button" onClick={signOut}>
                  Log out
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="admin-kpis">
                <div className="admin-kpi">
                  <small>Orders</small>
                  <strong>{orders.length}</strong>
                </div>
                <div className="admin-kpi">
                  <small>Reservations</small>
                  <strong>{reservations.length}</strong>
                </div>
                <div className="admin-kpi">
                  <small>Workshops</small>
                  <strong>{workshops.length}</strong>
                </div>
                <div className="admin-kpi">
                  <small>Messages</small>
                  <strong>{messages.length}</strong>
                </div>
                <div className="admin-kpi">
                  <small>Menu Items</small>
                  <strong>{menuRows.length}</strong>
                </div>
              </div>

              <div className="admin-toolbar">
                <div className="tabs" style={{ margin: 0 }}>
                  {ADMIN_TABS.map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      className="tab"
                      aria-selected={tab === key}
                      onClick={() => setTab(key)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn ghost sm"
                    style={{ color: 'var(--ink)' }}
                    onClick={loadAll}
                    disabled={loading}
                  >
                    {loading ? 'Refreshing…' : 'Refresh'}
                  </button>
                  <button
                    type="button"
                    className="btn ghost sm"
                    style={{ color: 'var(--ink)' }}
                    onClick={signOut}
                  >
                    Log out
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="panel admin-alert">
                  <strong>Supabase error:</strong> {errorMsg}
                  <p className="muted" style={{ fontSize: '0.84rem', marginTop: 4 }}>
                    Make sure you ran the Step 3 Admin SQL block in Supabase SQL Editor.
                  </p>
                </div>
              )}

              {/* ORDERS */}
              {tab === 'orders' &&
                (orders.length ? (
                  <div className="stack">
                    {orders.map((o) => {
                      const cls = STATUS_CLASS[(o.status || '').toLowerCase()] || 'st-preparing';
                      return (
                        <div className="panel admin-row-card" key={o.id}>
                          <div className="admin-row-head">
                            <div>
                              <h3 style={{ fontSize: '1.15rem' }}>
                                {o.order_code} · {fmt(o.total)}
                              </h3>
                              <p className="muted" style={{ fontSize: '0.86rem', marginTop: 2 }}>
                                {new Date(o.created_at).toLocaleString()} ·{' '}
                                {o.mode === 'delivery' ? 'Delivery' : 'Pickup'}
                                {o.pickup_time ? ` (${o.pickup_time})` : ''}
                              </p>
                            </div>
                            <div className="admin-status-control">
                              <span className={`status-badge ${cls}`}>{o.status}</span>
                              <select
                                aria-label={`Update status for ${o.order_code}`}
                                value={ORDER_STATUS_OPTIONS.includes(o.status) ? o.status : 'preparing'}
                                onChange={(e) => handleOrderStatus(o.id, e.target.value)}
                              >
                                {ORDER_STATUS_OPTIONS.map((st) => (
                                  <option key={st} value={st}>
                                    {st.charAt(0).toUpperCase() + st.slice(1)}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div className="admin-meta-line">
                            <span>
                              <strong>Customer:</strong> {o.customer_name}
                            </span>
                            <span>
                              <strong>Phone:</strong> {o.customer_phone}
                            </span>
                            <span>
                              <strong>Email:</strong> {o.customer_email}
                            </span>
                            <span>
                              <strong>Payment:</strong> {o.payment_method}
                            </span>
                            {o.promo_code && (
                              <span>
                                <strong>Promo:</strong> {o.promo_code}
                              </span>
                            )}
                          </div>

                          {o.delivery_address && (
                            <p className="muted" style={{ fontSize: '0.86rem' }}>
                              <strong>Address:</strong> {o.delivery_address}
                            </p>
                          )}

                          {o.order_items?.length > 0 && (
                            <ul className="admin-items-list">
                              {o.order_items.map((li) => (
                                <li key={li.id}>
                                  <span>
                                    <strong>
                                      {li.qty}× {li.item_name}
                                    </strong>
                                    {li.options ? ` — ${li.options}` : ''}
                                  </span>
                                  <span>{fmt(Number(li.unit_price) * Number(li.qty))}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="empty">No orders received yet.</div>
                ))}

              {/* RESERVATIONS */}
              {tab === 'reservations' &&
                (reservations.length ? (
                  <div className="stack">
                    {reservations.map((r) => {
                      const cls = STATUS_CLASS[(r.status || '').toLowerCase()] || 'st-ready';
                      return (
                        <div className="panel admin-row-card" key={r.id}>
                          <div className="admin-row-head">
                            <div>
                              <h3 style={{ fontSize: '1.1rem' }}>
                                {r.res_date} at {r.res_time} · {r.party_size}{' '}
                                {r.party_size === 1 ? 'guest' : 'guests'} ({r.seating})
                              </h3>
                              <p className="muted" style={{ fontSize: '0.86rem', marginTop: 2 }}>
                                {r.guest_name} · {r.guest_phone}
                                {r.guest_email ? ` · ${r.guest_email}` : ''}
                              </p>
                            </div>
                            <div className="admin-status-control">
                              <span className={`status-badge ${cls}`}>{r.status}</span>
                              {r.status !== 'confirmed' && (
                                <button
                                  type="button"
                                  className="btn sm"
                                  onClick={() => handleReservationStatus(r.id, 'confirmed')}
                                >
                                  Confirm
                                </button>
                              )}
                              {r.status !== 'cancelled' && (
                                <button
                                  type="button"
                                  className="btn ghost sm"
                                  style={{ color: 'var(--err)', borderColor: 'rgba(179,59,46,0.3)' }}
                                  onClick={() => handleReservationStatus(r.id, 'cancelled')}
                                >
                                  Cancel
                                </button>
                              )}
                            </div>
                          </div>
                          {r.special_requests && (
                            <p className="muted" style={{ fontSize: '0.86rem' }}>
                              <strong>Note:</strong> {r.special_requests}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="empty">No table reservations yet.</div>
                ))}

              {/* WORKSHOPS */}
              {tab === 'workshops' &&
                (workshops.length ? (
                  <div className="stack">
                    {workshops.map((w) => {
                      const cls = STATUS_CLASS[(w.status || '').toLowerCase()] || 'st-ready';
                      return (
                        <div className="panel admin-row-card" key={w.id}>
                          <div className="admin-row-head">
                            <div>
                              <h3 style={{ fontSize: '1.08rem' }}>{w.workshop_title}</h3>
                              <p className="muted" style={{ fontSize: '0.86rem', marginTop: 2 }}>
                                {w.schedule} · {w.fee}
                                {w.guest_email ? ` · ${w.guest_email}` : ' · Guest'}
                              </p>
                            </div>
                            <div className="admin-status-control">
                              <span className={`status-badge ${cls}`}>{w.status}</span>
                              {w.status !== 'cancelled' && (
                                <button
                                  type="button"
                                  className="btn ghost sm"
                                  style={{ color: 'var(--err)', borderColor: 'rgba(179,59,46,0.3)' }}
                                  onClick={() => handleWorkshopStatus(w.id, 'cancelled')}
                                >
                                  Cancel
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="empty">No workshop bookings yet.</div>
                ))}

              {/* MESSAGES */}
              {tab === 'messages' &&
                (messages.length ? (
                  <div className="stack">
                    {messages.map((m) => (
                      <div className="panel admin-row-card" key={m.id}>
                        <div className="admin-row-head">
                          <div>
                            <span className="status-badge st-preparing" style={{ marginBottom: 6 }}>
                              {m.topic}
                            </span>
                            <h3 style={{ fontSize: '1.08rem', marginTop: 4 }}>{m.name}</h3>
                            <p className="muted" style={{ fontSize: '0.85rem' }}>
                              <a href={`mailto:${m.email}`} style={{ color: 'var(--accent-hover)' }}>
                                {m.email}
                              </a>{' '}
                              · {new Date(m.created_at).toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <p style={{ fontSize: '0.94rem', lineHeight: 1.55 }}>{m.message}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty">No contact messages yet.</div>
                ))}

              {/* MENU ITEMS */}
              {tab === 'menu' && (
                <div className="stack">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                    <p className="muted">
                      Toggle availability, edit prices/details, or add a new dish live.
                    </p>
                    <button type="button" className="btn sm" onClick={startAddItem}>
                      + Add menu item
                    </button>
                  </div>

                  {editingId && (
                    <form className="panel stack admin-menu-form" onSubmit={handleSaveMenu}>
                      <h3>{editingId === 'new' ? 'Add new menu item' : `Edit ${form.name}`}</h3>
                      <div className="cols">
                        <label className="f">
                          Name
                          <input
                            required
                            value={form.name}
                            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                          />
                        </label>
                        <label className="f">
                          ID (slug)
                          <input
                            disabled={editingId !== 'new'}
                            placeholder="auto-generated-from-name"
                            value={form.id}
                            onChange={(e) => setForm((f) => ({ ...f, id: e.target.value }))}
                          />
                        </label>
                      </div>
                      <div className="cols">
                        <label className="f">
                          Category
                          <input
                            value={form.category}
                            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                          />
                        </label>
                        <label className="f">
                          Price (₹)
                          <input
                            required
                            type="number"
                            min="0"
                            step="1"
                            value={form.price}
                            onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                          />
                        </label>
                      </div>
                      <div className="cols">
                        <label className="f">
                          Calories (kcal)
                          <input
                            type="number"
                            min="0"
                            value={form.kcal}
                            onChange={(e) => setForm((f) => ({ ...f, kcal: e.target.value }))}
                          />
                        </label>
                        <label className="f">
                          Prep time
                          <input
                            value={form.prep_time}
                            onChange={(e) => setForm((f) => ({ ...f, prep_time: e.target.value }))}
                          />
                        </label>
                      </div>
                      <div className="cols">
                        <label className="f">
                          Badge (optional)
                          <input
                            placeholder="Bestseller, Vegan..."
                            value={form.badge}
                            onChange={(e) => setForm((f) => ({ ...f, badge: e.target.value }))}
                          />
                        </label>
                        <label className="f">
                          Sort order
                          <input
                            type="number"
                            value={form.sort_order}
                            onChange={(e) => setForm((f) => ({ ...f, sort_order: e.target.value }))}
                          />
                        </label>
                      </div>
                      <label className="f">
                        Image URL
                        <input
                          required
                          type="url"
                          placeholder="https://images.unsplash.com/..."
                          value={form.img_url}
                          onChange={(e) => setForm((f) => ({ ...f, img_url: e.target.value }))}
                        />
                      </label>
                      <label className="f">
                        Short description
                        <input
                          value={form.short_desc}
                          onChange={(e) => setForm((f) => ({ ...f, short_desc: e.target.value }))}
                        />
                      </label>
                      <label className="f">
                        Full details
                        <textarea
                          rows={2}
                          value={form.details}
                          onChange={(e) => setForm((f) => ({ ...f, details: e.target.value }))}
                        />
                      </label>
                      <div className="cols">
                        <label className="f">
                          Dietary tags (comma-separated)
                          <input
                            placeholder="Vegan, Eggless"
                            value={form.dietary_tags}
                            onChange={(e) => setForm((f) => ({ ...f, dietary_tags: e.target.value }))}
                          />
                        </label>
                        <label className="f">
                          Pairings (item IDs, comma-separated)
                          <input
                            placeholder="croissant, brownie"
                            value={form.pairings}
                            onChange={(e) => setForm((f) => ({ ...f, pairings: e.target.value }))}
                          />
                        </label>
                      </div>
                      <label className="f">
                        Key ingredients (comma-separated)
                        <input
                          placeholder="Espresso, Milk, Foam"
                          value={form.ingredients}
                          onChange={(e) => setForm((f) => ({ ...f, ingredients: e.target.value }))}
                        />
                      </label>
                      <label className="f">
                        Short recipe (one step per line)
                        <textarea
                          rows={3}
                          value={form.recipe}
                          onChange={(e) => setForm((f) => ({ ...f, recipe: e.target.value }))}
                        />
                      </label>
                      <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.92rem' }}>
                        <input
                          type="checkbox"
                          checked={form.is_available}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, is_available: e.target.checked }))
                          }
                        />
                        Available on live menu
                      </label>
                      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                        <button type="submit" className="btn sm" disabled={savingMenu}>
                          {savingMenu ? 'Saving…' : 'Save item'}
                        </button>
                        <button
                          type="button"
                          className="btn ghost sm"
                          style={{ color: 'var(--ink)' }}
                          onClick={() => setEditingId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="admin-menu-grid">
                    {menuRows.map((row) => (
                      <div className="panel admin-menu-card" key={row.id}>
                        <div className="admin-menu-thumb">
                          <SafeImage src={row.img_url} alt={row.name} />
                        </div>
                        <div className="admin-menu-info">
                          <div className="sum" style={{ alignItems: 'center', gap: 8 }}>
                            <b>{row.name}</b>
                            <span className={`status-badge ${row.is_available ? 'st-ready' : 'st-cancelled'}`}>
                              {row.is_available ? 'Available' : 'Hidden'}
                            </span>
                          </div>
                          <p className="muted" style={{ fontSize: '0.84rem' }}>
                            {row.category} · {fmt(row.price)} · {row.kcal} kcal
                          </p>
                          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 8 }}>
                            <button
                              type="button"
                              className="btn sm ghost"
                              style={{ color: 'var(--ink)' }}
                              onClick={() => startEditItem(row)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="btn sm ghost"
                              style={{
                                color: row.is_available ? 'var(--err)' : 'var(--ok)',
                                borderColor: 'var(--border)',
                              }}
                              onClick={() => handleToggleAvailable(row)}
                            >
                              {row.is_available ? 'Hide' : 'Show'}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
