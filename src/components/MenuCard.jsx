import { Link } from 'react-router-dom';
import { fmt } from '../data/menu';
import Icon from './Icon';
import SafeImage from './SafeImage';

function canUseMouseHover() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
}

export default function MenuCard({
  item,
  isFavorite = false,
  onToggleFavorite,
  onCustomize,
  onHoverStart,
  onHoverEnd,
  showTags = false,
  className = '',
  style,
}) {
  const pillLabel = item.badge || item.d?.[0] || null;

  const handleMouseEnter = () => {
    if (onHoverStart && canUseMouseHover()) {
      onHoverStart(item);
    }
  };

  const handlePointerEnter = (e) => {
    if (onHoverStart && e.pointerType === 'mouse' && canUseMouseHover()) {
      onHoverStart(item);
    }
  };

  const handleLeave = () => {
    onHoverEnd?.(item);
  };

  const handleCustomizeClick = () => {
    onHoverEnd?.(item);
    onCustomize?.(item);
  };

  return (
    <article
      className={`card card-hover-details ${className}`.trim()}
      style={style}
      onPointerEnter={handlePointerEnter}
      onMouseEnter={handleMouseEnter}
      onPointerLeave={handleLeave}
      onMouseLeave={handleLeave}
    >
      <div className="ph">
        {onCustomize ? (
          <button
            type="button"
            className="card-media-trigger"
            aria-label={`View details for ${item.n}`}
            onClick={handleCustomizeClick}
          >
            <SafeImage src={item.img} alt={item.n} />
          </button>
        ) : (
          <Link
            to={`/menu?item=${item.id}`}
            className="card-media-trigger"
            aria-label={`View details for ${item.n}`}
          >
            <SafeImage src={item.img} alt={item.n} />
          </Link>
        )}

        {pillLabel && <span className="photo-pill">{pillLabel}</span>}

        {onToggleFavorite && (
          <button
            className="heart"
            type="button"
            aria-pressed={isFavorite}
            aria-label={`Save ${item.n}`}
            onClick={() => onToggleFavorite(item.id)}
          >
            <Icon name="heart" />
          </button>
        )}
      </div>

      <div className="b">
        <h3>
          {onCustomize ? (
            <button
              type="button"
              className="card-title-btn"
              onClick={handleCustomizeClick}
            >
              {item.n}
            </button>
          ) : (
            <Link className="card-title-btn" to={`/menu?item=${item.id}`}>
              {item.n}
            </Link>
          )}
        </h3>
        {showTags && item.d.length > 0 && (
          <div className="tags-row">
            {item.d.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        )}
        <p className="muted" style={{ fontSize: '0.9rem' }}>
          {item.t}
        </p>
        <div className="row-b">
          <span className="price">
            {fmt(item.p)}{' '}
            <small className="card-kcal">· {item.kcal} kcal</small>
          </span>
          {onCustomize ? (
            <button className="btn sm" type="button" onClick={handleCustomizeClick}>
              Customize
            </button>
          ) : (
            <Link className="btn sm" to={`/menu?item=${item.id}`}>
              Customize
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
