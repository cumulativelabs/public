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
            We’re building an AI operating system that brings together human judgment, machine intelligence, and real-world execution. Designed to grow more capable as your business does.
          </p>
        </div>
        <div className="home__glass" aria-hidden="true">
          {/* Fade near-white studio light to transparency if a viewer recolors the page. */}
          <svg width="0" height="0" focusable="false" aria-hidden="true">
            <defs>
              <filter id="glass-paper" colorInterpolationFilters="sRGB">
                <feColorMatrix
                  type="matrix"
                  values="1 0 0 0 0
                          0 1 0 0 0
                          0 0 1 0 0
                          -1.25 -3 -0.75 4.86 0"
                />
              </filter>
            </defs>
          </svg>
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
