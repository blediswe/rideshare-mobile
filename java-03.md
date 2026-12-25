# Java 3 · AAB RideShare Mobile

## Çfarë u ndërtua

Projekti Next.js me TypeScript, App Router dhe ESLint është në `aplikacioni/`. Faqja `/` shfaq tri karta `KartaUdhetimi` me të dhëna fiktive nga `src/lib/udhetimet.ts`. Detajet dhe simulimi përdorin të njëjtin burim të dhënash dhe identifikuesin e udhëtimit nga URL-ja.

Ndërfaqja ndjek [skicën e Javës 2](skica.png) për rendin e ekraneve dhe veprimet. Për kartën e Klinës u përdor ora `08:15` nga [materialet e ushtrimit të Javës 3](https://arbenl.github.io/lendet/2026-2027/mobile/java-03/prezantimi-ushtrimeve.html).

## Prova 1 · Lista në viewport celular

Build-i i prodhimit u hap në Microsoft Edge 159 pa dritare, me viewport të emuluar `375 × 812 px`. U shfaqën tri karta në rendin Prishtinë, Klina dhe Pejë, të gjitha drejt AAB-së. Gjerësia e përmbajtjes ishte `375 px`, pa lëvizje horizontale. Secila lidhje **Shiko detajet** mati `309 × 44 px`.

## Prova 2 · Detajet, zero vende dhe ID e panjohur

Prekja e kartës së dytë hapi `/udhetimi/2` dhe tregoi Drenin, orën `08:15`, vendtakimin **Te stacioni kryesor** dhe një vend të lirë. Karta e Pejës hapi `/udhetimi/3`, ku butoni **Nuk ka vende të lira** ishte i çaktivizuar. Adresa e drejtpërdrejtë `/udhetimi/3/kerkesa` ridrejtoi te detajet me HTTP `307`. Si `/udhetimi/99`, ashtu edhe `/udhetimi/99/kerkesa` kthyen HTTP `404`, shfaqën **Udhëtimi nuk u gjet** dhe lejuan kthimin te lista.

## Prova 3 · Simulimi dhe kthimi te lista

Nga detajet e Klinës, **Kërko vend** hapi `/udhetimi/2/kerkesa`. Ekrani ruajti rrugën **Klina → AAB**, shfaqi **Në pritje** dhe e shënoi veprimin si simulim. Lidhja **Kthehu te lista** hapi sërish `/`. E njëjta rrjedhë ruajti edhe përzgjedhjen **Prishtinë → AAB**. Detajet, simulimi dhe faqet `404` u matën pa lëvizje horizontale. Të gjitha kontrollet e matura kishin të paktën `44 × 44 px`.

Provat e navigimit dhe matjet u kryen automatikisht në shfletues. Prova në telefon fizik me koleg mbetet për t’u kryer.

## Kontrollet teknike

U përdorën Node.js `24.15.0`, npm `11.12.1` dhe Next.js `16.5.3`.

| Komanda | Rezultati |
| --- | --- |
| `npm run lint` | Kaloi pa gabime ose paralajmërime nga lint-i. |
| `npm run typecheck` | Kaloi pas gjenerimit të tipeve të rrugëve. |
| `npm run build` | Kaloi. Lista u gjenerua statikisht dhe të dyja rrugët me `[id]` u ndërtuan si dinamike. |

ESLint 9 u përdor për përputhshmëri me shtojcat e konfigurimit të Next.js. Gjatë instalimit npm shfaqi paralajmërimin se kjo degë e ESLint nuk mbështetet më.

## Ndihma nga AI

Codex ndihmoi me konfigurimin e Next.js, implementimin nga skica dhe kontrollet automatike. Skripti i përkohshëm nisi build-in e prodhimit, ndoqi lidhjet me prekje të emuluara dhe mati gjerësinë e faqeve dhe të kontrolleve. Rezultatet më sipër vijnë nga ai ekzekutim.
