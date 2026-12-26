import { MiniBeeSvg } from './BakerArt';

export default function GardenBears({ caption = 'Baby bears playing in the Ember & Oat garden' }) {
  return (
    <div className="garden-strip" aria-label={caption}>
      <img
        src="/garden-bears.jpg"
        alt={caption}
        className="garden-pano-img"
      />
      {/* Animated buzzing bees over the sunlit garden illustration */}
      <span className="garden-fly fly-1" aria-hidden="true">
        <MiniBeeSvg />
      </span>
      <span className="garden-fly fly-2" aria-hidden="true">
        <MiniBeeSvg />
      </span>
      <div className="garden-speech" aria-hidden="true">
        <span>“Warm pastries in the garden — so tasty!”</span>
      </div>
    </div>
  );
}
