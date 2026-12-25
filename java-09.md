# RideShare — Java 9

## Çfarë ndërtova

Te detajet e udhëtimit, butoni i preferimit mbush yllin dhe rrit numrin e preferimeve personale sapo klikohet. Gjatë ruajtjes shfaqet **Po ruhet…**. Serveri merr identitetin nga sesioni dhe e regjistron preferimin për çiftin përdorues–udhëtim në PostgreSQL. Pas një gabimi, ylli dhe numri kthehen te gjendja e fundit e konfirmuar dhe butoni ofron **Provo përsëri**. [Udhëzimet e Javës 9](https://arbenl.github.io/lendet/2026-2027/mobile/java-09/)

## Provat që bëra

Provat u ekzekutuan automatikisht në Microsoft Edge `159.0.4402.78`, në `375 px`, me build-in e prodhimit, PostgreSQL në memorie (PGlite `0.6.4`) dhe dy sesione nga një simulim lokal i GitHub OAuth.

### Prova 1: Ruajtja e suksesshme mbetet pas rifreskimit.

Skripti hapi detajet e udhëtimit `2` me numër fillestar `0` dhe klikoi **Ruaj udhëtimin**. Gjatë pritjes së përgjigjes, ylli u mbush, numri u bë `1` dhe doli treguesi **Po ruhet…**. Në atë çast tabela ende ishte bosh. Pas përgjigjes doli **I ruajtur**. Rifreskimi i detajeve shfaqi përsëri të njëjtin preferim me numër `1`.

### Prova 2: Gabimi i serverit nuk lë një sukses të rremë në ekran.

Në detajet e udhëtimit `1`, ruajtja e dytë e rriti përkohësisht numrin nga `1` në `2`. Një gabim i simuluar para commit-it e anuloi transaksionin. Ylli u zbraz, numri u kthye në `1` dhe u shfaq **Provo përsëri**. Leximi i databazës ktheu vetëm preferimin e mëparshëm. Klikimi i riprovimit e ruajti udhëtimin dhe numri arriti në `2`.

### Prova 3: Klikimet e përsëritura nuk krijojnë kopje.

Shtatë klikime të përsëritura gjatë pritjes nuk nisën kërkesa të tjera. Në një provë shtesë, databaza e ruajti preferimin, ndërsa përgjigjja e simuluar dështoi pas commit-it. Riprovimi për të njëjtin udhëtim mbajti një rresht për çiftin përdorues–udhëtim. Një `INSERT` i dytë drejtpërdrejt në databazën lokale u refuzua me kodin `23505`.

Llogaria e dytë pa zero preferime. Pasi u hoq sesioni i saj, klikimi nga faqja e hapur kërkoi hyrje dhe nuk arriti te shkrimi në databazë. Cache Storage përmbante vetëm listën publike, faqen offline dhe dy ikonat. Ringarkimi offline shfaqi tri udhëtimet publike.

### Verifikimi manual në Edge

Përdoruesi provoi butonin **Ruaj udhëtimin** në Microsoft Edge dhe konfirmoi se udhëtimi u ruajt me sukses te të preferuarat.

### Rikontrolli automatik i çelësave React

Te detajet e udhëtimit, `Preferimi` dhe `Vendtakimi` tani përdorin çelësa të dallueshëm dhe të qëndrueshëm me prefikset `preferimi:` dhe `vendtakimi:` të ndjekura nga ID-ja e udhëtimit. Prova automatike në Edge me Next.js në modalitet zhvillimi e riprodhoi paralajmërimin para korrigjimit dhe verifikoi se u zhduk pas tij. Preferimi u ruajt pas rifreskimit dhe konfirmimi manual i vendtakimit funksionoi.

## Ku gjendet puna

- [Butoni i preferimit](aplikacioni/src/components/Preferimi.tsx) përdoret te [detajet e udhëtimit](aplikacioni/src/app/udhetimi/%5Bid%5D/page.tsx).
- [Veprimi në server](aplikacioni/src/app/udhetimi/%5Bid%5D/actions.ts) verifikon sesionin. [Moduli i databazës](aplikacioni/src/lib/preferimet.ts) ruan preferimin dhe lexon gjendjen e tij në të njëjtin transaksion.
- [Migrimi](aplikacioni/schema-java09.sql) u ekzekutua disa herë lokalisht dhe ruajti udhëtimet e preferimet ekzistuese. Hapat e konfigurimit janë në [README](README.md).

Pas korrigjimit, `npm run lint`, `npm run typecheck` dhe `npm run build` kaluan. Kontrolli me tabelën e preferimeve të padisponueshme shfaqi mesazhin përkatës dhe detajet mbetën të përdorshme bashkë me vendtakimin dhe kërkesën e simuluar.

## Çfarë mbetet për përmirësim

Funksionaliteti i preferimeve u provua edhe manualisht në Microsoft Edge me databazën Neon. Prova e veçantë me koleg mbetet për t'u kryer.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)

Codex ndihmoi me implementimin, migrimin, korrigjimin e çelësave dhe provat automatike lokale. Rezultatin e provës manuale në Edge e raportoi përdoruesi.
