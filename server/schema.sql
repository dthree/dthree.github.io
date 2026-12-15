-- The site's own database. Applied on every deploy, so each statement must be safe to repeat.

-- Shared Before AI cards. `card` is the whole card as one canonical line. Nothing expires: a posted link has to
-- keep working.
CREATE TABLE IF NOT EXISTS before_ai_cards (
  id text PRIMARY KEY CHECK (id ~ '^[0-9A-Za-z]{8}$'),
  card text UNIQUE NOT NULL CHECK (octet_length(card) BETWEEN 4 AND 2048),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Who shared which card, so numbers can be compared between people: a person is a random id their browser made up,
-- and their latest row is the one to count. looked_up names the sites whose number came from the site itself and
-- was not typed in.
CREATE TABLE IF NOT EXISTS before_ai_shares (
  visitor text NOT NULL CHECK (visitor ~ '^[0-9a-f]{32}$'),
  card_id text NOT NULL REFERENCES before_ai_cards(id),
  looked_up text[] NOT NULL,
  shared_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (visitor, card_id)
);
