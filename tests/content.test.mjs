// Content checks for the case files. Run with: npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = f => readFileSync(new URL(`../js/${f}.js`, import.meta.url), 'utf8');
const ctx = vm.createContext({ window: {} });
const { H, CASES: EVERYDAY } = vm.runInContext(`${read('heuristics')};({ H, CASES })`, ctx);
vm.runInContext(read('ui-parts'), ctx);
vm.runInContext(read('cases'), ctx);
vm.runInContext(read('redesigns'), ctx);
const {
  UXD_ROLES: { ROLES, CASES: ROLE_CASES },
  UXD_FIXES: FIXES,
} = ctx.window;
const ALL = [...EVERYDAY, ...ROLE_CASES.filter(c => !c.ref)];

test('there are ten heuristics and one everyday case for each', () => {
  assert.equal(H.length - 1, 10);
  assert.deepEqual(
    [...EVERYDAY.map(c => c.best)].sort((a, b) => a - b),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  );
});

test('every role has five cases, each with a different best-fit heuristic', () => {
  const byId = Object.fromEntries(EVERYDAY.map(c => [c.id, c]));
  for (const r of ROLES) {
    const cases = ROLE_CASES.filter(c => c.role === r.id).map(c => (c.ref ? byId[c.id] : c));
    assert.equal(cases.length, 5, r.id);
    assert.ok(cases.every(Boolean), `${r.id}: referenced case exists`);
    assert.equal(new Set(cases.map(c => c.best)).size, 5, `${r.id}: heuristics`);
  }
});

test('every case has a problem to find, and an explanation, fix and test idea', () => {
  for (const c of ALL) {
    assert.ok(
      c.regions.some(r => r.issue),
      `${c.id}: no problem region`,
    );
    assert.ok(
      c.regions.filter(r => !r.issue).every(r => r.why),
      `${c.id}: region without a reason`,
    );
    assert.ok(H[c.best] && c.issue && c.whyBest && c.fix && c.test, c.id);
    for (const h of c.also || []) assert.ok(H[h] && c.alsoWhy[h], `${c.id}: also ${h}`);
  }
});

test('every case has a redesigned version of a real region', () => {
  for (const c of ALL) {
    assert.ok(FIXES[c.id], `${c.id}: no redesign`);
    for (const id of Object.keys(FIXES[c.id]))
      assert.ok(
        c.regions.some(r => r.id === id),
        `${c.id}: unknown region ${id}`,
      );
  }
});
