import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useStore } from '../context/StoreContext';
import SafeImage from './SafeImage';
import Icon from './Icon';

const BAKER_PHOTO = '/baker-scene.jpg';

const COURSES = [
  {
    id: 'croissant-class',
    title: 'Croissant Lamination Lab',
    when: 'Saturdays · 09:00 · 3 hrs',
    note: 'Butter folds, shaping, proofing & deck baking.',
    fee: '₹1,450 / person',
  },
  {
    id: 'sourdough-class',
    title: 'Sourdough & Starter Basics',
    when: 'Sundays · 10:00 · 4 hrs',
    note: 'Scoring, hydration & take-home 4-year levain.',
    fee: '₹1,650 / person',
  },
  {
    id: 'brownie-class',
    title: 'Dark Cocoa & Nutty Bakes',
    when: 'Wednesdays · 16:00 · 2 hrs',
    note: 'Small-batch browned-butter couverture bakes.',
    fee: '₹1,150 / person',
  },
];

export default function BakersCorner() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeCourse, setActiveCourse] = useState(null);
  const [savingId, setSavingId] = useState(null);
  const sceneRef = useRef(null);
  const { showToast, workshops, reserveWorkshop, cancelWorkshop } = useStore();
  const savedCourses = workshops || [];

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setIsOpen(true);
      return undefined;
    }

    let openTimer = null;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            clearTimeout(openTimer);
            openTimer = setTimeout(() => setIsOpen(true), 240);
          } else if (entry.boundingClientRect.top > window.innerHeight * 0.85) {
            clearTimeout(openTimer);
            setIsOpen(false);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
    );

    obs.observe(el);
    return () => {
      clearTimeout(openTimer);
      obs.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!activeCourse) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveCourse(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeCourse]);

  const handleReserveClick = async (course) => {
    const alreadySaved = savedCourses.includes(course.id);
    if (!alreadySaved) {
      setSavingId(course.id);
      try {
        const res = await reserveWorkshop(course);
        if (!res.ok) {
          showToast(res.error || 'Could not reserve workshop.', 'cup');
          return;
        }
        showToast(`Session reserved: ${course.title}`, 'cup');
      } catch {
        showToast('Network error while reserving workshop.', 'cup');
        return;
      } finally {
        setSavingId(null);
      }
    }
    setActiveCourse(course);
  };

  const handleCancelSeat = async (course) => {
    await cancelWorkshop(course.id);
    setActiveCourse(null);
    showToast(`Seat cancelled for ${course.title}.`, 'cup');
  };

  const modalNode =
    activeCourse &&
    createPortal(
      <div
        className="modal on workshop-modal-backdrop"
        onClick={(e) => {
          if (e.target === e.currentTarget) setActiveCourse(null);
        }}
      >
        <div
          className="box workshop-confirm-box"
          role="dialog"
          aria-modal="true"
          aria-label="Workshop session reserved"
        >
          <button
            type="button"
            className="hcp-close"
            aria-label="Close"
            onClick={() => setActiveCourse(null)}
          >
            <Icon name="x" />
          </button>

          <div className="wc-check-circle" aria-hidden="true">
            <Icon name="check" />
          </div>

          <span className="eyebrow" style={{ marginBottom: 4 }}>
            Bakehouse Workshop Confirmed
          </span>
          <h3>Your session is reserved!</h3>
          <p className="muted wc-lead">
            We’ve saved your seat for <strong>{activeCourse.title}</strong> with Head Baker
            Arjun Kulkarni. Please arrive 10 minutes early for aprons and warm coffee.
          </p>

          <div className="wc-details">
            <div>
              <small>Session</small>
              <strong>{activeCourse.title}</strong>
            </div>
            <div>
              <small>Schedule</small>
              <strong>{activeCourse.when}</strong>
            </div>
            <div>
              <small>Fee (pay at cafe)</small>
              <strong>{activeCourse.fee}</strong>
            </div>
            <div>
              <small>Location</small>
              <strong>Ember &amp; Oat Bakehouse, Indiranagar</strong>
            </div>
          </div>

          <div className="wc-actions">
            <button
              type="button"
              className="btn full"
              onClick={() => setActiveCourse(null)}
            >
              Done
            </button>
            <button
              type="button"
              className="btn ghost sm"
              onClick={() => handleCancelSeat(activeCourse)}
            >
              Cancel seat
            </button>
          </div>
        </div>
      </div>,
      document.body
    );

  return (
    <div className="bakers-corner reveal">
      <div className="bakers-intro">
        <span className="eyebrow">Baker’s Corner</span>
        <h2>From the bakehouse journal</h2>
        <p className="muted">
          An heirloom kitchen ledger resting on our oak prep table — morning bake notes,
          fermentation logs, and weekend workshops.
        </p>
      </div>

      {/* Realistic dark walnut tabletop with subtle linen edge & morning window shadow */}
      <div ref={sceneRef} className={`diary-tabletop-stage realistic-wood ${isOpen ? 'open' : ''}`}>
        <div className="table-sunbeam" aria-hidden="true" />
        <div className="table-prop prop-coaster" aria-hidden="true" />
        <div className="table-prop prop-napkin" aria-hidden="true" />

        {/* Angled 3D leather-bound artisan journal */}
        <div className="diary-book-angled diary-3d-real">
          <div className="diary-table-shadow" aria-hidden="true" />
          <div className="diary-hard-back" aria-hidden="true" />
          <div className="diary-page-stack stack-left" aria-hidden="true" />
          <div className="diary-page-stack stack-right" aria-hidden="true" />
          <div className="diary-ribbon" aria-hidden="true" />

          {/* Closed embossed leather cover flap — swings open automatically */}
          <div className="diary-cover-flap" aria-hidden={isOpen}>
            <div className="diary-cover-front">
              <div className="diary-stitch">
                <span className="diary-cover-kicker">Bakehouse Ledger · No. 04</span>
                <h3>Arjun Kulkarni</h3>
                <p>Daily dough ratios, deck-oven notes &amp; pastry courses</p>
              </div>
            </div>
            <div className="diary-cover-back" aria-hidden="true" />
          </div>

          {/* Open realistic cotton-rag two-page spread */}
          <div className="diary-spread realistic-pages">
            <div className="diary-page diary-left realistic-page">
              <div className="folio-meta">
                <span>FOLIO 01</span>
                <span>05:30 AM · BATCH #412</span>
              </div>

              <div className="diary-header-block">
                <span className="diary-label">Head Baker &amp; Viennoiserie Lead</span>
                <h2 className="baker-name-bold">Arjun Kulkarni</h2>
              </div>

              {/* 3D pop-up archival photo plate hinged off the cotton-rag page */}
              <div className="popup-diorama-zone">
                <div className="popup-page-crease" aria-hidden="true" />
                <div className="popup-cast-shadow" aria-hidden="true" />
                <div className="baker-popup-standee realistic-plate">
                  <div className="baker-photo-mount">
                    <SafeImage
                      src={BAKER_PHOTO}
                      alt="Baker Arjun stirring warm batter and feeding a baby bear cub in the bakery"
                      eager
                    />
                    <span className="mount-caption">
                      Fig. 1 — Morning bake with our little bear guest
                    </span>
                  </div>
                </div>
              </div>

              <div className="ledger-stats">
                <div>
                  <small>Butter</small>
                  <strong>Cultured 84%</strong>
                </div>
                <div>
                  <small>Proof</small>
                  <strong>48 hrs cold</strong>
                </div>
                <div>
                  <small>Oven</small>
                  <strong>200°C Deck</strong>
                </div>
              </div>
            </div>

            <div className="diary-spine" aria-hidden="true" />

            <div className="diary-page diary-right realistic-page diary-interactive-page">
              <div className="folio-meta">
                <span>FOLIO 02</span>
                <span>IND. 560038</span>
              </div>

              <div className="diary-about realistic-about">
                <h4>Bakehouse Notes</h4>
                <p>
                  Trained in classic French viennoiserie before opening our 12th Main deck
                  bakehouse, Arjun leads every morning’s small-batch lamination, wild-yeast
                  sourdough shaping, and single-origin cacao pastry program.
                </p>
              </div>

              <div className="diary-courses">
                <h4 className="ledger-heading">Workshops &amp; Courses</h4>
                <div className="course-ledger">
                  {COURSES.map((c) => {
                    const saved = savedCourses.includes(c.id);
                    return (
                      <div className="ledger-row" key={c.id}>
                        <div>
                          <strong>{c.title}</strong>
                          <small>{c.when}</small>
                          <p>{c.note}</p>
                        </div>
                        <button
                          type="button"
                          disabled={savingId === c.id}
                          className={`btn sm diary-reserve-btn ${saved ? 'is-reserved' : 'ghost'}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleReserveClick(c);
                          }}
                        >
                          {savingId === c.id ? 'Saving…' : saved ? '✓ Reserved' : 'Reserve'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {modalNode}
    </div>
  );
}
