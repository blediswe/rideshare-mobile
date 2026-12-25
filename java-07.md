# RideShare · Java 7

## Rasti im
GitHub: blediswe
Kodi: P7-137
Skenari i zgjedhur (numri dhe titulli, nga Rastet 1–5): 3 — Klikim apo rezervim
ID i udhëtimit në projektin tim: p7-137
Të dhënat fiktive të rastit: Mitrovicë → AAB, 09:25, 3 vende. Ora për provën e re: 09:30. Rasti kufitar: 0 vende.

## Parashikimi

**Formulimi i ruajtur në versionin Para**

Epo, numri i vendeve të lira ulet me një dhe statusi i kërkesës mbetet në pritje derisa shoferi ta konfirmojë.

**Formulimi im në draft**

Statusi i kërkesës mbetet në pritje derisa shoferi ta konfirmojë. Pasi të konfirmohet, numri i vendeve të lira ulet me një.

## Dy probleme

1. Kur hapa detajet e udhëtimit, etiketa **Kërko vend** nuk tregonte se veprimi ishte simulim. Kjo u bë e qartë vetëm pasi hapa ekranin e kërkesës.
2. Pas hapjes së ekranit **Në pritje**, pashë rrugën dhe statusin. Ora e nisjes mungonte. Rikontrolli e konfirmoi mungesën si me `09:25`, ashtu edhe me `09:30`.

## Korrigjimi
Skedari: aplikacioni/src/app/udhetimi/[id]/page.tsx

Skedari shfaq detajet e udhëtimit dhe veprimin për kërkesën demonstruese. E ndryshova manualisht etiketën **Kërko vend** në **Kërko vend (simulim)** që pasagjeri ta kuptojë veprimin para klikimit. Shfaqja e orës në ekranin **Në pritje** mbetet për t’u korrigjuar.

## Versionet
Para: https://github.com/blediswe/rideshare-mobile/commit/ba8695fe67d4ae00f12edb1f840dc9bd00efeaa6
Pas: https://github.com/blediswe/rideshare-mobile/commit/ee977c1c34af534fb2ed0f0103411e7164a81a46

## Provat që bëra

Rikontrollet u ekzekutuan automatikisht në Microsoft Edge me viewport `375 px`, kundër build-it të prodhimit të lidhur me databazën e ushtrimit në Neon.

### Prova 1
Hapat: U hap karta `p7-137` nga lista, u kontrolluan detajet me orën `09:25` dhe 3 vende, pastaj u klikua **Kërko vend (simulim)**. Pas hapjes së kërkesës, rreshti u lexua sërish nga Neon.
Pritshmëria: Etiketa ta tregojë simulimin para klikimit. Faqja pasuese të shfaqë statusin **Në pritje** për të njëjtin udhëtim dhe të ruajë 3 vendet.
Vëzhgimi: Etiketa dhe rruga përputheshin me pritshmërinë. Faqja shfaqi **Në pritje** dhe mesazhin **Simulim. Asnjë kërkesë nuk është dërguar.** Në Neon mbetën 3 vende.

Parashikimi im përfshinte konfirmimin nga shoferi dhe uljen e vendeve me një. Këtu klikimi hap një faqe që vetëm lexon udhëtimin dhe shfaq statusin demonstrues. Asnjë kërkesë nuk ruhet për konfirmim, prandaj numri i vendeve mbetet i njëjtë.

### Prova 2
Hapat: Ora e `p7-137` u ndryshua në Neon nga `09:25` në `09:30`. U rihapën lista, detajet dhe kërkesa demonstruese.
Pritshmëria: Lista dhe detajet të shfaqin `09:30` për të njëjtin udhëtim me 3 vende.
Vëzhgimi: Ora `09:30` dhe 3 vendet u verifikuan në listë, te detajet dhe në Neon. Në ekranin **Në pritje**, ora vazhdoi të mungonte.

### Prova 3
Hapat: Te `p7-137` u vendosën `0` vende duke ruajtur orën `09:30`. U hapën lista dhe detajet. U provua edhe adresa `/udhetimi/p7-137/kerkesa` drejtpërdrejt.
Pritshmëria: Lista dhe detajet të shfaqin zero vende, butoni i kërkesës të jetë i çaktivizuar dhe adresa e kërkesës të ridrejtojë te detajet.
Vëzhgimi: Lista dhe detajet shfaqën `0` vende. Butoni **Nuk ka vende të lira** ishte i çaktivizuar dhe lidhja për kërkesën nuk u shfaq. Adresa e drejtpërdrejtë ktheu HTTP `307` te detajet.

## Ndryshimi i ri

Hyrja kufitare `0` vende u verifikua në rikontrollin teknik të Provës 3. Demonstrimi i ndryshimit të hyrjes me një koleg mbetet për t’u kryer.

## Kontrollet teknike

Kaluan `npm run lint`, `npm run typecheck` dhe `npm run build`. Pas provave u fshi vetëm rreshti `p7-137`. Detajet e tij kthyen HTTP `404`. Krahasimi para dhe pas provoi se të gjitha fushat e udhëtimeve origjinale me ID `1`, `2` dhe `3` mbetën të pandryshuara.

## Ndihma nga AI

Parashikimin e shkrova vetë në anglisht. Codex e përktheu në shqip dhe plotësoi të dhënat e rastit në shabllon. Korrigjimin e etiketës e bëra vetë. Codex përsëriti provat në Edge, verifikoi ndryshimet dhe pastrimin në Neon, dhe ndihmoi me dokumentimin e rezultateve.
