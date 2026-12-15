import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
const html = await readFile('site/index.html','utf8');
test('document has language, title, description and canonical URL', () => {
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<title>Rutvik Waghmare/);
  assert.match(html, /name="description"/);
  assert.match(html, /rel="canonical" href="https:\/\/rooootvik.github.io\/portfolio\/"/);
});
test('all IDs are unique and internal navigation targets exist', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  for (const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id),id);
});
test('local assets exist and use relative URLs suitable for project Pages', async () => {
  for (const [,url] of html.matchAll(/(?:src|href)="(\.\/[^"#]+)"/g)) await access(resolve('site',url));
  assert.doesNotMatch(html,/(?:src|href)="\/(?!\/)/);
});
test('no template identities, fake contact form or unsupported placeholder links', () => {
  assert.doesNotMatch(html,/arjunsharma|arjun@example|Razorpay|NIT Trichy|example\.com|<form\b|20k\+|50\+ Projects/i);
  assert.match(html,/https:\/\/www.linkedin.com\/in\/rutvikw\//);
  assert.match(html,/https:\/\/github.com\/rooootvik\/llm-regression-gate/);
});
test('public evidence is versioned and synthetic results are labelled', () => {
  assert.match(html,/Recorded local verification/);
  assert.match(html,/98\.77%/);
  assert.match(html,/120 synthetic cases/);
  assert.match(html,/not a live model run/);
  assert.match(html,/not represented as my own upstream contributions/);
});
test('build emits exact static entry and assets', async () => {
  execFileSync(process.execPath,['scripts/build.mjs']);
  for (const name of ['index.html','assets/style.css','assets/theme.js','assets/favicon.svg']) {
    assert.deepEqual(await readFile(`site/${name}`),await readFile(`dist/${name}`));
  }
  await access('dist/.nojekyll');
});
