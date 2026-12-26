import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { registerHooks } from "node:module";
import { after, before, beforeEach, test } from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { neonConfig } from "@neondatabase/serverless";
import { meSesioni } from "./sesioni.mjs";

// Resolve Next.js aliases in Node and supply fixture sessions at the auth boundary.
const src = new URL("../src/", import.meta.url);
const loader = registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "@/lib/auth") return nextResolve(new URL("./sesioni.mjs", import.meta.url).href, context);
    const eshteAlias = specifier.startsWith("@/");
    const eshteImportLokal = context.parentURL?.startsWith(src.href) && specifier.startsWith("./");
    if (!eshteAlias && !eshteImportLokal) return nextResolve(specifier, context);

    const path = eshteAlias ? new URL(`${specifier.slice(2)}.ts`, src).href : `${specifier}.ts`;
    return { ...nextResolve(path, context), format: "module-typescript" };
  },
});
const { GET, POST } = await import("../src/app/api/kerkesat/route.ts");
const { GET: GET_NJOFTIMET } = await import("../src/app/api/njoftimet/route.ts");
loader.deregister();

const origin = "http://rideshare.test";
const pronari = "1401";
const shoferiTjeter = "1402";
const pasagjeri = "1403";
const pasagjeriTjeter = "1404";
const db = new PGlite();

before(async () => {
  process.env.DATABASE_URL = "postgresql://fixture:unused@week14.neon.test/rideshare";
  neonConfig.fetchEndpoint = "https://api.week14.neon.test/sql";
  neonConfig.fetchFunction = async (url, { body }) => {
    assert.equal(url, "https://api.week14.neon.test/sql");
    const { query, params } = JSON.parse(body);
    const { fields, rows } = await db.query(query, params, { rowMode: "array" });
    return Response.json({
      fields,
      rows: rows.map((row) => row.map((value) => {
        if (value === null) return null;
        return typeof value === "object" ? JSON.stringify(value) : String(value);
      })),
      rowCount: rows.length,
      command: query.trim().split(/\s+/, 1)[0],
    });
  };
  for (const file of ["schema.sql", "schema-java05.sql", "schema-java10.sql", "schema-java11.sql"]) {
    await db.exec(await readFile(new URL(`../${file}`, import.meta.url), "utf8"));
  }
  await db.exec(`
    INSERT INTO profilet (github_id, emri, roli) VALUES
      ('1401', 'Driton Provë', 'shofer'), ('1402', 'Beni Provë', 'shofer'),
      ('1403', 'Arta Provë', 'udhetar'), ('1404', 'Mira Provë', 'udhetar');
    INSERT INTO rides (id, nisja, destinacioni, ora, vende, shoferi, vendtakimi, shofer_id) VALUES
      ('u7', 'Gjilan', 'AAB', '09:00', 1, 'Driton Provë', 'Biblioteka', '1401'),
      ('u9', 'Ferizaj', 'AAB', '09:00', 1, 'Beni Provë', 'Biblioteka', '1402');
  `);
});

beforeEach(async () => {
  await db.exec("TRUNCATE kerkesat RESTART IDENTITY CASCADE; UPDATE rides SET vende = 1 WHERE id = 'u7';");
});

after(async () => {
  await db.close();
});

