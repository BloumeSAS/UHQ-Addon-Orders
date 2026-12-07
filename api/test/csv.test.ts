import { test } from 'node:test';
import assert from 'node:assert/strict';
import { csvCell, ordersToCsv } from '../src/orders/csv.ts';

test('cellules : guillemets, séparateurs et injection de formule', () => {
  assert.equal(csvCell('a;b'), '"a;b"');
  assert.equal(csvCell('dit "oui"'), '"dit ""oui"""');
  assert.equal(csvCell('=HYPERLINK("x")'), '"\'=HYPERLINK(""x"")"');
  assert.equal(csvCell('+33'), "'+33");
  assert.equal(csvCell('@x'), "'@x");
  assert.equal(csvCell(null), '');
  assert.equal(csvCell('normal'), 'normal');
});

test('export : en-tête, BOM, une ligne par commande', () => {
  const csv = ordersToCsv([{ id: 'o1', created_at: '2026-01-01', user_email: '=evil@x.fr', status: 'paid', total: 5, currency: 'EUR', payment_method: 'wallet', items: [{ name: 'Pack; 10 Go', quantity: 2 }] }]);
  const lines = csv.trim().split('\r\n');
  assert.equal(lines.length, 2);
  assert.ok(csv.startsWith('﻿id;date'));
  assert.ok(lines[1].includes("'=evil@x.fr"));
  assert.ok(lines[1].includes('"2× Pack; 10 Go"'));
  assert.ok(lines[1].includes(';5.00;EUR;'));
});
