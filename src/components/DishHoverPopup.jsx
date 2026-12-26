import { useMemo } from 'react';
import { createPortal } from 'react-dom';
import { MENU, fmt } from '../data/menu';
import SafeImage from './SafeImage';

export default function DishHoverPopup({ item, menuItems }) {
  const sourceMenu = menuItems?.length ? menuItems : MENU;

  const popupPairings = useMemo(() => {
    if (!item?.pairings?.length) return [];
    return item.pairings
      .map((id) => sourceMenu.find((m) => m.id === id))
      .filter(Boolean);
  }, [item, sourceMenu]);

  if (!item || typeof document === 'undefined') return null;

  return createPortal(
    <div
      key={item.id}
      className="hover-window-popup hover-window-big"
      role="tooltip"
      aria-label={`${item.n} full details`}
    >
      <div className="hwb-hero">
        <SafeImage src={item.img} alt={item.n} eager />
        <div className="hwb-hero-scrim" aria-hidden="true" />
        {item.badge && <span className="photo-pill">{item.badge}</span>}
        <div className="hwb-hero-title">
          <h3>{item.n}</h3>
          <div className="hwb-hero-price">{fmt(item.p)}</div>
        </div>
      </div>

      <div className="hwb-body">
        {item.d?.length > 0 && (
          <div className="tags-row">
            {item.d.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        )}

        <p className="hwb-desc">{item.details || item.t}</p>

        <div className="dish-meta-strip hwb-meta">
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

        <div className="hwb-two-col">
          {item.ingredients?.length > 0 && (
            <div className="hcp-block">
              <h4>Key ingredients</h4>
              <div className="tags-row">
                {item.ingredients.map((ing) => (
                  <span className="tag" key={ing}>
                    {ing}
                  </span>
                ))}
              </div>
            </div>
          )}

          {item.recipe?.length > 0 && (
            <div className="hcp-block">
              <h4>Short recipe</h4>
              <ol className="dish-recipe compact">
                {item.recipe.map((step, i) => (
                  <li key={i}>
                    <span className="recipe-num">{i + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>

        {popupPairings.length > 0 && (
          <div className="hcp-block">
            <h4>Best paired with</h4>
            <div className="hwb-pairings">
              {popupPairings.map((p) => (
                <div key={p.id} className="hwb-pair-card">
                  <span className="hwb-pair-img">
                    <SafeImage src={p.img} alt={p.n} />
                  </span>
                  <span className="hcp-pair-text">
                    <strong>{p.n}</strong>
                    <small>
                      {fmt(p.p)} · {p.kcal} kcal
                    </small>
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="hcp-hover-hint">
          Tap or click dish to skip allergies, customize milk/size, or add to bag
        </div>
      </div>
    </div>,
    document.body
  );
}
