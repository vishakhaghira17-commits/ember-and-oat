import { useState, useEffect, useRef, useMemo } from 'react';
import { useSearchParams, useLocation } from 'react-router-dom';
import { MENU, DIETS } from '../data/menu';
import { useStore } from '../context/StoreContext';
import { useScrollReveal } from '../hooks/useScrollReveal';
import MenuCard from '../components/MenuCard';
import MenuPlate from '../components/MenuPlate';
import CustomizeModal from '../components/CustomizeModal';
import DishHoverPopup from '../components/DishHoverPopup';
import { WinkingBearSvg } from '../components/BearArt';

export default function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { hash } = useLocation();
  const { wishlist, toggleWishlist, menuItems } = useStore();
  const sourceMenu = menuItems?.length ? menuItems : MENU;
  const categories = useMemo(
    () => ['All', ...new Set(sourceMenu.map((m) => m.c))],
    [sourceMenu]
  );

  const [viewMode, setViewMode] = useState(hash === '#search' ? 'grid' : 'plate');
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [dietFilters, setDietFilters] = useState([]);
  const [sort, setSort] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [hoverItem, setHoverItem] = useState(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    setHoverItem(null);
  }, [viewMode, category, query, dietFilters, sort, selectedItem]);

  useEffect(() => {
    const itemId = searchParams.get('item');
    if (itemId) {
      const found = sourceMenu.find((m) => m.id === itemId);
      if (found) setSelectedItem(found);
    }
  }, [searchParams, sourceMenu]);

  useEffect(() => {
    if (hash === '#search') {
      setViewMode('grid');
      setTimeout(() => searchInputRef.current?.focus(), 0);
    }
  }, [hash]);

  const toggleDiet = (diet) => {
    setDietFilters((prev) =>
      prev.includes(diet) ? prev.filter((d) => d !== diet) : [...prev, diet]
    );
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = sourceMenu.filter(
      (m) =>
        (category === 'All' || m.c === category) &&
        (m.n + m.t).toLowerCase().includes(q) &&
        dietFilters.every((d) => m.d.includes(d))
    );
    if (sort === 'asc') {
      list = [...list].sort((a, b) => a.p - b.p);
    } else if (sort === 'desc') {
      list = [...list].sort((a, b) => b.p - a.p);
    }
    return list;
  }, [sourceMenu, category, query, dietFilters, sort]);

  useScrollReveal(`${viewMode}-${category}-${query}-${dietFilters.join(',')}-${sort}`);

  const handleCloseModal = () => {
    setSelectedItem(null);
    if (searchParams.has('item')) {
      const next = new URLSearchParams(searchParams);
      next.delete('item');
      setSearchParams(next, { replace: true });
    }
  };

  return (
    <>
      <div className="page-title">
        <div className="wrap">
          <span className="eyebrow">All-Day Menu</span>
          <h1>Menu</h1>
          <p>
            Spin the ceramic plate for our signature favorites, or switch to grid view to search
            and filter everything.
          </p>
        </div>
      </div>

      <section style={{ paddingTop: 36 }}>
        <div className="wrap">
          <div className="view-toggle-bar">
            <div className="seg" role="group" aria-label="Menu display mode">
              <button
                type="button"
                aria-pressed={viewMode === 'plate'}
                onClick={() => setViewMode('plate')}
              >
                Spinning Plate
              </button>
              <button
                type="button"
                aria-pressed={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
              >
                Classic Grid
              </button>
            </div>
            {viewMode === 'plate' && (
              <button
                type="button"
                className="link"
                onClick={() => {
                  setViewMode('grid');
                  setTimeout(() => searchInputRef.current?.focus(), 0);
                }}
              >
                Browse all {sourceMenu.length} items →
              </button>
            )}
          </div>

          {viewMode === 'plate' ? (
            <MenuPlate onCustomize={setSelectedItem} modalOpen={Boolean(selectedItem)} />
          ) : (
            <>
              <div className="tabs" role="tablist">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    className="tab"
                    type="button"
                    role="tab"
                    aria-selected={category === cat}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="tools">
                <input
                  ref={searchInputRef}
                  id="q"
                  type="search"
                  placeholder="Search the menu"
                  aria-label="Search the menu"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {DIETS.map((diet) => (
                    <button
                      key={diet}
                      className="chip"
                      type="button"
                      aria-pressed={dietFilters.includes(diet)}
                      onClick={() => toggleDiet(diet)}
                    >
                      {diet}
                    </button>
                  ))}
                </div>
                <select
                  aria-label="Sort by price"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="">Sort: featured</option>
                  <option value="asc">Price: low to high</option>
                  <option value="desc">Price: high to low</option>
                </select>
              </div>

              <div className="grid" onMouseLeave={() => setHoverItem(null)}>
                {filtered.length ? (
                  filtered.map((item) => (
                    <MenuCard
                      key={item.id}
                      item={item}
                      showTags
                      className="reveal"
                      isFavorite={wishlist.includes(item.id)}
                      onToggleFavorite={toggleWishlist}
                      onCustomize={setSelectedItem}
                      onHoverStart={(hovered) => {
                        if (!selectedItem) setHoverItem(hovered);
                      }}
                      onHoverEnd={(left) => {
                        setHoverItem((prev) => (prev?.id === left.id ? null : prev));
                      }}
                    />
                  ))
                ) : (
                  <div className="empty empty-bear" style={{ gridColumn: '1 / -1' }}>
                    <WinkingBearSvg />
                    <p style={{ marginTop: 10, fontWeight: 600, color: 'var(--text)' }}>
                      No matches for that combo!
                    </p>
                    <p style={{ fontSize: '0.9rem', marginTop: 4 }}>
                      Clear a filter or try searching for something warm.
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </section>

      <DishHoverPopup
        item={viewMode === 'grid' && !selectedItem ? hoverItem : null}
        menuItems={sourceMenu}
      />

      <CustomizeModal
        item={selectedItem}
        onClose={handleCloseModal}
        onSelectItem={setSelectedItem}
      />
    </>
  );
}
