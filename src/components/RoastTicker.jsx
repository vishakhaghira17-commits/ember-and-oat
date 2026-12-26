const ITEMS = [
  'Single-Origin Chikmagalur Beans',
  'Baked Fresh Daily · 5:30 AM',
  '48-Hour Laminated Butter Croissants',
  '18-Hour Slow Steeped Cold Brew',
  'Small-Batch Roastery · Roasted Mondays',
  '42, 12th Main Rd · Indiranagar',
];

export default function RoastTicker() {
  const repeated = [...ITEMS, ...ITEMS];
  return (
    <div className="roast-ticker" aria-label="Cafe highlights ticker">
      <div className="roast-ticker-track">
        {repeated.map((text, idx) => (
          <span className="roast-ticker-item" key={`${text}-${idx}`}>
            <span className="ticker-star" aria-hidden="true">✦</span>
            <span>{text}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
