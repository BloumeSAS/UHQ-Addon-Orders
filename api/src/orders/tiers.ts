/** Tarifs dégressifs de la vente au Go — logique PURE (aucun import), testée avec `node --test`. */
export interface Tier { from_gb: number; price: number }

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/** Normalise la saisie : paliers valides (from_gb > 0, price > 0), triés, sans doublon, 10 maximum. `null` = saisie invalide. */
export function normalizeTiers(input: unknown): Tier[] | null {
  if (input === undefined || input === null) return [];
  if (!Array.isArray(input) || input.length > 10) return null;
  const out = new Map<number, number>();
  for (const t of input) {
    const from = round2(Number((t as any)?.from_gb));
    const price = round2(Number((t as any)?.price));
    if (!Number.isFinite(from) || !Number.isFinite(price) || from <= 0 || price <= 0 || from > 1_000_000 || price > 1_000_000) return null;
    if (out.has(from)) return null;
    out.set(from, price);
  }
  return [...out.entries()].sort((a, b) => a[0] - b[0]).map(([from_gb, price]) => ({ from_gb, price }));
}

/** Prix d'UN Go pour `gb` Go : celui du palier le plus haut atteint (appliqué à TOUTE la quantité), sinon le prix de base. */
export function pricePerGb(base: number, tiers: Tier[] | undefined, gb: number): number {
  let price = base;
  for (const t of tiers ?? []) if (gb >= t.from_gb) price = t.price;
  return price;
}
