import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeTiers, pricePerGb } from '../src/orders/tiers.ts';

test('normalisation : tri, doublons et valeurs invalides', () => {
  assert.deepEqual(normalizeTiers([{ from_gb: 50, price: 3 }, { from_gb: 10, price: 4 }]), [{ from_gb: 10, price: 4 }, { from_gb: 50, price: 3 }]);
  assert.deepEqual(normalizeTiers(undefined), []);
  assert.equal(normalizeTiers([{ from_gb: 10, price: 4 }, { from_gb: 10, price: 3 }]), null);
  assert.equal(normalizeTiers([{ from_gb: 0, price: 4 }]), null);
  assert.equal(normalizeTiers([{ from_gb: 5, price: -1 }]), null);
  assert.equal(normalizeTiers('x'), null);
  assert.equal(normalizeTiers(Array.from({ length: 11 }, (_, i) => ({ from_gb: i + 1, price: 1 }))), null);
});

test('prix au Go : palier atteint, appliqué à toute la quantité', () => {
  const tiers = [{ from_gb: 10, price: 4 }, { from_gb: 50, price: 3 }];
  assert.equal(pricePerGb(5, tiers, 1), 5);
  assert.equal(pricePerGb(5, tiers, 10), 4);
  assert.equal(pricePerGb(5, tiers, 49.99), 4);
  assert.equal(pricePerGb(5, tiers, 50), 3);
  assert.equal(pricePerGb(5, undefined, 100), 5);
});
