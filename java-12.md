# RideShare — Java 12 · Validimi dhe siguria

## Çfarë ndryshoi

API-ja kontrollon formën e veprimit dhe ID-në numerike para shkrimit. Identiteti vjen nga sesioni, ndërsa PostgreSQL kontrollon rolin dhe pronësinë. Këto kontrolle vlejnë edhe për thirrjet që dërgohen drejtpërdrejt nga një klient. Bllokimi i rreshtit të udhëtimit i rendit vendimet për të njëjtin udhëtim. Statusi, vendet dhe njoftimi ruhen në të njëjtin transaksion. [Ushtrimet e Javës 12](https://arbenl.github.io/lendet/2026-2027/mobile/java-12/ushtrimet.html)

## Përgatitja

Provat automatike përdorën një instancë lokale PostgreSQL 18.7, udhëtime fiktive, një sesion shoferi pronar dhe dy sesione pasagjerësh. Një sesion shtesë shoferi mbuloi rastin jopronar. Migrimet u ekzekutuan lokalisht dhe tri udhëtimet fillestare mbetën të pandryshuara.

## Provat

### 1. Vendimi i vlefshëm dhe përsëritja

Në `week11-accept`, shoferi pranoi K-1 në panel dhe të dy sesionet e panë statusin **Pranuar**. PostgreSQL ruajti 1 vend nga 2 dhe vetëm N-1. Dy pranime të tjera dhe një refuzim i vonuar për K-1 kthyen `409`, me të njëjtin status, numër vendesh dhe njoftim.

### 2. Autorizimi dhe hyrjet e pavlefshme

Thirrjet e pranimit nga pasagjeri dhe shoferi jopronar kthyen `403`. Thirrja pa sesion mori `401`. ID-të me format të pavlefshëm, vendimi i panjohur dhe përzierja e dy formave të kërkesës kthyen `400`. Një ID e vlefshme në format, por pa kërkesë përkatëse, mori `403`. K-1 mbeti në pritje me 2 vende dhe pa njoftim gjatë këtyre provave.

### 3. Dy kërkesa për vendin e fundit

Një lidhje prove mbajti rreshtin e udhëtimit me `FOR UPDATE`. Nisa dy veprime pranimi pa pritur përgjigjen e të parit dhe verifikova në `pg_stat_activity` dy procese të ndryshme të PostgreSQL që prisnin për bllokim. Pas lirimit, rezultatet ishin:

| Udhëtimi | Rendi | Rezultati pas rileximit |
| --- | --- | --- |
| `week12-race` | K-3, K-4 | `200`, `409`. K-3 u pranua me N-3. K-4 mbeti në pritje. 0 vende. |
| `week12-reverse` | K-6, K-5 | `200`, `409`. K-6 u pranua me N-4. K-5 mbeti në pritje. 0 vende. |

Të dy pasagjerët rilexuan statusin e kërkesës së tyre. Në provën shtesë për K-7, një kufizim i përkohshëm bllokoi krijimin e njoftimit. API-ja ktheu `503` dhe PostgreSQL riktheu statusin në pritje, 2 vendet dhe mungesën e njoftimit. Pas heqjes së kufizimit të provës, riprovimi ruajti pranimin, 1 vend dhe një njoftim.

## Ku gjendet puna

[API-ja](aplikacioni/src/app/api/kerkesat/route.ts) merr identitetin nga [sesioni](aplikacioni/src/lib/auth.ts). [Funksioni i Javës 10](aplikacioni/schema-java10.sql) zbaton pronësinë dhe kapacitetin. [Trigger-i i Javës 11](aplikacioni/schema-java11.sql) ruan njoftimin brenda të njëjtit operacion. Testi lokal ripërdori mjetet e Javës 10 me lidhje të ndara PostgreSQL. `npm run lint`, `npm run typecheck` dhe `npm run build` kaluan.

## Prova me kolegun dhe kufizimet

Provat manuale me koleg dhe verifikimi në Neon mbeten në pritje. Rasti konkurrues u provua në PostgreSQL 18.7 lokal me OAuth të simuluar.

## Ndihma nga AI

Codex ndihmoi me kontrollet e serverit, provën e mbivendosjes në PostgreSQL dhe dokumentimin e rezultateve të ekzekutuara.

## Pas dorëzimit

Linku i Issue-t dhe përgjigjja e kontrolluesit mbeten për t’u shtuar pas dorëzimit.
