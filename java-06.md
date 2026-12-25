# Java 6 · PWA dhe lista offline në AAB RideShare

Manifesti e paraqet RideShare si aplikacion `standalone` me dy ikonat PNG të ushtrimit. Service worker-i ruan `offline.html`, ikonat dhe kopjen e fundit të suksesshme të `GET /api/udhetimet`. Endpoint-i lexon gjashtë fushat publike të udhëtimit dhe kërkesa për kopjen bëhet pa kredenciale. [Materialet e Javës 6](https://arbenl.github.io/lendet/2026-2027/mobile/java-06/ushtrimet.html)

## Provat automatike në shfletues

Kontrollet u ekzekutuan në Microsoft Edge `159.0.4402.78` pa dritare, me viewport `375 × 812 px` dhe build-in e prodhimit në `localhost`. PostgreSQL në memorie (PGlite `0.6.4`) dha të dhënat e provës. Rrjeti u ndërpre nga mjetet e shfletuesit dhe nga një proxy lokal për të simuluar dështimin edhe te kërkesat e worker-it.

### Prova 1 · Manifesti dhe vizita online

`/manifest.webmanifest` ktheu emrin **RideShare AAB**, adresën e nisjes `/` dhe pamjen `standalone`. Shfletuesi lexoi ikonat `192 × 192` dhe `512 × 512` pa raportuar gabime instalueshmërie. Në vizitën e parë worker-i kontrolloi faqen, lista shfaqi tri udhëtime dhe shiriti tregoi kohën e sinkronizimit.

Detajet, kërkesa e simuluar, paneli, leximi i sesionit dhe një `POST` i autentifikimit u hapën ose u ekzekutuan online. Cache Storage përmbante vetëm katër adresat e lejuara, `/offline.html`, dy ikonat dhe `/api/udhetimet`. JSON-i i ruajtur përmbante vetëm gjashtë fushat publike. Kërkesat te paneli dhe sesioni dështuan offline.

### Prova 2 · Ringarkimi offline

Me lidhjen të ndërprerë, faqja raportoi **Pa internet**. Ringarkimi i `/` hapi dokumentin offline me tri karta, orën `08:15` për Klinën dhe kohën e pandryshuar të sinkronizimit. Butoni **Kërko vend** ishte i çaktivizuar dhe faqja e përcaktoi kopjen si vetëm për lexim. Në `375 px`, lista online dhe lexuesi offline nuk patën lëvizje horizontale dhe kontrollet e matura kishin lartësi prej të paktën `44 px`.

Një gabim i simuluar i databazës ktheu kopjen e fundit me të njëjtën kohë. Kur u hoq vetëm kopja JSON nga profili i provës, ringarkimi offline shfaqi **Ende nuk ka listë të ruajtur**, pa karta dhe pa kohë sinkronizimi.

### Prova 3 · Rikthimi i lidhjes

Gjatë ndërprerjes ora e Klinës u ndryshua në `08:25` në databazën e provës. Lexuesi offline vazhdoi të shfaqte `08:15`. Kur lidhja u rikthye, lexuesi dhe cache-i morën automatikisht `08:25` dhe një kohë të re sinkronizimi, pa shtypur **Rifresko listën**. U provua edhe lista Next.js e hapur që më parë. Pas rikthimit të `08:15` në databazën lokale dhe rilidhjes, ajo shfaqi orën e rikthyer pa ringarkim manual. Rilidhja rikrijoi kopjen edhe pas provës me cache bosh.

## Kontrollet teknike

`npm run lint`, `npm run typecheck` dhe `npm run build` kaluan. `git check-ignore` konfirmoi se `aplikacioni/.env.local` përjashtohet nga Git.

## Verifikimi manual në Microsoft Edge

Përdoruesi verifikoi manualisht rrjedhën në Edge.

1. Kur aplikacioni ishte online, u ngarkuan të tri udhëtimet.
2. Pas zgjedhjes së **Offline** te **Network** dhe ringarkimit të faqes, udhëtimet e ruajtura në cache mbetën të dukshme. Faqja shfaqi statusin offline dhe kohën e sinkronizimit të fundit. Butoni **Kërko vend** ishte i çaktivizuar.
3. Pas rikthimit të lidhjes, aplikacioni u kthye në gjendjen online.

Aplikacioni u instalua dhe u hap me sukses në një telefon fizik Android përmes adresës publike në Vercel.

## Ndihma nga AI

Codex ndihmoi me implementimin dhe me skriptin e përkohshëm që ekzekutoi provat në shfletues. Ikonat PNG janë nga materialet e kursit.
