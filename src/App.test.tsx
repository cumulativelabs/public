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
    expect(markup).toContain('We’re building an AI operating system that brings together human judgment, machine intelligence, and real-world execution. Designed to grow more capable as your business does.');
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

  it('enlarges the headline under page zoom on phones, tablets and desktops', async () => {
    const css = await readFile(new URL('./styles/glass-home.css', import.meta.url), 'utf8');
    const rules = [...css.matchAll(/(?:@media \(max-width: ([\d.]+)rem\)\s*\{\s*)?\.home h1\s*\{[^}]*?font-size:\s*([^;]+);/g)];
    const displayed = (width: number, zoom: number) => {
      const match = rules.filter(([, max]) => !max || width / zoom <= Number(max) * 16).pop();
      expect(match?.[2]).toMatch(/^[\d.]+rem$/);
      return parseFloat(match![2]) * 16 * zoom;
    };

    for (let width = 320; width <= 3840; width++) {
      const initial = displayed(width, 1);
      expect(displayed(width, 2)).toBeGreaterThanOrEqual(initial * 1.35);
      expect(displayed(width, 4)).toBeGreaterThanOrEqual(initial * 2);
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
