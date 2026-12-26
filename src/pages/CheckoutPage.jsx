import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fmt } from '../data/menu';
import { useStore } from '../context/StoreContext';
import { validateEmail, validatePhone, validateRequired } from '../utils/validation';

const STEPS = ['Cart', 'Details', 'Payment', 'Confirmation'];

export default function CheckoutPage() {
  const { cartItems, cartTotal, placeOrder, showToast, authUser } = useStore();

  const [step, setStep] = useState(1);
  const [mode, setMode] = useState('pickup');
  const [name, setName] = useState(authUser?.user_metadata?.full_name || '');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState(authUser?.email || '');
  const [pickupTime, setPickupTime] = useState('');
  const [address, setAddress] = useState('');
  const [payment, setPayment] = useState('Pay at counter');
  const [promoInput, setPromoInput] = useState('');
  const [promoRate, setPromoRate] = useState(0);
  const [promoMsg, setPromoMsg] = useState({ text: '', ok: false });
  const [errors, setErrors] = useState({});
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authUser) return;
    setName((prev) => prev || authUser.user_metadata?.full_name || '');
    setEmail((prev) => prev || authUser.email || '');
  }, [authUser]);

  const discount = cartTotal * promoRate;
  const deliveryFee = mode === 'delivery' && cartTotal > 0 ? 40 : 0;
  const grandTotal = cartTotal - discount + deliveryFee;

  const applyPromo = () => {
    if (promoInput.trim().toUpperCase() === 'CAFE10') {
      setPromoRate(0.1);
      setPromoMsg({ text: '10% discount applied.', ok: true });
    } else {
      setPromoRate(0);
      setPromoMsg({ text: 'That code is not valid.', ok: false });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!cartItems.length) {
      showToast('Add something to your cart first.');
      return;
    }

    const nextErrors = {
      name: validateRequired(name),
      phone: validatePhone(phone),
      email: validateEmail(email),
      pickupTime: mode === 'pickup' ? validateRequired(pickupTime) : '',
      address: mode === 'delivery' ? validateRequired(address) : '',
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) {
      showToast('Please complete all required checkout fields.', 'cup');
      const firstBad = e.currentTarget.querySelector('.bad');
      firstBad?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setSubmitting(true);
    try {
      const result = await placeOrder({
        name,
        phone,
        email,
        mode,
        pickupTime,
        address,
        payment,
        promoCode: promoRate > 0 ? 'CAFE10' : '',
        subtotal: cartTotal,
        discount,
        deliveryFee,
        total: grandTotal,
      });

      if (!result.ok) {
        showToast(result.error || 'Could not place order. Please try again.', 'cup');
        return;
      }

      setConfirmedOrder(result.order);
      setStep(3);
      showToast(`Order ${result.order.id} placed!`, 'cup');
    } catch {
      showToast('Network error while placing order. Please try again.', 'cup');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="page-title">
        <div className="wrap">
          <h1>Checkout</h1>
          <p>Almost there. Review your order and tell us how you would like it.</p>
        </div>
      </div>

      <section style={{ paddingTop: 40 }}>
        <div className="wrap">
          <div className="steps">
            {STEPS.map((label, idx) => (
              <span key={label} className={idx <= step ? 'on' : ''}>
                {label}
              </span>
            ))}
          </div>

          {confirmedOrder ? (
            <div className="panel" style={{ textAlign: 'center', padding: '50px 24px' }}>
              <h2>Order {confirmedOrder.id} confirmed</h2>
              <p className="muted" style={{ margin: '12px 0 24px' }}>
                We'll have it ready shortly. You can follow it from your account.
              </p>
              <Link className="btn" to="/account">
                Track order
              </Link>
            </div>
          ) : (
            <form className="two" onSubmit={handleSubmit} noValidate>
              <div className="stack">
                <div className="panel stack">
                  <h3>Your details</h3>
                  <div className="cols">
                    <label className="f">
                      Full name
                      <input
                        autoComplete="name"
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
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={errors.phone ? 'bad' : ''}
                      />
                      {errors.phone && <span className="err">{errors.phone}</span>}
                    </label>
                  </div>
                  <label className="f">
                    Email
                    <input
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={errors.email ? 'bad' : ''}
                    />
                    {errors.email && <span className="err">{errors.email}</span>}
                  </label>
                </div>

                <div className="panel stack">
                  <h3>How would you like it?</h3>
                  <div className="seg" style={{ justifySelf: 'start' }}>
                    <button
                      type="button"
                      aria-pressed={mode === 'pickup'}
                      onClick={() => setMode('pickup')}
                    >
                      Pickup
                    </button>
                    <button
                      type="button"
                      aria-pressed={mode === 'delivery'}
                      onClick={() => setMode('delivery')}
                    >
                      Delivery
                    </button>
                  </div>

                  {mode === 'pickup' ? (
                    <label className="f">
                      Pickup time
                      <select
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className={errors.pickupTime ? 'bad' : ''}
                      >
                        <option value="">Choose a time</option>
                        <option>In 15 minutes</option>
                        <option>In 30 minutes</option>
                        <option>In 1 hour</option>
                      </select>
                      {errors.pickupTime && <span className="err">{errors.pickupTime}</span>}
                    </label>
                  ) : (
                    <label className="f">
                      Delivery address
                      <textarea
                        rows={3}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className={errors.address ? 'bad' : ''}
                      />
                      {errors.address && <span className="err">{errors.address}</span>}
                    </label>
                  )}
                </div>

                <div className="panel stack">
                  <h3>Payment</h3>
                  <div className="opts">
                    {['Pay at counter', 'UPI on arrival', 'Card on arrival'].map((method) => (
                      <label key={method}>
                        <input
                          type="radio"
                          name="pay"
                          checked={payment === method}
                          onChange={() => setPayment(method)}
                        />
                        <span>{method}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="panel stack" style={{ position: 'sticky', top: 90 }}>
                <h3>Order summary</h3>
                <div className="stack">
                  {cartItems.length ? (
                    cartItems.map((item) => (
                      <div className="sum" key={item.key}>
                        <span>
                          {item.qty} × {item.name}
                        </span>
                        <span>{fmt(item.qty * item.price)}</span>
                      </div>
                    ))
                  ) : (
                    <p className="muted">Cart is empty.</p>
                  )}
                  <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '6px 0' }} />
                  <div className="sum">
                    <span>Subtotal</span>
                    <span>{fmt(cartTotal)}</span>
                  </div>
                  {promoRate > 0 && (
                    <div className="sum" style={{ color: 'var(--ok)' }}>
                      <span>Promo CAFE10</span>
                      <span>−{fmt(discount)}</span>
                    </div>
                  )}
                  {deliveryFee > 0 && (
                    <div className="sum">
                      <span>Delivery</span>
                      <span>{fmt(deliveryFee)}</span>
                    </div>
                  )}
                  <div className="sum big" style={{ marginTop: 8 }}>
                    <span>Total</span>
                    <span>{fmt(grandTotal)}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    placeholder="Promo code"
                    aria-label="Promo code"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn ghost sm"
                    style={{ color: 'var(--ink)' }}
                    onClick={applyPromo}
                  >
                    Apply
                  </button>
                </div>
                {promoMsg.text && (
                  <div
                    className="err"
                    style={{ color: promoMsg.ok ? 'var(--ok)' : 'var(--err)' }}
                  >
                    {promoMsg.text}
                  </div>
                )}

                <button className="btn full" type="submit" disabled={submitting}>
                  {submitting ? 'Placing order…' : 'Place order'}
                </button>
              </aside>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
