export default function App() {
  return (
    <div
      className="temporary-home"
      onPointerMove={(event) => {
        event.currentTarget.style.setProperty('--mouse-x', `${event.clientX}px`);
        event.currentTarget.style.setProperty('--mouse-y', `${event.clientY}px`);
      }}
    >
      <div className="temporary-home__grid" aria-hidden="true" />
      <div className="temporary-home__orb" aria-hidden="true" />
      <div className="temporary-home__ring" aria-hidden="true" />

      <header className="temporary-home__header">
        <div className="temporary-home__brand" aria-label="Cumulative Labs">
          <img
            className="temporary-home__mark"
            src="/brand/cumulative-labs-symbol.svg"
            alt=""
            aria-hidden="true"
            width="360"
            height="360"
            draggable="false"
          />
          <span className="temporary-home__wordmark">Cumulative Labs</span>
        </div>
        <span className="temporary-home__status">Building quietly · 2026</span>
      </header>

      <main className="temporary-home__main">
        <section className="temporary-home__hero" aria-labelledby="temporary-home-headline">
          <p className="temporary-home__eyebrow">Building Cumulative OS</p>
          <h1 className="temporary-home__headline" id="temporary-home-headline">
            <span>Complex underneath.</span>
            <span>Simple in the hand.</span>
          </h1>
          <p className="temporary-home__subhead">
            Cumulative Labs is building a new operating layer for how work gets done.
          </p>
        </section>
      </main>

      <div className="temporary-home__hairline" aria-hidden="true" />

      <footer className="temporary-home__footer">
        <span>© 2026 Cumulative Labs</span>
        <span className="temporary-home__footer-location">Madison, Wisconsin</span>
      </footer>
    </div>
  );
}
