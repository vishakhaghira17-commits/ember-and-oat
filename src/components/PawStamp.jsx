import { useStore } from '../context/StoreContext';
import { PawSvg } from './BearArt';

export default function PawStamp() {
  const { pawStamp } = useStore();
  if (!pawStamp) return null;

  return (
    <div key={pawStamp.id} className="paw-stamp" aria-hidden="true">
      <PawSvg size={42} />
      <span>+1</span>
    </div>
  );
}
