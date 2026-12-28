import { readFile } from 'node:fs/promises';
import { renderToStaticMarkup } from 'react-dom/server';

import App from './App';

function renderApp() {
  return renderToStaticMarkup(<App />);
}

describe('Cumulative Labs Glass homepage', () => {
  it('renders one page-level heading with the selected message', () => {
    const markup = renderApp();

    expect((markup.match(/<h1[ >]/g) ?? []).length).toBe(1);
    expect(markup).toContain('Building Cumulative OS');
    expect(markup).toContain('Complex underneath.');
    expect(markup).toContain('Simple in the hand.');
    expect(markup).toContain('We’re bringing your team’s notes, decisions and job history together in one conversation.');
  });

  it('uses the existing Cumulative Labs brand symbol in the header', () => {
    const markup = renderApp();

    expect(markup).toContain('src="/brand/cumulative-labs-symbol.svg"');
    expect(markup).toMatch(/<header[^>]*>.*Cumulative Labs.*<\/header>/);
  });

  it('keeps the homepage intentionally free of calls to action', () => {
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

  it('renders the tagline and footer', () => {
    const markup = renderApp();

    expect(markup).toContain('Intelligence that compounds.');
    expect(markup).not.toContain('Building quietly');
    expect(markup).toContain('<footer');
    expect(markup).toContain('© 2026 Cumulative Labs');
    expect(markup).toContain('Madison, Wisconsin');
  });

  it('reserves space for both decorative images and prioritizes the sculpture', () => {
    const markup = renderApp();
    const images = markup.match(/<img [^>]*>/g) ?? [];

    expect(images).toHaveLength(2);
    for (const image of images) {
      expect(image).toContain('alt=""');
      expect(image).toMatch(/width="[1-9]\d*"/);
      expect(image).toMatch(/height="[1-9]\d*"/);
    }
    expect(images[1]).toContain('/visuals/glass-c.webp');
    expect(images[1]).toMatch(/fetchpriority="high"/i);
  });

  it('keeps both headline layouts responsive to text enlargement', async () => {
    const css = await readFile(new URL('./styles/glass-home.css', import.meta.url), 'utf8');
    const sizes = [...css.matchAll(/\.home h1\s*\{[^}]*?font-size:\s*([^;]+);/g)];

    expect(sizes).toHaveLength(2);
    for (const [, size] of sizes) {
      expect(size).toMatch(/^clamp\([\d.]+rem, [\d.]+rem \+ [\d.]+vw, [\d.]+rem\)$/);
    }
  });

  it('declares the white canvas and removes the white matte from the glass', async () => {
    const css = await readFile(new URL('./styles/glass-home.css', import.meta.url), 'utf8');
    const manifest = JSON.parse(await readFile(new URL('../public/site.webmanifest', import.meta.url), 'utf8'));
    expect(manifest.background_color).toBe('#ffffff');
    expect(manifest.theme_color).toBe('#ffffff');
    expect(css).toContain('color-scheme: only light');
    expect(css).toContain('--paper: #fff;');
    expect(css).toContain('filter: url(#glass-paper)');
    expect(renderApp()).toContain('id="glass-paper"');
  });

  it('keeps the light pass opt-in to motion and plays it once', async () => {
    const css = await readFile(new URL('./styles/glass-home.css', import.meta.url), 'utf8');
    expect(css).toMatch(/@media \(prefers-reduced-motion: no-preference\)\s*\{\s*\.home__glass::after\s*\{[^}]*animation: glass-sheen/);
    expect(css).not.toContain('infinite');
  });
});
