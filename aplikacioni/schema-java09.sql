BEGIN;

CREATE TABLE IF NOT EXISTS preferimet (
  github_id TEXT NOT NULL REFERENCES profilet (github_id) ON DELETE CASCADE,
  ride_id TEXT NOT NULL REFERENCES rides (id) ON DELETE CASCADE,
  PRIMARY KEY (github_id, ride_id)
);

COMMIT;
