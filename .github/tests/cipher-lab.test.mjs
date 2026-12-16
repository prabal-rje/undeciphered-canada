// @ts-check
// Run with node --test .github/tests/cipher-lab.test.mjs
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const root = new URL('../../', import.meta.url);
const overview = 'https://prabal.ca/cipher-lab';
const preview = 'https://prabal.ca/cipher-lab-solver/';
const solver = 'https://github.com/prabal-rje/cipher-lab-solver';

/** @param {string} path */
function read(path) {
  return readFileSync(new URL(path, root), 'utf8');
}

/** @param {string} html */
function destinations(html) {
  return Array.from(html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g), match => match[1].replaceAll('&amp;', '&'));
}

test('The guides link to both solver options and public credit', () => {
  for (const path of ['index.html', 'unsolved/index.html', 'contribute/index.html']) {
    const html = read(path);
    const links = destinations(html);
    for (const url of [overview, preview, solver]) assert.ok(links.includes(url), path);
    assert.ok(links.some(link => link.endsWith('#leaderboard')), path);
    assert.match(html, /public credit/i);
  }
  for (const path of ['README.md', 'CONTRIBUTING.md', 'llms.txt', 'llms-full.txt']) {
    const text = read(path);
    for (const url of [overview, preview, solver, solver + '/blob/main/SKILL.md']) {
      assert.ok(text.includes('(' + url + ')'), path);
    }
    assert.match(text, /permanent public credit/i);
  }
});

test('Only open and partial records offer the solver and a matching solve form', () => {
  /** @type {Record<string, {solvedPct: number}>} */
  const ledger = JSON.parse(read('data/contributions.json')).ciphers;
  for (const entry of readdirSync(new URL('ciphers/', root), { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const id = entry.name;
    const html = read(`ciphers/${id}/index.html`);
    const links = destinations(html);
    const open = html.includes('contrib-pct--open');
    if (ledger[id]) assert.equal(open, ledger[id].solvedPct < 100, id);
    assert.equal(links.includes(preview), open, id);
    const forms = links.filter(link => link.includes('template=cipher-solve.yml'));
    assert.equal(forms.length, open ? 1 : 0, id);
    if (!open) continue;
    assert.equal(new URL(forms[0]).searchParams.get('cipher_id'), id);
    assert.match(html, /data-copy-target="ciphertext"/);
    assert.ok(html.includes('id="ciphertext"') && html.includes('/assets/copy-text.js'), id);
  }
});
