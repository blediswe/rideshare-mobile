BEGIN;

CREATE TABLE IF NOT EXISTS njoftimet (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  kerkesa_id INTEGER NOT NULL UNIQUE REFERENCES kerkesat (id) ON DELETE CASCADE,
  krijuar_me TIMESTAMPTZ NOT NULL DEFAULT now(),
  lexuar_me TIMESTAMPTZ
);

CREATE OR REPLACE FUNCTION krijo_njoftimin_e_vendimit()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO public.njoftimet (kerkesa_id) VALUES (NEW.id);
  RETURN NEW;
END;
$$;

CREATE OR REPLACE TRIGGER njofto_vendimin
AFTER UPDATE OF statusi ON public.kerkesat
FOR EACH ROW
WHEN (OLD.statusi = 'pending' AND NEW.statusi IN ('accepted', 'rejected'))
EXECUTE FUNCTION public.krijo_njoftimin_e_vendimit();

COMMIT;
