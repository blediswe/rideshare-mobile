BEGIN;

CREATE TABLE IF NOT EXISTS kerkesat (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  ride_id TEXT NOT NULL REFERENCES rides (id) ON DELETE CASCADE,
  udhetari_id TEXT NOT NULL REFERENCES profilet (github_id),
  statusi TEXT NOT NULL DEFAULT 'pending' CHECK (statusi IN ('pending', 'accepted', 'rejected')),
  UNIQUE (ride_id, udhetari_id)
);

CREATE OR REPLACE FUNCTION dergo_kerkesen(p_ride TEXT, p_udhetar TEXT)
RETURNS TEXT LANGUAGE plpgsql AS $$
DECLARE
  v_vende INTEGER;
BEGIN
  PERFORM 1 FROM public.profilet WHERE github_id = p_udhetar AND roli = 'udhetar' FOR SHARE;
  IF NOT FOUND THEN RETURN 'ndaluar'; END IF;

  SELECT vende INTO v_vende FROM public.rides WHERE id = p_ride FOR UPDATE;
  IF NOT FOUND THEN RETURN 'mungon'; END IF;

  IF EXISTS (SELECT 1 FROM public.kerkesat WHERE ride_id = p_ride AND udhetari_id = p_udhetar) THEN
    RETURN 'ruajtur';
  END IF;
  IF v_vende = 0 THEN RETURN 'plot'; END IF;

  INSERT INTO public.kerkesat (ride_id, udhetari_id) VALUES (p_ride, p_udhetar);
  RETURN 'ruajtur';
END;
$$;

CREATE OR REPLACE FUNCTION vendos_per_kerkesen(p_id INTEGER, p_shofer TEXT, p_prano BOOLEAN)
RETURNS TEXT LANGUAGE plpgsql AS $$
DECLARE
  v_ride TEXT;
  v_status TEXT;
BEGIN
  PERFORM 1 FROM public.profilet WHERE github_id = p_shofer AND roli = 'shofer' FOR SHARE;
  IF NOT FOUND THEN RETURN 'ndaluar'; END IF;

  -- All decisions for the same ride serialize on this lock.
  SELECT r.id INTO v_ride
  FROM public.rides r JOIN public.kerkesat k ON k.ride_id = r.id
  WHERE k.id = p_id AND r.shofer_id = p_shofer
  FOR UPDATE OF r;
  IF NOT FOUND THEN RETURN 'ndaluar'; END IF;

  SELECT statusi INTO v_status FROM public.kerkesat WHERE id = p_id FOR UPDATE;
  IF NOT FOUND THEN RETURN 'mungon'; END IF;
  IF v_status <> 'pending' THEN RETURN 'vendosur'; END IF;

  IF p_prano THEN
    UPDATE public.rides SET vende = vende - 1 WHERE id = v_ride AND vende > 0;
    IF NOT FOUND THEN RETURN 'plot'; END IF;
  END IF;

  UPDATE public.kerkesat SET statusi = CASE WHEN p_prano THEN 'accepted' ELSE 'rejected' END WHERE id = p_id;
  RETURN 'ruajtur';
END;
$$;

COMMIT;
