import { test } from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('hasil penjumlahan harusnya memunculkan jumlah yang sesuai dari bilangan positipnya', () => {
  assert.strictEqual(sum(1, 2), 3);
});

test('jumlahnya harusnya bener walau salah satu angka nol', () => {
  assert.strictEqual(sum(0, 5), 5);
  assert.strictEqual(sum(5, 0), 5);
});

test('Jumlahnya harusnya menghasilkan jumlah yang benar dari dua bilangan besar', () => {
  assert.strictEqual(sum(100, 200), 300);
});
