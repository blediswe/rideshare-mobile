# Java 5 · Hyrja dhe lejet në AAB RideShare Mobile

NextAuth `4.24.15` përdor GitHub OAuth dhe ruan sesionin JWT në një cookie `HttpOnly`. Identiteti i verifikuar i GitHub lidh sesionin me profilin në PostgreSQL. Roli i profilit të ri është **Pasagjer** (`udhetar`). Formularët te `/panel` shfaqen për udhëtimet e caktuara të shoferit. Çdo ruajtje merr identitetin nga sesioni dhe kontrollon rolin e pronësinë aktuale në të njëjtën pyetje SQL që ndryshon orën. [Udhëzimet e Javës 5](https://arbenl.github.io/lendet/2026-2027/mobile/java-05/)

## Provat automatike lokale

Provat automatike u kryen në build-in e prodhimit me një simulim lokal të GitHub OAuth dhe PostgreSQL në memorie (PGlite `0.6.4`). Provat dërguan kërkesa HTTP te rrugët e autentifikimit dhe te veprimi i formularit të panelit.

### Prova 1 · Hyrja dhe sesioni

Tri hyrje përmes callback-ut të simuluar krijuan tri profile me rolin Pasagjer. Pas caktimit të rolit Shofer në databazën lokale, hyrja përsëri ruajti rolin e caktuar. Sesioni vazhdoi pas rinisjes së serverit me të njëjtin sekret prove. Dalja pastroi sesionin dhe dërgimi i formularit të hapur më herët kërkoi hyrje.

### Prova 2 · Ruajtja nga pronari

Paneli i shoferit shfaqi vetëm udhëtimin që i ishte caktuar. Pronari i Klinës (ID `2`) e ndryshoi orën nga `08:15` në `08:25` dhe pastaj e riktheu në `08:15`. PostgreSQL, lista `/` dhe detajet `/udhetimi/2` treguan vlerën përkatëse pas secilës ruajtje. Orët e udhëtimeve të tjera dhe vendet e lira mbetën të njëjta gjatë provës.

### Prova 3 · Refuzimi i ruajtjes

| Rasti | Rezultati i provës |
| --- | --- |
| Përdorues pa sesion | Serveri kërkoi hyrje. |
| Pasagjer, edhe kur ishte caktuar si pronar në të dhënat e provës | Serveri refuzoi ruajtjen. |
| Shofer jopronar ose formular me ID të ndryshuar në `1` apo `99` | Serveri refuzoi ruajtjen. |
| Pronar që dërgoi orën `25:00` | Serveri ktheu gabim validimi. |
| Formular i hapur para heqjes së rolit ose ndryshimit të pronarit | Serveri refuzoi ruajtjen me lejet e reja. |

Leximet nga databaza pas refuzimeve treguan të njëjtat orë dhe vende për të tri udhëtimet.

## Migrimi, konfigurimi dhe build-i

- [schema-java05.sql](aplikacioni/schema-java05.sql) u ekzekutua disa herë lokalisht. Të tri udhëtimet ruajtën fushat ekzistuese, pronësia e caktuar mbeti pas riekzekutimit dhe foreign key refuzoi caktimin e një profili që mungonte.
- Lista dhe ekrani **Në pritje** u hapën edhe pa konfigurim OAuth. Kontrolli i bundle-ve të shfletuesit nuk gjeti sekretet e provës.
- `git check-ignore` konfirmoi se Git përjashton `aplikacioni/.env.local` dhe rrugët e kontrolluara për skedarët e kredencialeve. `git ls-files` konfirmoi se asnjë skedar i gjurmuar nuk përputhet me rregullat e përjashtimit. [`.env.example`](aplikacioni/.env.example) përmban vetëm emrat e variablave me vlera bosh.
- Instalimi i NextAuth kaloi me `--strict-peer-deps` për Next.js `16.5.3` dhe React `19.3.1`. `npm run lint`, `npm run typecheck` dhe `npm run build` kaluan me Node.js `24.15.0`.

## Verifikimi manual me GitHub dhe Neon

Këto rezultate vijnë nga prova manuale e përdoruesit me llogarinë reale të GitHub dhe databazën e ushtrimit në Neon.

| Hapi | Rezultati i vëzhguar |
| --- | --- |
| Hyrja e parë me GitHub OAuth | Hyrja pati sukses dhe llogaria e re mori rolin **Pasagjer**. |
| Caktimi i rolit dhe pronësisë | Pas caktimit si **Shofer** dhe pronar i udhëtimit `2`, në `/panel` mund të redaktohej vetëm **Klina → AAB**. |
| Ndryshimi dhe rikthimi i orës | Ora ndryshoi nga `08:15` në `08:25`. Lista `/` dhe detajet `/udhetimi/2` shfaqën `08:25`. Më pas u rikthye ora fillestare `08:15`. |
| Dalja dhe hyrja përsëri | Pas daljes u hoqën kontrollet e redaktimit. Pas hyrjes përsëri, paneli shfaqi rolin **Shofer**. |

Refuzimi i ruajtjes për udhëtimin e një shoferi tjetër u verifikua në provat automatike. Prova manuale për atë rast mbetet e hapur.

## Ndihma nga AI

Codex ndihmoi me implementimin, migrimin dhe skriptin e përkohshëm që ekzekutoi provat e dokumentuara më sipër.
