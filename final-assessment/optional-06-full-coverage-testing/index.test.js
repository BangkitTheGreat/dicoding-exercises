import { test } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('sum memunculkan hasil yang benar untuk dua bilangan positif', () => {
  assert.strictEqual(sum(2, 3), 5);
});

test('sum seharusnya memunculkan 0 jika argumen pertama bukan bilangan', () => {
  assert.strictEqual(sum('a', 3), 0);
});

test('sum memunculkan 0 jika argumen kedua bukan bilangan', () => {
  assert.strictEqual(sum(2, 'b'), 0);
});

test('sum memunculkan 0 jika kedua argumen bukan bilangan', () => {
  assert.strictEqual(sum('a', 'b'), 0);
});

test('sum memunculkan 0 ketika argumen pertama negatif', () => {
  assert.strictEqual(sum(-1, 3), 0);
});

test('sum memunculkan 0 ketika argumen kedua negatif', () => {
  assert.strictEqual(sum(2, -1), 0);
});

test('sum memunculkan 0 ketika kedua argumen negatif', () => {
  assert.strictEqual(sum(-1, -2), 0);
});

test('sum memunculkan hasil yang benar ketika kedua argumen nol', () => {
  assert.strictEqual(sum(0, 0), 0);
});
