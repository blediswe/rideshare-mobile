# PRD · AAB RideShare Mobile

**Milestone 01** · Draft i MVP-së për javët 1–2

## 1. Problemi dhe rolet

Një student që kërkon udhëtim drejt AAB-së duhet të gjejë një nisje që i përshtatet dhe të dijë nëse shoferi ia ka konfirmuar vendin.

| Roli | Përgjegjësia në MVP |
| --- | --- |
| Pasagjeri | Shfleton udhëtimet, hap detajet, kërkon një vend dhe kontrollon statusin e kërkesës së vet. |
| Shoferi | Ofron vende në një udhëtim drejt AAB-së. Shqyrton dhe pranon kërkesat për udhëtimet e veta kur ka vend të lirë. Për skicën fillestare, oferta e shoferit është pjesë e skenarit demonstrues. |

## 2. Evidenca për t’u mbledhur

1. Hipoteza për pasagjerin: studenti kërkon transport duke komunikuar me kolegët dhe duke krahasuar oraret e nisjes.
2. Hipoteza për shoferin: shoferi informon kolegët për vendet e lira dhe konfirmon individualisht kërkesat.
3. Hipoteza për konfirmimin: pasagjeri ka nevojë për një status të qartë që dallon kërkesën në pritje nga rezervimi i pranuar.

Këto hipoteza nuk janë verifikuar ende përmes tri intervistave të dokumentuara.
## 3. Hipoteza e vlerës

Nëse RideShare tregon nisjen, orën dhe vendet e lira në listë dhe e shfaq qartë statusin e kërkesës, pasagjeri mund të zgjedhë një udhëtim të përshtatshëm dhe të kuptojë kur e ka të konfirmuar vendin.

## 4. Rrjedhat e përdoruesve

- **Pasagjeri** · Hap listën → zgjedh udhëtimin → kontrollon detajet → kërkon një vend → sheh statusin **Në pritje**. Kur shoferi e pranon kërkesën, statusi bëhet **E konfirmuar**.
- **Shoferi** · Hap një kërkesë për udhëtimin e vet → kontrollon vendet e lira → pranon kërkesën kur ka vend. Pranimi konfirmon një vend dhe ul numrin e vendeve të lira me një.

## 5. Kufijtë e MVP-së

1. **Lista e udhëtimeve** shfaq nisjen, destinacionin, datën, orën dhe vendet e lira për secilin udhëtim.
2. **Detajet e udhëtimit** shfaqin ofertën e zgjedhur, shoferin dhe pikën e takimit, si dhe mundësinë për të kërkuar një vend.
3. **Kërkesa për një vend** nis me statusin **Në pritje**. Pasagjeri mund ta kontrollojë statusin dhe shoferi i udhëtimit mund ta konfirmojë kërkesën.

**Jashtë MVP-së fillestare** · Pagesat online, hartat dhe GPS-i në kohë reale, chat-i, push notifications dhe publikimi i udhëtimeve nga një ekran i posaçëm për shoferin.

## 6. Kriteret e pranimit

| ID | Kushti dhe rezultati i pritur |
| --- | --- |
| AC-01 | Kur lista përmban një udhëtim, karta tregon nisjen, destinacionin, datën, orën dhe numrin e vendeve të lira. |
| AC-02 | Kur pasagjeri zgjedh një kartë, detajet i përkasin udhëtimit të zgjedhur dhe tregojnë pikën e takimit, shoferin dhe vendet e lira. |
| AC-03 | Kur pasagjeri kërkon një vend në një udhëtim me vende të lira, ekrani i kërkesës shfaq **Në pritje**. Numri i vendeve mbetet i njëjtë deri në konfirmim. |
| AC-04 | Kur nuk ka vende të lira, detajet shfaqin **Nuk ka vende të lira**, butoni i kërkesës është i çaktivizuar dhe nuk krijohet kërkesë. |
| AC-05 | Kur shoferi i udhëtimit pranon një kërkesë në pritje dhe ka vend të lirë, statusi bëhet **E konfirmuar** dhe vendet e lira pakësohen me një. Vetëm shoferi i atij udhëtimi mund ta konfirmojë kërkesën. |

## 7. Modeli konceptual i të dhënave

| Entiteti | Të dhënat minimale |
| --- | --- |
| Përdoruesi | Identifikuesi, emri dhe roli. |
| Udhëtimi | Identifikuesi, shoferi, nisja, destinacioni, pika e takimit, data, ora dhe vendet e lira. |
| Kërkesa | Identifikuesi, udhëtimi, pasagjeri dhe statusi `pending` ose `confirmed`. Çdo kërkesë vlen për një vend. |

## 8. Rreziku dhe prova e planifikuar

Rreziku kryesor është që pasagjeri ta interpretojë **Në pritje** si konfirmim të vendit. Gjatë provës me skicën, pasagjeri do të shpjegojë çfarë pret të ndodhë pasi dërgon kërkesën. [Plani i provës në Javën 2](java-02.md)
