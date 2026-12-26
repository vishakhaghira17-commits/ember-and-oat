import { useState, useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { PeekingBearSvg } from './BearArt';
import Icon from './Icon';

const BEAR_NOTES = [
  'Psst… espresso yourself! Today is a great day for a flat white.',
  'Words of wisdom: life happens, coffee helps.',
  'Fun fact: our croissants vanish before 10 AM for a very flaky reason.',
  'Daily brew note: stay grounded, stay warm.',
  'You look like someone who deserves a walnut brownie today.',
];

export default function CoffeeBear() {
  const [open, setOpen] = useState(false);
  const [noteIdx, setNoteIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const { showToast, triggerBurst } = useStore();
  const btnRef = useRef(null);

  const handleToggle = () => {
    if (!open) {
      setNoteIdx((prev) => (prev + 1) % BEAR_NOTES.length);
    }
    setOpen((prev) => !prev);
  };

  const handleCopy = async (e) => {
    e.stopPropagation();
    const rect = btnRef.current?.getBoundingClientRect();
    const origin = rect ? { x: rect.left + rect.width / 2, y: rect.top } : null;

    try {
      await navigator.clipboard.writeText('CAFE10');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = 'CAFE10';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    triggerBurst('hearts', origin);
    showToast('Yay! Code CAFE10 copied — 10% off awaits!', 'heart');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="coffee-bear-dock">
      {open && (
        <div className="bear-bubble" role="dialog" aria-label="Cafe bear message">
          <button
            type="button"
            className="bear-bubble-close"
            aria-label="Close message"
            onClick={() => setOpen(false)}
          >
            <Icon name="x" />
          </button>
          <span className="bear-bubble-tag">Barista Bear says</span>
          <p>{BEAR_NOTES[noteIdx]}</p>
          <button
            ref={btnRef}
            type="button"
            className="promo-copy-btn"
            onClick={handleCopy}
          >
            <span>{copied ? 'Copied CAFE10!' : 'Use code: CAFE10'}</span>
            <Icon name={copied ? 'check' : 'copy'} />
          </button>
        </div>
      )}

      <button
        type="button"
        className={`peeking-bear-btn ${open ? 'active' : ''}`}
        aria-label="Toggle Barista Bear tip"
        aria-expanded={open}
        onClick={handleToggle}
      >
        <PeekingBearSvg />
      </button>
    </div>
  );
}
