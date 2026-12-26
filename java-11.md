# RideShare — Java 11 · Njoftimet personale

## Ndryshimi nga Java 10

Pranimi dhe refuzimi krijojnë nga një njoftim për pasagjerin e kërkesës. Ripërdora polling-un 5-sekondësh dhe rifreskimin pas rilidhjes. Menuja **Njoftimet** tregon historinë dhe numrin e palexuar. Leximi i parë ngarkon historinë në heshtje, ndërsa çdo ID e re dhe e palexuar shfaq një toast gjatë sesionit të hapur. [Ushtrimet e Javës 11](https://arbenl.github.io/lendet/2026-2027/mobile/java-11/ushtrimet.html)

## Provat e automatizuara

Provat u automatizuan në dy sesione të izoluara në Edge headless në 375 px, me OAuth të simuluar dhe PostgreSQL 18.7 lokal. U përdorën udhëtimet fiktive `week11-accept` dhe `week11-reject`, secili me 2 vende.

### Prova 1 · Njoftimi pas vendimit

Shoferi pranoi K-1 në `week11-accept`. Pasagjeri pa N-1, një toast dhe numrin 1 pa Refresh. PostgreSQL ruajti një njoftim të palexuar, statusin `accepted` dhe 1 vend të lirë. Përsëritjet e vendimit kthyen `409` dhe lanë vetëm N-1. Sesionet e llogarive të tjera morën listë bosh dhe nuk mundën ta hapnin N-1 ose kërkesën e saktë të dikujt tjetër.

### Prova 2 · Hapja dhe leximi

Një dështim i detyruar në PostgreSQL e la N-1 të palexuar me numrin 1 dhe shfaqi gabimin. Pas riprovimit u hap `week11-accept/kerkesa?kerkesa=1` me statusin **Pranuar** dhe numri kaloi në 0. Rifreskimi ruajti N-1 në histori si të lexuar, pa toast të ri. Hapja e përsëritur ruajti kohën e parë të leximit.

### Prova 3 · Rilidhja

Shoferi refuzoi K-2 në `week11-reject` ndërsa vetëm sesioni i pasagjerit ishte offline. Pas rilidhjes, pasagjeri pa N-2 dhe numrin 1. Dy lexime periodike të tjera lanë vetëm një N-2 dhe një toast për të. Mbetën 2 vende. API-ja ktheu `Cache-Control: private, no-store` dhe Cache Storage nuk kishte hyrje për njoftimet ose kërkesat.

## Rezultati manual

Numëruesi i njoftimeve në sesionin e pasagjerit tregoi **2 të palexuara**. Në provat manuale, kërkesa për **Klinë → AAB** u pranua dhe kërkesa e provës u refuzua.

## Prova me kolegun

Prova manuale me koleg mbetet në pritje.

## Kodi dhe puna e mbetur

[Migrimi](aplikacioni/schema-java11.sql) krijon tabelën dhe trigger-in. [API-ja](aplikacioni/src/app/api/njoftimet/route.ts) përdor sesionin për lexim dhe shënim si të lexuar. [Menuja](aplikacioni/src/components/Njoftimet.tsx) përdor [polling-un e përbashkët](aplikacioni/src/components/useLeximiPeriodik.ts). Migrimi krijon njoftime për vendimet e reja.

## Zgjerimet

Refuzimi u provua bashkë me rilidhjen. Web Push mbetet zgjerim opsional.

## Ndihma nga AI

Codex ndihmoi me implementimin, përshtatjen e provave të Javës 10 dhe dokumentimin e ekzekutimit lokal.

## Pas dorëzimit

Linku i Issue-t dhe përgjigjja e kontrolluesit mbeten për t’u shtuar pas dorëzimit.
