import { useState, useMemo, useEffect } from 'react';
import { MENU, fmt } from '../data/menu';
import { useStore } from '../context/StoreContext';
import SafeImage from './SafeImage';
import Icon from './Icon';
import DishHoverPopup from './DishHoverPopup';

const FILTER_GROUPS = [
  { id: 'All', label: 'All (14)' },
  { id: 'Drinks', label: 'Drinks', cats: ['Hot Coffee', 'Iced Drinks', 'Tea'] },
  { id: 'Bakery', label: 'Bakery', cats: ['Bakery'] },
  { id: 'Snacks', label: 'Breakfast / Snacks', cats: ['Breakfast/Snacks'] },
  { id: 'Combos', label: 'Combos', cats: ['Combos'] },
];

export default function MenuPlate({ onCustomize, modalOpen = false }) {
  const { menuItems } = useStore();
  const sourceMenu = menuItems?.length ? menuItems : MENU;
  const [filterId, setFilterId] = useState('All');
  const [hoverItem, setHoverItem] = useState(null);
  const [manualAngle, setManualAngle] = useState(0);

  const canHover = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  useEffect(() => {
    if (modalOpen) setHoverItem(null);
  }, [modalOpen]);

  // Filtered dish list: ALL dishes when 'All', otherwise ONLY matching dishes stay!
  const filteredItems = useMemo(() => {
    if (filterId === 'All') return sourceMenu;
    const group = FILTER_GROUPS.find((g) => g.id === filterId);
    return sourceMenu.filter((m) => group?.cats?.includes(m.c));
  }, [filterId, sourceMenu]);

  // Split dishes across 3 concentric rotating ceramic rings (Outer 6, Middle 5, Inner 3 when all 14)
  const rings = useMemo(() => {
    const outer = [];
    const middle = [];
    const inner = [];

    if (filterId === 'All') {
      // Exact balanced distribution for all 14 dishes: 6 outer + 5 middle + 3 inner
      const outerIds = [
        'cold-brew',
        'iced-caramel',
        'espresso-tonic',
        'avo-toast',
        'omelette-toast',
        'breakfast-combo',
      ];
      const middleIds = [
        'flat-white',
        'cortado',
        'hazelnut-latte',
        'masala-chai',
        'matcha-latte',
      ];
      const innerIds = ['croissant', 'brownie', 'study-pair'];

      sourceMenu.forEach((m) => {
        if (outerIds.includes(m.id)) outer.push(m);
        else if (middleIds.includes(m.id)) middle.push(m);
        else if (innerIds.includes(m.id)) inner.push(m);
        else outer.push(m);
      });
    } else {
      // When a filter is active, ONLY matching dishes stay on the plate!
      filteredItems.forEach((m, i) => {
        if (filteredItems.length <= 3) inner.push(m);
        else if (filteredItems.length <= 5) {
          if (i % 2 === 0) middle.push(m);
          else outer.push(m);
        } else {
          if (i % 3 === 0) outer.push(m);
          else if (i % 3 === 1) middle.push(m);
          else inner.push(m);
        }
      });
    }

    return [
      { id: 'outer', items: outer, radiusVar: 'var(--r-outer)', dirClass: 'spin-cw-slow' },
      { id: 'middle', items: middle, radiusVar: 'var(--r-mid)', dirClass: 'spin-ccw-med' },
      { id: 'inner', items: inner, radiusVar: 'var(--r-inner)', dirClass: 'spin-cw-fast' },
    ];
  }, [filterId, filteredItems, sourceMenu]);

  useEffect(() => {
    setHoverItem(null);
    setManualAngle(0);
  }, [filterId]);

  const isPaused = Boolean(hoverItem);

  return (
    <div className="plate-showcase centered-solo plate-concentric reveal">
      {/* Toolbar: Spin Buttons + Corner Filter */}
      <div className="plate-top-toolbar">
        <div className="plate-controls">
          <button
            type="button"
            className="ib plate-arrow"
            aria-label="Rotate rings counter-clockwise"
            onClick={() => setManualAngle((a) => a - 30)}
          >
            <Icon name="l" />
          </button>
          <span className="plate-hint">
            {hoverItem
              ? `Previewing: ${hoverItem.n}`
              : `Showing ${filteredItems.length} ${filteredItems.length === 1 ? 'dish' : 'dishes'} · Hover any dish`}
          </span>
          <button
            type="button"
            className="ib plate-arrow"
            aria-label="Rotate rings clockwise"
            onClick={() => setManualAngle((a) => a + 30)}
          >
            <Icon name="r" />
          </button>
        </div>

        <div className="plate-corner-filter" role="tablist" aria-label="Filter menu dishes">
          {FILTER_GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              className={`chip ${filterId === g.id ? 'active-chip' : ''}`}
              aria-pressed={filterId === g.id}
              aria-selected={filterId === g.id}
              onClick={() => setFilterId(g.id)}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3 Concentric Rotating Ceramic Circles holding ALL 14 dishes */}
      <div
        className={`concentric-stage ${isPaused ? 'is-paused' : ''}`}
        onMouseLeave={() => setHoverItem(null)}
      >
        {/* Static ceramic base plate with 3 concentric engraved tracks */}
        <div className="concentric-base">
          <div className="track-ring track-outer" aria-hidden="true" />
          <div className="track-ring track-mid" aria-hidden="true" />
          <div className="track-ring track-inner" aria-hidden="true" />

          {/* Tiny center ceramic emblem — never blocks any inner ring dish */}
          <div className="concentric-center-emblem" aria-hidden="true">
            <span>Ember<br />&amp; Oat</span>
          </div>

          <div
            className="concentric-manual-turn"
            style={{ transform: `rotate(${manualAngle}deg)` }}
          >
            {rings.map((ring) => {
              if (!ring.items.length) return null;
              const step = 360 / ring.items.length;
              return (
                <div
                  key={`${filterId}-${ring.id}`}
                  className={`orbit-ring ${ring.dirClass}`}
                  style={{ '--orbit-r': ring.radiusVar }}
                >
                  {ring.items.map((item, idx) => {
                    const angle = idx * step;
                    const isActive = hoverItem?.id === item.id;
                    return (
                      <div
                        key={item.id}
                        className="orbit-slot"
                        style={{
                          '--angle': `${angle}deg`,
                          '--drop-delay': `${idx * 0.06}s`,
                        }}
                      >
                        <div className={`orbit-counter ${ring.dirClass}-counter`}>
                          <div
                            className="orbit-manual-cancel"
                            style={{ transform: `rotate(${-manualAngle}deg)` }}
                          >
                            <button
                              type="button"
                              className={`orbit-dish ${isActive ? 'active' : ''}`}
                              aria-label={`${item.n}, ${fmt(item.p)}`}
                              onPointerEnter={(e) => {
                                if (e.pointerType === 'mouse' && canHover() && !modalOpen) {
                                  setHoverItem(item);
                                }
                              }}
                              onMouseEnter={() => {
                                if (canHover() && !modalOpen) setHoverItem(item);
                              }}
                              onPointerLeave={() => setHoverItem(null)}
                              onMouseLeave={() => setHoverItem(null)}
                              onClick={() => {
                                setHoverItem(null);
                                onCustomize(item);
                              }}
                            >
                              <SafeImage src={item.img} alt={item.n} eager />
                              <span className="orbit-dish-label">{item.n}</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Rendered directly into document.body via Portal so it ALWAYS pops cleanly in middle of window! */}
      <DishHoverPopup item={!modalOpen ? hoverItem : null} menuItems={sourceMenu} />
    </div>
  );
}
