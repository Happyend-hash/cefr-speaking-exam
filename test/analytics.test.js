/**
 * Google Analytics (2026-12-28): every page loads public/analytics.js, and the
 * security policy lets Google's tag load and send page views. Without the
 * policy entries the tag is blocked silently and Analytics stays empty.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = f => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

for (const page of ['index', 'admin', 'parent', 'privacy', 'terms', 'delete-account', 'goya-xaritasi']) {
  test(`${page}.html loads the Analytics tag in its head`, () => {
    const html = read(`public/${page}.html`);
    const head = html.slice(0, html.indexOf('</head>'));
    assert.match(head, /<script src="\/analytics\.js"><\/script>/);
  });
}

test('the security policy allows Google tag domains', () => {
  const src = read('server.js');
  assert.match(src, /'script-src':[^\n]*https:\/\/\*\.googletagmanager\.com/);
  assert.match(src, /'connect-src':[\s\S]*?https:\/\/\*\.google-analytics\.com[\s\S]*?'script-src'/);
});

function run(href, referrer = '') {
  const url = new URL(href);
  const appended = [];
  const ctx = {
    URL, Date,
    location: { hostname: url.hostname, origin: url.origin, pathname: url.pathname },
    document: { referrer, createElement: () => ({}), head: { appendChild: s => appended.push(s) } }
  };
  ctx.window = ctx;
  vm.runInNewContext(read('public/analytics.js'), ctx);
  return { layer: ctx.dataLayer, appended };
}

test('sends the page path only, with no query, # part or share code', () => {
  const { layer, appended } = run('https://www.englishhub.uz/r/ABC123?result=42#x', 'https://www.englishhub.uz/?writing=9');
  const config = [...layer].map(a => [...a]).find(a => a[0] === 'config');
  assert.equal(config[1], 'G-5X928JFJ66');
  assert.equal(config[2].page_location, 'https://www.englishhub.uz/r/');
  assert.equal(config[2].page_referrer, 'https://www.englishhub.uz/');
  assert.equal(config[2].allow_google_signals, false);
  assert.equal(appended[0].src, 'https://www.googletagmanager.com/gtag/js?id=G-5X928JFJ66');
});

test('does nothing off the real site', () => {
  const { layer, appended } = run('http://localhost:5000/');
  assert.equal(layer, undefined);
  assert.equal(appended.length, 0);
});
