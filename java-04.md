# Java 4 · AAB RideShare Mobile

Lista, detajet dhe kërkesa e simuluar lexojnë tabelën `rides` nga serveri Next.js përmes driver-it të Neon. [Skema dhe seed-i](aplikacioni/schema.sql) ruajnë udhëtimet e Javës 3 me ID `1`, `2` dhe `3`. Të tri faqet lexojnë të dhënat në çdo kërkesë të re në server. [Materialet e Javës 4](https://arbenl.github.io/lendet/2026-2027/mobile/java-04/)

## Verifikimet lokale

Provat u ekzekutuan kundër build-it të prodhimit. Driver-i i Neon u lidh me një endpoint provash në `localhost`, i cili ekzekutoi SQL në PostgreSQL në memorie me PGlite `0.6.4`.

| Prova | Rezultati i vëzhguar |
| --- | --- |
| **1. Ndryshimi i orës** | Pas ndryshimit të orës së ID `2` nga `08:15` në `08:25` në databazën lokale, `/` dhe `/udhetimi/2` kthyen `08:25` pa ndryshim kodi ose rinisje të aplikacionit. Riekzekutimi i skemës ruajti orën e ndryshuar dhe numrin e rreshtave. |
| **2. Lista bosh dhe ID e panjohur** | Me tabelën lokale bosh, `/` shfaqi **Nuk ka udhëtime për momentin**. Një ID që mungonte ktheu HTTP `404` te detajet dhe te kërkesa e simuluar. |
| **3. Lidhja e munguar dhe rikthimi** | Kur endpoint-i lokal ndërpreu lidhjen, lista, detajet dhe simulimi shfaqën **Nuk u lidhëm me databazën** dhe butonin **Provo përsëri**. Pas rikthimit, një kërkesë e re te lista shfaqi kartat. Një nisje pa `DATABASE_URL` shfaqi të njëjtin mesazh gabimi. |

U verifikuan gjithashtu tri kartat, detajet e Klinës dhe simulimi **Në pritje**, i cili nuk ndryshoi numrin e vendeve. Peja kishte zero vende dhe butonin të çaktivizuar. Hapja e drejtpërdrejtë e `/udhetimi/3/kerkesa` ridrejtoi te detajet me HTTP `307`. PostgreSQL refuzoi një orë jashtë formatit `HH:MM` dhe një numër negativ vendesh.

`git check-ignore` konfirmoi që `.env.local` përjashtohet dhe që [`.env.example`](aplikacioni/.env.example) mund të versionohet me `DATABASE_URL` bosh. Kontrolli i bundle-ve të shfletuesit nuk gjeti emrin e variablës, vlerën e provës ose header-in e lidhjes së driver-it.

## Kontrollet teknike dhe varësitë

`npm ci`, `npm run lint`, `npm run typecheck` dhe `npm run build` kaluan me Node.js `24.15.0` dhe npm `11.12.1`. Build-i kaloi pa `DATABASE_URL`. `@neondatabase/serverless` `1.2.2` kërkon Node.js 19 ose më të ri dhe përputhet me minimumin 20.9 të Next.js `16.5.3`.

`npm ci` përsëriti paralajmërimin se ESLint `9.39.5` ka dalë nga mbështetja. Një provë e izoluar për ESLint `10.17.0` me `--strict-peer-deps` ktheu `ERESOLVE`, sepse `eslint-plugin-import` `2.32.0` nga konfigurimi ekzistues deklaron mbështetje deri te ESLint 9. Versioni 9 u mbajt. [Dokumentacioni i Next.js për ESLint](https://nextjs.org/docs/app/api-reference/config/eslint), [Versionet e mbështetura të ESLint](https://eslint.org/version-support/)

## Verifikimi në Neon PostgreSQL 17

U verifikua lidhja me databazën e dedikuar të ushtrimit. Të gjitha fushat e tri udhëtimeve përputheshin me seed-in e `schema.sql`. Ora ishte `08:00` për Prishtinën (ID `1`), `08:15` për Klinën (ID `2`) dhe `07:30` për Pejën (ID `3`).

| Gjendja | Ora e Klinës në Neon | Lista `/` | Detajet `/udhetimi/2` |
| --- | --- | --- | --- |
| Fillestare | `08:15` | HTTP `200`, `08:15` | HTTP `200`, `08:15` |
| Pas ndryshimit të përkohshëm | `08:25` | HTTP `200`, `08:25` | HTTP `200`, `08:25` |
| Pas rikthimit | `08:15` | HTTP `200`, `08:15` | HTTP `200`, `08:15` |

Matjet u kryen me kërkesa HTTP ndaj të njëjtit server lokal Next.js, në build-in e prodhimit. Dy përditësimet prekën vetëm fushën `ora` të ID `2`. Pas rikthimit, të tri rreshtat u krahasuan sërish me seed-in dhe u verifikuan të gjitha fushat. Provat e listës bosh dhe konfigurimit të munguar mbeten të dokumentuara te verifikimet lokale.

`git check-ignore -v` konfirmoi se rregulli `*.env.*` përjashton `aplikacioni/.env.local`. Kontrolli me `git ls-files` konfirmoi se skedari nuk gjurmohet nga Git.

## Ndihma nga AI

Codex ndihmoi me skemën, integrimin e driver-it dhe skriptet e përkohshme që ekzekutuan verifikimet lokale, kontrollin e përputhshmërisë së ESLint dhe provën e ndryshimit e të rikthimit të orës në Neon.
