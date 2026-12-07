/** Export CSV des commandes — logique PURE (aucun import), testée avec `node --test`. */
export interface CsvOrder {
  id: string; created_at: string; user_email?: string; status: string; total: number; currency: string;
  payment_method: string; invoice_number?: string; kind?: string; items: { name: string; quantity: number }[];
}

/** Échappe une cellule : guillemets doublés + préfixe `'` contre l'injection de formule (=, +, -, @, tab, retour). */
export function csvCell(v: unknown): string {
  let s = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",;\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

export function ordersToCsv(orders: CsvOrder[]): string {
  const head = ['id', 'date', 'email', 'statut', 'total', 'devise', 'paiement', 'facture', 'type', 'articles'];
  const rows = orders.map((o) => [
    o.id, o.created_at, o.user_email ?? '', o.status, o.total.toFixed(2), o.currency, o.payment_method,
    o.invoice_number ?? '', o.kind ?? 'shop', o.items.map((i) => `${i.quantity}× ${i.name}`).join(' | '),
  ]);
  return '﻿' + [head, ...rows].map((r) => r.map(csvCell).join(';')).join('\r\n') + '\r\n';
}
