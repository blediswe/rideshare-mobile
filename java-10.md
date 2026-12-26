# RideShare — Java 10

## Çfarë ndërtova

Butoni **Kërko vend** tani hap një kërkesë që pasagjeri mund ta dërgojë në PostgreSQL. Shoferi pronar mund ta pranojë ose refuzojë në `/panel`. Vetëm pranimi ul vendet dhe të dyja ndryshimet ruhen në të njëjtin transaksion. Të dy ekranet rilexojnë gjendjen çdo 5 sekonda dhe menjëherë pas rilidhjes. [Ushtrimet e Javës 10](https://arbenl.github.io/lendet/2026-2027/mobile/java-10/ushtrimet.html)

## Përgatitja e provës

Provat u automatizuan në Edge headless në 375 px me dy sesione të izoluara, pasagjer dhe shofer pronar. U përdorën PostgreSQL lokal përmes PGlite, përgjigje të simuluara nga GitHub OAuth dhe udhëtimet fiktive `week10-accept` e `week10-reject` me nga 2 vende. Migrimi u ekzekutua dy herë lokalisht dhe tri udhëtimet fillestare mbetën të pandryshuara.

## Provat e automatizuara

### 1. Kërkesa mbërrin te shoferi

Pas dërgimit, pritej statusi **Në pritje** me 2 vende. Shoferi e pa kërkesën pas rreth 5 sekondash pa rifreskim manual. PostgreSQL ktheu `pending` me 2 vende dhe rifreskimi i faqes së pasagjerit e ruajti statusin. Dy ridërgime lanë vetëm një rresht.

### 2. Pranimi përditëson të dy ekranet

Shoferi shtypi **Prano**. Të dy ekranet treguan **Pranuar** dhe 1 vend pas rreth 4,9 sekondash. Dy përsëritje të pranimit morën HTTP `409` dhe vendet mbetën 1. Në `week10-last`, dy kërkesa konkurruan për vendin e fundit. Vetëm një u pranua, tjetra mbeti në pritje dhe vendet mbetën 0. Një kërkesë e re për udhëtimin fillestar pa vende mori `409`.

### 3. Ndërprerja dhe rilidhja

Për `week10-reject`, sesioni i pasagjerit kaloi offline në Edge dhe ruajti pamjen e fundit me statusin **Në pritje** dhe 2 vende pranë njoftimit offline. Shoferi e refuzoi ndërkohë. Pas rilidhjes, Edge shfaqi **Refuzuar** pas rreth 0,15 sekondash, hoqi njoftimin offline dhe tregoi ende 2 vende.

### Autorizimi dhe kontrollet

Pa sesion, API-ja ktheu `401`. Pasagjeri që provoi të merrte vendim dhe shoferi që provoi të vendoste për udhëtim të huaj morën `403`. Shoferi jopronar nuk pa kërkesat e udhëtimit dhe një pasagjer tjetër nuk pa statusin e kërkesës së parë. Leximet personale kthyen `Cache-Control: private, no-store`. Detajet në Edge shfaqën ende preferimet dhe kontrollin e vendtakimit. `npm run lint`, `npm run typecheck` dhe `npm run build` kaluan.

## Rezultatet manuale

- Kërkesa për **Klinë → AAB** u pranua dhe mbetën **0 vende të lira**.
- Kërkesa e provës u refuzua. Numri i vendeve të lira mbeti i njëjtë.
- Kërkesa për **Prishtinë → AAB** mbeti **Në pritje** sepse shoferi nuk ishte pronari i udhëtimit.

## Ku gjendet puna

- [schema-java10.sql](aplikacioni/schema-java10.sql) krijon `kerkesat`, kufizimin e unikësisë dhe funksionet për dërgim e vendim.
- [API e kërkesave](aplikacioni/src/app/api/kerkesat/route.ts) lexon gjendjen dhe merr identitetin nga sesioni. [Polling](aplikacioni/src/components/useKerkesat.ts) përdoret në ekranin e pasagjerit dhe panelin e shoferit.

## Prova me kolegun dhe puna e mbetur

Në versionin publik të RideShare, pasagjeri dërgoi një kërkesë dhe pa statusin Në pritje. Kërkesa u shfaq në panelin e shoferit pas rifreskimit manual. Për të përmirësuar përditësimin, u shtua rileximi pas rikthimit të fokusit dhe një njoftim vizual për kërkesat e reja. Korrigjimi kaloi provat automatike në Edge. Rikontrolli manual i korrigjimit në versionin publik mbetet për t'u kryer.

## Ndihma nga AI

Codex ndihmoi me implementimin, migrimin, testet e automatizuara dhe përmbledhjen e rezultateve. Provat e automatizuara u ekzekutuan lokalisht.

## Pas dorëzimit të parë

Linku i Issue-t dhe përgjigjja e kontrolluesit mbeten për t’u shtuar pas dorëzimit.
