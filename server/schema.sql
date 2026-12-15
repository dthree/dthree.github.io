-- The site's own database. Applied on every deploy, so each statement must be safe to repeat.

-- Shared Before AI cards. `card` is the whole card as one canonical line. Nothing expires: a posted link has to
-- keep working.
CREATE TABLE IF NOT EXISTS before_ai_cards (
  id text PRIMARY KEY CHECK (id ~ '^[0-9A-Za-z]{8}$'),
  card text UNIQUE NOT NULL CHECK (octet_length(card) BETWEEN 4 AND 2048),
  created_at timestamptz NOT NULL DEFAULT now()
);
