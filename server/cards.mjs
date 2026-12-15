import { createHash } from 'node:crypto';

// Saved cards behind short links. A card's text decides its id, so sharing the
// same card twice gives the same link and repeats add no rows.

const ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
const LENGTH = 8;
export const CARD_ID = /^[0-9A-Za-z]{8}$/;

export const cardId = (card, attempt = 0) => {
  let n = createHash('sha256').update(`before-ai:${attempt}:${card}`).digest().readBigUInt64BE();
  let id = '';
  for (let i = 0; i < LENGTH; i++) { id += ALPHABET[Number(n % 62n)]; n /= 62n; }
  return id;
};

export function cardStore(db) {
  return {
    async save(card) {
      // Another card already holding this id is vanishingly rare, and then the next attempt's id is free.
      for (let attempt = 0; attempt < 4; attempt++) {
        const id = cardId(card, attempt);
        await db.query('INSERT INTO before_ai_cards(id, card) VALUES($1, $2) ON CONFLICT DO NOTHING', [id, card]);
        const { rows } = await db.query('SELECT id FROM before_ai_cards WHERE card=$1', [card]);
        if (rows[0]) return rows[0].id;
      }
      throw new Error('No free card id');
    },
    async shared(visitor, id, lookedUp) {
      await db.query(`INSERT INTO before_ai_shares(visitor, card_id, looked_up) VALUES($1, $2, $3)
        ON CONFLICT (visitor, card_id) DO UPDATE SET looked_up=excluded.looked_up, shared_at=now()`, [visitor, id, lookedUp]);
    },
    async find(id) {
      const { rows } = await db.query('SELECT card FROM before_ai_cards WHERE id=$1', [id]);
      return rows[0]?.card ?? null;
    },
  };
}

/** Saves this process accepts: a burst for a busy moment, a steady rate after it and
 *  a ceiling for the day. Every caller arrives through one Worker, so there
 *  is no per-visitor limit to apply; a refused save leaves the sharer with the long link. */
export function createAdmission({ burst = 60, perSecond = 5, perDay = 40_000, now = Date.now } = {}) {
  let tokens = burst, at = now(), day = 0, used = 0;
  return () => {
    const time = now();
    tokens = Math.min(burst, tokens + ((time - at) / 1000) * perSecond);
    at = time;
    const today = Math.floor(time / 86_400_000);
    if (today !== day) { day = today; used = 0; }
    if (tokens < 1 || used >= perDay) return false;
    tokens--; used++;
    return true;
  };
}
