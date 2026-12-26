import { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { SITE_ADDRESS } from '../data/site';
import { useStore } from '../context/StoreContext';
import Icon from './Icon';

const CAFE_COORDS = [12.9716, 77.6412];
const DEFAULT_ZOOM = 16;

const LANDMARKS = [
  { label: 'Nearest Metro', detail: 'Indiranagar (Purple Line) · 6 min walk' },
  { label: 'Parking', detail: 'Valet & street bays along 12th Main' },
  { label: 'Landmark', detail: 'Opposite the shaded banyan courtyard' },
];

const CUSTOM_PIN = L.divIcon({
  className: 'eo-leaflet-pin-wrap',
  html: `<div class="eo-leaflet-pin" aria-hidden="true"><span></span></div>`,
  iconSize: [28, 36],
  iconAnchor: [14, 34],
  popupAnchor: [0, -34],
});

const OSM_TILE_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const CARTO_TILE_URL =
  'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';

export default function CafeMap({ compact = false }) {
  const { showToast } = useStore();
  const [copied, setCopied] = useState(false);
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  const fullAddress = `Ember & Oat, ${SITE_ADDRESS.line1}, ${SITE_ADDRESS.line2}`;

  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return undefined;

    if (container._leaflet_id) {
      delete container._leaflet_id;
    }

    const map = L.map(container, {
      center: CAFE_COORDS,
      zoom: DEFAULT_ZOOM,
      minZoom: 12,
      maxZoom: 19,
      scrollWheelZoom: false,
      zoomControl: true,
      fadeAnimation: true,
      updateWhenIdle: false,
    });

    let switchedToFallback = false;
    let errorCount = 0;

    const primaryTiles = L.tileLayer(OSM_TILE_URL, {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
      keepBuffer: 4,
      crossOrigin: true,
    });

    primaryTiles.on('tileerror', () => {
      errorCount += 1;
      if (!switchedToFallback && errorCount >= 2) {
        switchedToFallback = true;
        map.removeLayer(primaryTiles);
        L.tileLayer(CARTO_TILE_URL, {
          attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
          subdomains: 'abcd',
          maxZoom: 19,
          keepBuffer: 4,
          crossOrigin: true,
        }).addTo(map);
      }
    });

    primaryTiles.addTo(map);

    L.marker(CAFE_COORDS, { icon: CUSTOM_PIN })
      .addTo(map)
      .bindPopup(
        '<strong>Ember &amp; Oat · 42, 12th Main Rd</strong><br/>Indiranagar, Bengaluru',
        { autoPan: false, closeButton: true }
      )
      .openPopup();

    let userMoved = false;
    const markMoved = () => {
      userMoved = true;
    };
    map.once('dragstart', markMoved);
    map.once('zoomstart', markMoved);

    const syncMapSize = () => {
      if (!mapInstanceRef.current) return;
      map.invalidateSize({ animate: false });
      if (!userMoved) {
        map.setView(CAFE_COORDS, DEFAULT_ZOOM, { animate: false });
      }
    };

    const rafId = requestAnimationFrame(syncMapSize);
    const t1 = setTimeout(syncMapSize, 220);
    const t2 = setTimeout(syncMapSize, 750);

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(syncMapSize);
      resizeObserver.observe(container);
    }

    const revealParent = container.closest('.reveal');
    const onTransitionEnd = () => syncMapSize();
    revealParent?.addEventListener('transitionend', onTransitionEnd);
    window.addEventListener('resize', syncMapSize, { passive: true });

    mapInstanceRef.current = map;

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(t1);
      clearTimeout(t2);
      resizeObserver?.disconnect();
      revealParent?.removeEventListener('transitionend', onTransitionEnd);
      window.removeEventListener('resize', syncMapSize);
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = fullAddress;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    showToast('Cafe address copied to clipboard!', 'cup');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`cafe-map-shell ${compact ? 'is-compact' : ''}`}>
      <div className="cafe-map-frame leaflet-host">
        <div
          ref={mapContainerRef}
          className="eo-leaflet-map"
          aria-label="Interactive street map locked on Ember & Oat at 42, 12th Main Rd, Indiranagar, Bengaluru"
        />
      </div>

      <div className="cafe-map-info panel">
        <div className="map-info-top">
          <span className="eyebrow" style={{ marginBottom: 6 }}>
            Find Us
          </span>
          <h3>{SITE_ADDRESS.line1}</h3>
          <p className="muted">{SITE_ADDRESS.line2}</p>
          <a
            className="btn sm map-inline-dir"
            href="https://www.google.com/maps/dir/?api=1&destination=12.9716,77.6412"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="mapPin" />
            <span>Get Directions</span>
          </a>
          <p className="map-hours">
            Mon–Fri 7:30–21:00 · Sat–Sun 8:00–22:00
          </p>
        </div>

        <div className="map-landmarks">
          {LANDMARKS.map((l) => (
            <div className="map-landmark-row" key={l.label}>
              <small>{l.label}</small>
              <strong>{l.detail}</strong>
            </div>
          ))}
        </div>

        <div className="map-actions">
          <a
            className="btn ghost sm"
            href="https://maps.apple.com/?daddr=12.9716,77.6412"
            target="_blank"
            rel="noopener noreferrer"
          >
            Apple Maps
          </a>
          <button
            type="button"
            className="btn ghost sm"
            onClick={handleCopyAddress}
          >
            <Icon name={copied ? 'check' : 'copy'} />
            <span>{copied ? 'Copied' : 'Copy address'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
