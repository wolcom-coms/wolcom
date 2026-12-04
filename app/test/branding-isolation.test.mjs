import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const base = new URL('../public/', import.meta.url);
const read = name => readFileSync(new URL(name, base), 'utf8');
test('HQ loads Wolcom identity script, not tenant identity', () => {
  const hq = read('hq.html');
  assert.match(hq, /branding\.js\?v=0\.5\.8/);
  assert.match(hq, /class="brand"/);
  assert.match(hq, /brand-word">WOLCOM/);
  assert.match(hq, /wolcom-favicon\.svg/);
});
test('tenant branding script explicitly skips HQ', () => {
  const js = read('branding.js');
  assert.match(js, /if\(isHq\(\)\)\{await applyWolcomIdentity\(\);return;/);
  assert.match(js, /if\(!b\|\|isHq\(\)\)return/);
});
test('customer pages still load branding', () => {
  for (const page of ['index.html', 'portal.html', 'event.html'])
    assert.match(read(page), /branding\.js\?v=0\.5\.8/);
});
