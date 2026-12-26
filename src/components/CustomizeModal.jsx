import { useState, useEffect, useRef, useMemo } from 'react';
import {
  MENU,
  CUR,
  fmt,
  DRINK_CATEGORIES,
  CUSTOM_SIZES,
  CUSTOM_MILKS,
  CUSTOM_SUGAR,
  CUSTOM_ICE,
  CUSTOM_ADDONS,
} from '../data/menu';
import { useStore } from '../context/StoreContext';
import Icon from './Icon';
import SafeImage from './SafeImage';

function RadioGroup({ legend, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{legend}</legend>
      <div className="opts">
        {options.map(([label, extraPrice]) => (
          <label key={label}>
            <input
              type="radio"
              name={name}
              value={label}
              checked={value === label}
              onChange={() => onChange(label)}
            />
            <span>
              {label}
              {extraPrice ? ` +${CUR}${extraPrice}` : ''}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function CustomizeModal({ item, onClose, onSelectItem }) {
  const { addToCart, showToast, wishlist, toggleWishlist, menuItems } = useStore();
  const sourceMenu = menuItems?.length ? menuItems : MENU;
  const isDrink = item ? DRINK_CATEGORIES.includes(item.c) : false;
  const isIced = item ? item.c === 'Iced Drinks' : false;

  const [size, setSize] = useState('Regular');
  const [milk, setMilk] = useState('Whole');
  const [sugar, setSugar] = useState('Regular');
  const [ice, setIce] = useState('Regular');
  const [addons, setAddons] = useState([]);
  const [skippedIngredients, setSkippedIngredients] = useState([]);
  const [selectedPairings, setSelectedPairings] = useState([]);
  const [customNote, setCustomNote] = useState('');
  const [qty, setQty] = useState(1);

  const boxRef = useRef(null);
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!item) return;
    setSize('Regular');
    setMilk('Whole');
    setSugar('Regular');
    setIce('Regular');
    setAddons([]);
    setSkippedIngredients([]);
    setSelectedPairings([]);
    setCustomNote('');
    setQty(1);
    boxRef.current?.scrollTo({ top: 0, behavior: 'auto' });
    const id = setTimeout(() => closeBtnRef.current?.focus(), 0);
    return () => clearTimeout(id);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  const pairingItems = useMemo(() => {
    if (!item?.pairings?.length) return [];
    return item.pairings
      .map((id) => sourceMenu.find((m) => m.id === id))
      .filter(Boolean);
  }, [item, sourceMenu]);

  if (!item) return null;

  const isFavorite = wishlist.includes(item.id);
  const findPrice = (list, label) => list.find(([l]) => l === label)?.[1] || 0;

  const unitPrice = isDrink
    ? item.p +
      findPrice(CUSTOM_SIZES, size) +
      findPrice(CUSTOM_MILKS, milk) +
      addons.reduce((sum, label) => sum + findPrice(CUSTOM_ADDONS, label), 0)
    : item.p;

  const pairingsTotal = pairingItems
    .filter((p) => selectedPairings.includes(p.id))
    .reduce((sum, p) => sum + p.p, 0);

  const grandTotal = unitPrice * qty + pairingsTotal;

  const toggleAddon = (label) => {
    setAddons((prev) =>
      prev.includes(label) ? prev.filter((a) => a !== label) : [...prev, label]
    );
  };

  const toggleSkipIngredient = (ing) => {
    setSkippedIngredients((prev) =>
      prev.includes(ing) ? prev.filter((x) => x !== ing) : [...prev, ing]
    );
  };

  const togglePairing = (id) => {
    setSelectedPairings((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const drinkOpts = isDrink
      ? [size, milk, sugar, isIced ? ice : null, ...addons].filter(Boolean)
      : [];
    const skipOpts = skippedIngredients.map((ing) => `No ${ing}`);
    const trimmedNote = customNote.trim();
    const opts = [
      ...drinkOpts,
      ...skipOpts,
      trimmedNote ? `Note: ${trimmedNote}` : null,
    ]
      .filter(Boolean)
      .join(', ');

    addToCart({
      key: item.id + opts,
      id: item.id,
      name: item.n,
      price: unitPrice,
      opts,
      qty,
    });

    const chosenPairings = pairingItems.filter((p) => selectedPairings.includes(p.id));
    chosenPairings.forEach((p) => {
      addToCart({
        key: `${p.id}Standard`,
        id: p.id,
        name: p.n,
        price: p.p,
        opts: 'Paired selection',
        qty: 1,
      });
    });

    onClose();
    if (chosenPairings.length) {
      showToast(
        `Yum! ${item.n} + ${chosenPairings.length} pairing${chosenPairings.length > 1 ? 's' : ''} hopped into your bag`,
        'cup'
      );
    } else {
      showToast(`Yum! ${item.n} hopped into your bag`, 'cup');
    }
  };

  return (
    <div
      className="modal on"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={boxRef}
        className="box dish-modal-box"
        role="dialog"
        aria-modal="true"
        aria-label={`${item.n} details and customization`}
      >
        <div className="dish-hero">
          <SafeImage src={item.img} alt={item.n} eager />
          {item.badge && <span className="photo-pill">{item.badge}</span>}
          <div className="dish-hero-actions">
            <button
              type="button"
              className="dish-icon-btn heart-inline"
              aria-pressed={isFavorite}
              aria-label={`Save ${item.n}`}
              onClick={() => toggleWishlist(item.id)}
            >
              <Icon name="heart" />
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              className="dish-icon-btn"
              aria-label="Close"
              onClick={onClose}
            >
              <Icon name="x" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="dish-modal-body">
          <div className="dish-title-row">
            <div>
              <h2>{item.n}</h2>
              {item.d.length > 0 && (
                <div className="tags-row" style={{ marginTop: 8 }}>
                  {item.d.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <span className="dish-price">{fmt(item.p)}</span>
          </div>

          <p className="dish-description">{item.details || item.t}</p>

          <div className="dish-meta-strip">
            <div className="dish-meta-chip">
              <span className="dish-meta-label">Energy</span>
              <strong>{item.kcal} kcal</strong>
            </div>
            <div className="dish-meta-chip">
              <span className="dish-meta-label">Prep time</span>
              <strong>{item.prepTime}</strong>
            </div>
            <div className="dish-meta-chip">
              <span className="dish-meta-label">Category</span>
              <strong>{item.c}</strong>
            </div>
          </div>

          {item.ingredients?.length > 0 && (
            <section className="dish-section">
              <div className="dish-section-head">
                <h3>Key ingredients</h3>
                <span className="muted" style={{ fontSize: '0.78rem' }}>
                  Tap any to skip (allergy-friendly)
                </span>
              </div>
              <div className="ing-grid">
                {item.ingredients.map((ing) => {
                  const skipped = skippedIngredients.includes(ing);
                  return (
                    <button
                      key={ing}
                      type="button"
                      className={`ing-chip ${skipped ? 'skipped' : ''}`}
                      aria-pressed={skipped}
                      onClick={() => toggleSkipIngredient(ing)}
                    >
                      <span>{skipped ? `No ${ing}` : ing}</span>
                      <span className="ing-state">{skipped ? 'Skipped ✕' : 'Skip'}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {item.recipe?.length > 0 && (
            <section className="dish-section">
              <h3>Short recipe · How we make it</h3>
              <ol className="dish-recipe">
                {item.recipe.map((step, i) => (
                  <li key={i}>
                    <span className="recipe-num">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {isDrink && (
            <section className="dish-section dish-customize-section">
              <h3>Customize your cup</h3>
              <RadioGroup
                legend="Size"
                name="Size"
                options={CUSTOM_SIZES}
                value={size}
                onChange={setSize}
              />
              <RadioGroup
                legend="Milk"
                name="Milk"
                options={CUSTOM_MILKS}
                value={milk}
                onChange={setMilk}
              />
              <RadioGroup
                legend="Sugar"
                name="Sugar"
                options={CUSTOM_SUGAR}
                value={sugar}
                onChange={setSugar}
              />
              {isIced && (
                <RadioGroup
                  legend="Ice"
                  name="Ice"
                  options={CUSTOM_ICE}
                  value={ice}
                  onChange={setIce}
                />
              )}
              <fieldset>
                <legend>Add-ons</legend>
                <div className="opts">
                  {CUSTOM_ADDONS.map(([label, extraPrice]) => (
                    <label key={label}>
                      <input
                        type="checkbox"
                        name="Add"
                        value={label}
                        checked={addons.includes(label)}
                        onChange={() => toggleAddon(label)}
                      />
                      <span>
                        {label} +{CUR}
                        {extraPrice}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </section>
          )}

          <section className="dish-section">
            <div className="dish-section-head">
              <h3>Add a message / special instructions</h3>
              <span className="muted" style={{ fontSize: '0.78rem' }}>
                {customNote.length}/180
              </span>
            </div>
            <label className="f" style={{ margin: 0 }}>
              <textarea
                rows={2}
                maxLength={180}
                placeholder="e.g. avoid tomato, add extra cheese, make it less spicy..."
                aria-label="Special instructions for this dish"
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                style={{ width: '100%', resize: 'vertical' }}
              />
            </label>
          </section>

          {pairingItems.length > 0 && (
            <section className="dish-section">
              <div className="dish-section-head">
                <h3>Goes beautifully with</h3>
                <span className="muted" style={{ fontSize: '0.78rem' }}>
                  Select to add along
                </span>
              </div>
              <div className="pairing-list">
                {pairingItems.map((pair) => {
                  const isSelected = selectedPairings.includes(pair.id);
                  return (
                    <div
                      key={pair.id}
                      className={`pairing-card ${isSelected ? 'selected' : ''}`}
                    >
                      <button
                        type="button"
                        className="pairing-info"
                        onClick={() => onSelectItem?.(pair)}
                        title={`View ${pair.n} details`}
                      >
                        <span className="pairing-thumb">
                          <SafeImage src={pair.img} alt={pair.n} />
                        </span>
                        <span className="pairing-text">
                          <strong>{pair.n}</strong>
                          <small>
                            {fmt(pair.p)} · {pair.kcal} kcal
                          </small>
                        </span>
                      </button>
                      <button
                        type="button"
                        className={`btn sm pairing-select-btn ${isSelected ? '' : 'ghost'}`}
                        aria-pressed={isSelected}
                        onClick={() => togglePairing(pair.id)}
                      >
                        {isSelected ? '✓ Selected' : 'Select'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <div className="dish-modal-footer">
            <div className="qty">
              <button
                type="button"
                aria-label="Decrease"
                onClick={() => setQty((n) => Math.max(1, n - 1))}
              >
                −
              </button>
              <span>{qty}</span>
              <button
                type="button"
                aria-label="Increase"
                onClick={() => setQty((n) => n + 1)}
              >
                +
              </button>
            </div>
            <button className="btn full" type="submit">
              {selectedPairings.length > 0
                ? `Add ${1 + selectedPairings.length} items · ${fmt(grandTotal)}`
                : `Add to cart · ${fmt(grandTotal)}`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
