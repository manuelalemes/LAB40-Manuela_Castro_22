const test = require('node:test');
const assert = require('node:assert/strict');
const feature = require('../src/features/feature22');

test('filtra números pares', () => {
  assert.deepEqual(feature.execute({ valores: [1, 2, 3, 4] }).pares, [2, 4]);
});

test('considera zero e pares negativos; aceita lista vazia', () => {
  assert.deepEqual(feature.execute({ valores: [-4, -3, 0, 2] }).pares, [-4, 0, 2]);
  assert.deepEqual(feature.execute({ valores: [] }).pares, []);
});

test('rejeita decimal e elemento textual', () => {
  assert.throws(() => feature.execute({ valores: [2, 3.5] }), { name: 'Error' });
  assert.throws(() => feature.execute({ valores: [2, '4'] }), { name: 'Error' });
});

test('rejeita entrada ausente ou que não seja array', () => {
  assert.throws(() => feature.execute({}), { name: 'Error' });
  assert.throws(() => feature.execute({ valores: '1,2' }), { name: 'Error' });
});

test('não modifica a lista original', () => {
  const entrada = [1, 2, 3, 4];
  feature.execute({ valores: entrada });
  assert.deepEqual(entrada, [1, 2, 3, 4]);
});