import { useStore } from '../context/StoreContext';

const ICONS = {
  cup: '☕',
  heart: '♥',
  bear: '🐻',
};

export default function Toast() {
  const { toastMsg, toastKind, toastVisible } = useStore();
  return (
    <div className={`toast ${toastVisible ? 'on' : ''}`} role="status" aria-live="polite">
      <span className="toast-ico" aria-hidden="true">
        {ICONS[toastKind] || '☕'}
      </span>
      <span>{toastMsg}</span>
    </div>
  );
}
