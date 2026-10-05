import { renderToStaticMarkup } from 'react-dom/server';

import App from './App';

function renderApp() {
  return renderToStaticMarkup(<App />);
}

describe('Cumulative Labs temporary homepage', () => {
  it('renders one page-level heading with the selected message', () => {
    const markup = renderApp();

    expect((markup.match(/<h1[ >]/g) ?? []).length).toBe(1);
    expect(markup).toContain('Building Cumulative OS');
    expect(markup).toContain('Complex underneath.');
    expect(markup).toContain('Simple in the hand.');
    expect(markup).toContain('Cumulative Labs is building a new operating layer for how work gets done.');
  });

  it('uses the existing Cumulative Labs brand symbol in the header', () => {
    const markup = renderApp();

    expect(markup).toContain('aria-label="Cumulative Labs"');
    expect(markup).toContain('src="/brand/cumulative-labs-symbol.svg"');
    expect(markup).toContain('temporary-home__wordmark');
  });

  it('keeps the temporary homepage intentionally free of calls to action', () => {
    const markup = renderApp();

    expect(markup).not.toContain('<button');
    expect(markup).not.toContain('<a ');
    expect(markup).not.toContain(['href=', '"#"'].join(''));
  });

  it('does not render the retired multi-section product copy', () => {
    const markup = renderApp();

    for (const text of [
      'See What We’re Building',
      'Private Research System',
      'League Vector',
      'Contact Cumulative Labs',
      'Hypothetical scenario',
    ]) {
      expect(markup).not.toContain(text);
    }
  });

  it('renders the quiet status and footer', () => {
    const markup = renderApp();

    expect(markup).toContain('Building quietly · 2026');
    expect(markup).toContain('<footer');
    expect(markup).toContain('© 2026 Cumulative Labs');
    expect(markup).toContain('Madison, Wisconsin');
  });

  it('marks decorative visual layers as hidden from assistive technology', () => {
    const markup = renderApp();

    expect((markup.match(/aria-hidden="true"/g) ?? []).length).toBeGreaterThanOrEqual(4);
  });
});
