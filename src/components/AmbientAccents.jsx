import { CoffeeBeanSvg } from './BearArt';

export default function AmbientAccents({ variant = 'hero' }) {
  if (variant === 'specials') {
    return (
      <div className="ambient-layer" aria-hidden="true">
        <span className="ambient-bean b-sp-1">
          <CoffeeBeanSvg size={18} />
        </span>
        <span className="ambient-star s-sp-1">✦</span>
        <span className="ambient-bean b-sp-2">
          <CoffeeBeanSvg size={15} />
        </span>
      </div>
    );
  }

  return (
    <div className="ambient-layer" aria-hidden="true">
      <span className="ambient-bean b-1">
        <CoffeeBeanSvg size={22} />
      </span>
      <span className="ambient-bean b-2">
        <CoffeeBeanSvg size={16} />
      </span>
      <span className="ambient-bean b-3">
        <CoffeeBeanSvg size={18} />
      </span>
      <span className="ambient-star s-1">✦</span>
      <span className="ambient-star s-2">·</span>
      <span className="ambient-star s-3">✦</span>
      <span className="steam-wisp w-1" />
      <span className="steam-wisp w-2" />
    </div>
  );
}
