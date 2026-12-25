# RideShare — Java 13 · Auditimi mobile

## Pika e nisjes

Auditova listën publike në `http://127.0.0.1:3413/` me tri udhëtimet fiktive. Të gjashta provat përdorën `next build` dhe `next start`, Lighthouse 13.0.1 në Edge 159, Navigation · Mobile · Performance në 375 × 812 px dhe profil të ri me cache të ftohtë. Lighthouse simuloi RTT 150 ms, 1 638,4 kbps dhe CPU 4×. Nuk kërkohej hyrje.

Në dy matje fillestare, Lighthouse regjistroi zhvendosjen e listës me kartat dhe butonat kur paneli i sinkronizimit ndryshoi lartësi. Hipoteza ishte se vendosja e lidhjes **Lista offline** në një rresht të veçantë që në renderimin fillestar do ta stabilizonte listën. [Ushtrimet e Javës 13](https://arbenl.github.io/lendet/2026-2027/mobile/java-13/ushtrimet.html)

## Matjet

| Versioni | Baza Git | Metrika | Matja 1 | Matja 2 | Matja 3 | Mediana |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| Para | `88feee1` | CLS | 0,0000 | 0,2057 | 0,2057 | 0,2057 |
| Pas | `88feee1` + ndryshimi lokal | CLS | 0,0000 | 0,0000 | 0,0000 | 0,0000 |

## Ndryshimi dhe pamja

Në [globals.css](aplikacioni/src/app/globals.css), paneli i sinkronizimit përdor kolonë në ekranet deri në `27rem`. Ora e sinkronizimit dhe lidhja offline shfaqen në të njëjtën renditje para dhe pas leximit. Lista u shfaq pa zhvendosje të regjistruar në të tri matjet pas ndryshimit. LCP luhatej në të dy grupet, me medianë dytësore 2,014 s para dhe 1,644 s pas. [Të dhënat e gjashtë auditimeve](evidence/java-13-lighthouse.json)

## Lista, detajet dhe regresioni i rezervimit

Prova automatike në Edge në 375 px hapi listën e plotë dhe zgjodhi `week13-regression` nga karta e saj. Detajet dhe kërkesa u hapën pa tejkalim horizontal në listë. Me dy sesione dhe PostgreSQL 18.7 lokal, K-1 ishte **Në pritje** me 1 vend. Kur pronari e pranoi, të dy ekranet treguan **Pranuar** me 0 vende dhe rifreskimi ruajti gjendjen. Pranimi i përsëritur ktheu `409`. U ruajt një njoftim dhe një pasagjer tjetër nuk pa kërkesën apo njoftimin privat.

## Dorëzimi

Provat manuale në telefon dhe me koleg, SHA-ja e deploy-it dhe linku i Issue-t mbeten në pritje.
