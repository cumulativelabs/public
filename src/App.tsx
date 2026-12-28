export default function App() {
  return (
    <div className="home">
      <header className="home__header">
        <div className="home__brand">
          <img
            src="/brand/cumulative-labs-symbol.svg"
            alt=""
            width="56"
            height="56"
          />
          Cumulative Labs
        </div>
        <span className="home__tagline">Intelligence that compounds.</span>
      </header>

      <main className="home__hero">
        <div className="home__copy">
          <p className="home__eyebrow">Building Cumulative OS</p>
          <h1>
            <span>Complex underneath.</span>{' '}
            <span>Simple in the hand.</span>
          </h1>
          <p className="home__intro">
            We’re bringing your team’s notes, decisions and job history together in one conversation.
          </p>
        </div>
        <div className="home__glass" aria-hidden="true">
          <img
            src="/visuals/glass-c.webp"
            alt=""
            width="1254"
            height="1254"
            fetchPriority="high"
          />
        </div>
      </main>

      <footer className="home__footer">
        <span>© 2026 Cumulative Labs</span>
        <span>Madison, Wisconsin</span>
      </footer>
    </div>
  );
}
