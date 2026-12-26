BEGIN;

CREATE TABLE IF NOT EXISTS rides (
  id TEXT PRIMARY KEY,
  nisja TEXT NOT NULL,
  destinacioni TEXT NOT NULL,
  ora TEXT NOT NULL CHECK (ora ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$'),
  vende INTEGER NOT NULL CHECK (vende >= 0),
  shoferi TEXT NOT NULL,
  vendtakimi TEXT NOT NULL
);

INSERT INTO rides (id, nisja, destinacioni, ora, vende, shoferi, vendtakimi)
VALUES
  ('1', 'Prishtinë', 'AAB', '08:00', 2, 'Besa', 'Te hyrja e stacionit të autobusëve'),
  ('2', 'Klinë', 'AAB', '08:15', 1, 'Dreni', 'Te stacioni kryesor'),
  ('3', 'Pejë', 'AAB', '07:30', 0, 'Arta', 'Te hyrja e stacionit të trenit')
ON CONFLICT (id) DO NOTHING;

UPDATE rides
SET nisja = 'Klinë'
WHERE id = '2' AND nisja = 'Klina' AND destinacioni = 'AAB';

COMMIT;
