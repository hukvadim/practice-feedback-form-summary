import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { normalizeFeedback, buildAlert, summarizeMonth } from './automation.mjs';
const records = JSON.parse(readFileSync(new URL('./data/feedback.json', import.meta.url), 'utf8'));
const sample = { at: '2026-11-30T23:59:59Z', rating: 3, comment: 'Тест', phone: 'ТЕСТ-01' };
test('form-fields: valid row and optional phone', () => {
  assert.deepEqual(normalizeFeedback(sample), sample);
  const row = normalizeFeedback({ ...sample, rating: '5', phone: undefined });
  assert.equal(row.rating, 5);
  assert.equal(row.phone, '');
});
test('form-fields: invalid values rejected', () => {
  for (const rating of [0, 6, 2.5, '', null, 'bad']) assert.throws(() => normalizeFeedback({ ...sample, rating }));
  assert.throws(() => normalizeFeedback({ ...sample, at: 'bad-date' }));
});
test('alert-threshold: exactly ratings 1–3', () => {
  for (const rating of [1,2,3,4,5]) assert.equal(Boolean(buildAlert({ ...sample, rating })), rating <= 3);
});
test('alert-body: correct subject and details', () => {
  const e = buildAlert(sample);
  assert.equal(e.subject, 'Негативний відгук: 3/5');
  assert.ok(e.body.includes(sample.comment));
  assert.ok(e.body.includes(sample.phone));
  assert.ok(!buildAlert({...sample, phone:''}).body.includes('Телефон:'));
});
test('month-summary: real fixture and boundaries', () => {
  assert.deepEqual(summarizeMonth(records,'2026-11'), { count:6, average:3.33 });
  assert.deepEqual(summarizeMonth(records,'2026-10'), { count:3, average:4 });
  assert.deepEqual(summarizeMonth(records,'2026-12'), { count:3, average:3 });
  assert.deepEqual(summarizeMonth(records,'2026-09'), { count:0, average:null });
});
test('month-summary: additional row does not mutate data', () => {
  const before = JSON.stringify(records);
  const withNew = [...records, normalizeFeedback(sample)];
  assert.deepEqual(summarizeMonth(withNew,'2026-11'), { count:7, average:3.29 });
  assert.equal(JSON.stringify(records),before);
});
