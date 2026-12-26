import { ABOUT_STORY_IMAGE, TEAM, TIMELINE } from '../data/site';
import SafeImage from '../components/SafeImage';
import BakersCorner from '../components/BakersCorner';

export default function AboutPage() {
  return (
    <>
      <div className="page-title">
        <div className="wrap">
          <span className="eyebrow">Est. 2019</span>
          <h1>Our story</h1>
          <p>A neighbourhood cafe with a roaster in the back.</p>
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="two reveal">
            <div>
              <h2 style={{ marginBottom: 16 }}>
                Started with one grinder and a free Saturday
              </h2>
              <p className="muted" style={{ maxWidth: '60ch' }}>
                Ember &amp; Oat began as a weekend stall and grew into a room of its own. We buy
                from small farms, roast in small batches, and bake everything on site. Nothing
                sits for long.
              </p>
            </div>
            <div className="story-photo parallax-el" data-parallax="-0.06">
              <SafeImage
                src={ABOUT_STORY_IMAGE}
                alt="Warm espresso extraction at Ember & Oat roastery"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="alt">
        <div className="wrap reveal">
          <h2 style={{ marginBottom: 26 }}>How we got here</h2>
          <div className="timeline">
            {TIMELINE.map((entry) => (
              <div key={entry.year}>
                <b>{entry.year}</b>
                <p className="muted">{entry.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <BakersCorner />
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <div className="reveal" style={{ marginBottom: 26 }}>
            <span className="eyebrow">The People</span>
            <h2>Meet the team</h2>
          </div>
          <div className="team reveal">
            {TEAM.map((member) => (
              <div className="team-card" key={member.name}>
                <div className="ph">
                  <SafeImage src={member.img} alt={`${member.name}, ${member.role}`} />
                </div>
                <h3>{member.name}</h3>
                <p className="muted">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