function dergo(githubId, body) {
  return meSesioni(githubId, () => POST(new Request(`${origin}/api/kerkesat`, {
    method: "POST",
    headers: { origin, host: new URL(origin).host, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  })));
}

async function gjendja(githubId) {
  const response = await meSesioni(githubId, () => GET(new Request(`${origin}/api/kerkesat?rideId=u7`)));
  assert.equal(response.status, 200);
  return response.json();
}

async function krijoKerkesen(githubId) {
  assert.equal((await dergo(githubId, { rideId: "u7" })).status, 200);
  const { id, statusi, vende } = await gjendja(githubId);
  assert.ok(id);
  assert.equal(statusi, "pending");
  assert.equal(vende, 1);
  return id;
}

test("pronari pranon kërkesën dhe konsumon saktësisht një vend", async () => {
  const requestId = await krijoKerkesen(pasagjeri);
  // A different account cannot see the pending request on the same ride.
  assert.equal((await gjendja(pasagjeriTjeter)).id, null);
  const veprimi = { requestId, decision: "accept" };
  assert.equal((await dergo(pronari, veprimi)).status, 200);
  assert.deepEqual(await gjendja(pasagjeri), { id: requestId, statusi: "accepted", vende: 0, ora: "09:00" });
  assert.equal((await dergo(pronari, veprimi)).status, 409);
  assert.equal((await gjendja(pasagjeri)).vende, 0);

  const response = await meSesioni(pasagjeri, GET_NJOFTIMET);
  assert.equal(response.status, 200);
  const njoftimet = await response.json();
  assert.equal(njoftimet.length, 1);
  assert.equal(njoftimet[0].kerkesa_id, requestId);
  const responseTjeter = await meSesioni(pasagjeriTjeter, GET_NJOFTIMET);
  assert.equal(responseTjeter.status, 200);
  assert.deepEqual(await responseTjeter.json(), []);
});

test("vendi i fundit i zënë kthen 409 dhe kërkesa tjetër mbetet në pritje", async () => {
  const kerkesaEPare = await krijoKerkesen(pasagjeri);
  const kerkesaEDyte = await krijoKerkesen(pasagjeriTjeter);
  assert.equal((await dergo(pronari, { requestId: kerkesaEPare, decision: "accept" })).status, 200);
  const response = await dergo(pronari, { requestId: kerkesaEDyte, decision: "accept" });
  assert.equal(response.status, 409);
  assert.deepEqual(await response.json(), { mesazhi: "Nuk ka vende të lira." });
  assert.deepEqual(await gjendja(pasagjeriTjeter), { id: kerkesaEDyte, statusi: "pending", vende: 0, ora: "09:00" });
});

test("shoferi jopronar merr 403 pa ndryshuar kërkesën ose vendet", async () => {
  const requestId = await krijoKerkesen(pasagjeri);
  const response = await dergo(shoferiTjeter, { requestId, decision: "accept" });
  assert.equal(response.status, 403);
  assert.deepEqual(await gjendja(pasagjeri), { id: requestId, statusi: "pending", vende: 1, ora: "09:00" });
});

test("seed-i korrigjon nisjen në Klinë dhe ruan rezervimet", async () => {
  const lexoUdhetimet = async () => (await db.query("SELECT * FROM rides ORDER BY id")).rows;
  assert.equal((await lexoUdhetimet()).find(({ id }) => id === "2").nisja, "Klinë");

  await db.query("UPDATE rides SET nisja = 'Klina', ora = '08:25', shofer_id = $1 WHERE id = '2'", [pronari]);
  assert.equal((await dergo(pasagjeri, { rideId: "2" })).status, 200);
  const { rows: [{ id: requestId }] } = await db.query("SELECT id FROM kerkesat WHERE ride_id = '2'");
  assert.equal((await dergo(pronari, { requestId, decision: "accept" })).status, 200);

  const para = await lexoUdhetimet();
  const kerkesat = await db.query("SELECT * FROM kerkesat ORDER BY id");
  const njoftimet = await db.query("SELECT id, kerkesa_id FROM njoftimet ORDER BY id");
  await db.exec(await readFile(new URL("../schema.sql", import.meta.url), "utf8"));

  assert.deepEqual(await lexoUdhetimet(), para.map((ride) => ride.id === "2" ? { ...ride, nisja: "Klinë" } : ride));
  assert.deepEqual((await db.query("SELECT * FROM kerkesat ORDER BY id")).rows, kerkesat.rows);
  assert.deepEqual((await db.query("SELECT id, kerkesa_id FROM njoftimet ORDER BY id")).rows, njoftimet.rows);
});
