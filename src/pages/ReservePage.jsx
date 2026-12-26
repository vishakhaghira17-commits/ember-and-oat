import { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { RESERVE_TIMES, SEATING_OPTIONS } from '../data/site';
import { useStore } from '../context/StoreContext';
import { validateEmail, validatePhone, validateRequired } from '../utils/validation';
import { HappyBearSvg } from '../components/BearArt';
import ReserveTableScene from '../components/ReserveTableScene';

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

export default function ReservePage() {
  const { addReservation, showToast, authUser } = useStore();
  const today = useMemo(getToday, []);

  const [date, setDate] = useState(today);
  const [time, setTime] = useState('');
  const [party, setParty] = useState(2);
  const [seat, setSeat] = useState(SEATING_OPTIONS[0]);
  const [name, setName] = useState(authUser?.user_metadata?.full_name || '');
  const [email, setEmail] = useState(authUser?.email || '');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState({});
  const [booked, setBooked] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authUser) return;
    setName((prev) => prev || authUser.user_metadata?.full_name || '');
    setEmail((prev) => prev || authUser.email || '');
  }, [authUser]);

  const handlePanelMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${(e.clientX - r.left).toFixed(1)}px`);
    el.style.setProperty('--my', `${(e.clientY - r.top).toFixed(1)}px`);
  };

  const dateHash = useMemo(
    () => [...(date || '')].reduce((sum, ch) => sum + ch.charCodeAt(0), 0),
    [date]
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {
      name: validateRequired(name),
      email: email.trim() ? validateEmail(email) : '',
      phone: validatePhone(phone),
      time: time ? '' : 'Choose a time slot.',
    };
    setErrors(nextErrors);
    const missing = [];
    if (nextErrors.time) missing.push('a time slot');
    if (nextErrors.name) missing.push('your name');
    if (nextErrors.email) missing.push('a valid email');
    if (nextErrors.phone) missing.push('a valid phone number');
    if (missing.length) {
      showToast(`Please add ${missing.join(', ')}.`, 'cup');
      const firstBad = e.currentTarget.querySelector('.bad, .slots');
      firstBad?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setSubmitting(true);
    try {
      const result = await addReservation({ date, time, party, seat, name, email, phone, notes });
      if (!result.ok) {
        showToast(result.error || 'Could not save reservation.', 'cup');
        return;
      }

      setBooked(result.entry);
      showToast(`Woohoo! Table saved for ${result.entry.name} at ${result.entry.time}.`, 'bear');
      setDate(today);
      setTime('');
      setParty(2);
      setSeat(SEATING_OPTIONS[0]);
      setPhone('');
      setNotes('');
      setErrors({});
    } catch {
      showToast('Network error while booking table. Please try again.', 'cup');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-title reserve-page-title">
        <div className="wrap">
          <span className="eyebrow auto-title-slide ats-1">Table Booking</span>
          <h1 className="auto-title-slide ats-2">Reserve a table</h1>
          <p className="auto-title-slide ats-3">
            Pick your seating and party size — watch the table update live.
          </p>
        </div>
      </div>

      <section className="reserve-section">
        <div className="wrap">
          {booked ? (
            <div className="panel reserve-happy-card">
              <HappyBearSvg />
              <h2>We're saving your seat, {booked.name}!</h2>
              <p className="muted" style={{ marginBottom: 20 }}>
                {booked.party} {booked.party === 1 ? 'guest' : 'guests'} · {booked.seat} seating ·{' '}
                {booked.date} at {booked.time}
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link className="btn" to="/account">
                  View reservations
                </Link>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => setBooked(null)}
                >
                  Book another table
                </button>
              </div>
            </div>
          ) : (
            <form className="reserve-one-frame" onSubmit={handleSubmit} noValidate>
              {/* Live compact preview column — stays visible right beside/above the controls! */}
              <div className="reserve-preview-col">
                <ReserveTableScene seating={seat} party={party} />
                <div
                  className="panel stack reserve-fx-panel reserve-summary-compact"
                  onMouseMove={handlePanelMove}
                >
                  <span className="fx-spotlight" aria-hidden="true" />
                  <h3>Booking summary</h3>
                  <div className="summary-grid">
                    <div className="sum-cell">
                      <small>Date</small>
                      <b>{date || '–'}</b>
                    </div>
                    <div className="sum-cell">
                      <small>Time</small>
                      <b>{time || 'Pick slot'}</b>
                    </div>
                    <div className="sum-cell">
                      <small>Guests</small>
                      <b>{party}</b>
                    </div>
                    <div className="sum-cell">
                      <small>Seating</small>
                      <b>{seat}</b>
                    </div>
                  </div>
                  <button className="btn full" type="submit" disabled={submitting}>
                    {submitting ? 'Booking…' : 'Confirm reservation'}
                  </button>
                </div>
              </div>

              {/* Compact Booking Form right beside the live table preview */}
              <div
                className="panel stack reserve-fx-panel reserve-form-compact"
                onMouseMove={handlePanelMove}
              >
                <span className="fx-spotlight" aria-hidden="true" />

                <div className="cols">
                  <div>
                    <b className="field-lbl">Party size</b>
                    <div className="qty" style={{ marginTop: 6 }}>
                      <button
                        type="button"
                        aria-label="Fewer guests"
                        onClick={() => setParty((n) => Math.max(1, n - 1))}
                      >
                        −
                      </button>
                      <span key={party} className="party-num-pop">{party}</span>
                      <button
                        type="button"
                        aria-label="More guests"
                        onClick={() => setParty((n) => Math.min(12, n + 1))}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <label className="f">
                    Seating place
                    <select value={seat} onChange={(e) => setSeat(e.target.value)}>
                      {SEATING_OPTIONS.map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="f">
                  Date
                  <input
                    type="date"
                    min={today}
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      setTime('');
                    }}
                  />
                </label>

                <div>
                  <b className="field-lbl">Time</b>
                  <div className="slots" style={{ marginTop: 6 }}>
                    {RESERVE_TIMES.map((slot, i) => {
                      const full = (dateHash + i * 7) % 5 === 0;
                      return (
                        <button
                          key={slot}
                          type="button"
                          className="slot"
                          disabled={full}
                          aria-pressed={time === slot}
                          onClick={() => {
                            setTime(slot);
                            setErrors((prev) => ({ ...prev, time: '' }));
                          }}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.time && <div className="err">{errors.time}</div>}
                </div>

                <div className="cols">
                  <label className="f">
                    Name
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={errors.name ? 'bad' : ''}
                    />
                    {errors.name && <span className="err">{errors.name}</span>}
                  </label>
                  <label className="f">
                    Phone
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className={errors.phone ? 'bad' : ''}
                    />
                    {errors.phone && <span className="err">{errors.phone}</span>}
                  </label>
                </div>

                <label className="f">
                  Email (optional)
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@email.com"
                    className={errors.email ? 'bad' : ''}
                  />
                  {errors.email && <span className="err">{errors.email}</span>}
                </label>

                <label className="f">
                  Special requests
                  <textarea
                    rows={2}
                    placeholder="Birthday, high chair, allergies"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </label>

                <div className="mobile-confirm-bar">
                  <button className="btn full" type="submit" disabled={submitting}>
                    {submitting
                      ? 'Booking…'
                      : `Confirm reservation (${party} · ${seat}${time ? ` · ${time}` : ''})`}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
