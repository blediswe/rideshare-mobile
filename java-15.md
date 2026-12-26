# RideShare — Java 15 · Demoja dhe mbrojtja

## Çfarë përgatita

Demoja shpjegon si një student gjen një vend për në AAB dhe si shoferi pronar jep vendimin. Skenari përdor një udhëtim fiktiv me një vend. Rasti i vështirë është një kërkesë e dytë kur vendi i fundit është zënë. [Udhëzimi i Javës 15](https://arbenl.github.io/lendet/2026-2027/mobile/java-15/)

## Prova 1 · Rrjedha e demos

1. **Fillimi.** Në sesionin e pasagjerit hap listën, zgjedh udhëtimin dhe hap detajet me orën, vendet dhe pikën e takimit.
2. **Veprimi.** Dërgo kërkesën. Trego statusin **Në pritje** dhe 1 vend. Në sesionin e shoferit pronar, hape `/panel` dhe shtyp **Prano**.
3. **Rezultati.** Pas rileximit, të dy ekranet duhet të tregojnë **Pranuar** dhe 0 vende. Pasagjeri hap njoftimin, sheh kërkesën e saktë dhe numri i palexuar ulet.
4. **Rasti i vështirë.** Përdor një kërkesë të dytë që ishte në pritje para pranimit. Pranimi i saj duhet të kthejë `409` dhe vendet të mbeten 0. Trego rezultatin nga testi lokal.

Provat e automatizuara për rrjedhën gjenden te [Java 11](java-11.md), [Java 12](java-12.md), [Java 13](java-13.md) dhe [Java 14](java-14.md).

### Rezultatet manuale

- Kërkesa për **Klinë → AAB** u pranua dhe mbetën **0 vende të lira**.
- Kërkesa e provës u refuzua. Numri i vendeve të lira mbeti i njëjtë.
- Numëruesi i njoftimeve të pasagjerit tregoi **2 të palexuara**.
- Kërkesa për **Prishtinë → AAB** mbeti **Në pritje** sepse shoferi nuk ishte pronari i udhëtimit.

Prova e demos me koleg dhe në telefon mbetet në pritje.

## Prova 2 · Plani i mbrojtjes gojore

| Koha | Çfarë të shpjegoj |
| --- | --- |
| 30 sekonda | Problemi, pasagjeri, shoferi dhe pse kërkohet një vend për në AAB. |
| 60 sekonda | Rrjedha e dy sesioneve dhe njoftimi personal. |
| 60 sekonda | Identiteti nga sesioni dhe kontrolli i rolit e pronësisë në server. Bllokimi i rreshtit, kontrolli i kapacitetit dhe trigger-i ruajnë statusin, vendet dhe njoftimin në një transaksion. |
| 30 sekonda | Polling-u çdo 5 sekonda i mban ekranet në hap dhe rilexon pas rilidhjes. Service worker-i ruan vetëm të dhëna publike për lexim offline. |
| 30 sekonda | Shpjego ndryshimin e matur në Javën 13 dhe si dy testet e Javës 14 zbuluan defektin e qëllimshëm. Trego kontributin personal dhe pjesën ku ndihmoi AI. |

Mbrojtja gojore dhe verifikimi i shpjegimit me koleg mbeten në pritje.

## Prova 3 · Demoja publike dhe kufizimet

Faqja publike u hap me HTTP `200`. SHA-ja e deploy-it, prova në telefon dhe rrjedha me dy llogari në versionin publik mbeten në pritje. Rezervimet kërkojnë lidhje. Polling-u ka vonesë deri te leximi i radhës dhe offline mbështetet lista publike. [Demoja publike](https://ridesharemobile.vercel.app)

## Ku gjendet puna

[README](README.md) për nisjen, [API-ja e kërkesave](aplikacioni/src/app/api/kerkesat/route.ts) për autorizimin, [skema e kërkesave](aplikacioni/schema-java10.sql) dhe [skema e njoftimeve](aplikacioni/schema-java11.sql) për transaksionin, si dhe [testet](aplikacioni/tests/pranim.test.mjs) për tre vendimet kryesore.

## Përmirësimi i radhës

Krahaso SHA-në e vendosur në Vercel me SHA-në që kalon CI dhe përsërit demonstrimin me dy sesione në telefon. Mat vonesën e polling-ut në rrjet celular.

## Ndihma nga AI

Codex ndihmoi me testet, auditimin lokal dhe përgatitjen e raportit e të planit të mbrojtjes. Verifikimi personal i prezantimit mbetet për t’u bërë.
