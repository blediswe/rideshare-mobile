# RideShare — Java 14 · Testimi dhe CI

## Çfarë shtova

Shtova tri prova të përsëritshme që thërrasin drejtpërdrejt route handlers dhe rilexojnë gjendjen nga PostgreSQL përmes PGlite. Testet përdorin sesione fiktive dhe skemat reale. Workflow-i i GitHub Actions ekzekuton `npm ci`, `npm test`, `lint`, `typecheck` dhe `build` në Node.js 24. [Ushtrimet e Javës 14](https://arbenl.github.io/lendet/2026-2027/mobile/java-14/ushtrimet.html)

## Prova 1 · Testet e automatizuara dhe ndërtimi

Ekzekutova `npm test` nga `aplikacioni/` për [pranim.test.mjs](aplikacioni/tests/pranim.test.mjs). Baza Git ishte `88feee1` me ndryshimet lokale të Javëve 13–14.

| Rasti | Veprimi dhe pritshmëria | Rezultati real pas rileximit |
| --- | --- | --- |
| Pranim i vlefshëm | Pronari pranon kërkesën për vendin e vetëm | `200`, **Pranuar**, 0 vende dhe një njoftim. Pranimi i përsëritur ktheu `409`. |
| Vendi i zënë | Pronari pranon të parën dhe provon kërkesën e dytë | `409`, kërkesa e dytë **Në pritje**, 0 vende. |
| Shoferi jopronar | Shoferi i U9 provon të pranojë për U7 | `403`, **Në pritje**, 1 vend. |

Në një kopje të izoluar zëvendësova `SET vende = vende - 1` me `SET vende = vende`. Testi i parë gjeti 1 vend në vend të 0 dhe i dyti mori `200` në vend të `409`. I treti kaloi. Pas rikthimit të SQL-së, tri testet, `lint`, `typecheck` dhe `build` kaluan. Instalimi i pastër u krye në kopjen e izoluar pas një bllokimi të një skedari Next.js në Windows. [Workflow-i](.github/workflows/kontrolli.yml)

## Prova 2 · Demoja publike

GitHub Actions ekzekutoi me sukses instalimin e paketave, testet automatike, lint, typecheck dhe build.

Commit-i i verifikuar: `9931c87a1e4c05c503ce9b42a7bcaa46f2064284`.

Ekzekutimi i GitHub Actions kishte ID `51862753838`.

Kontrolli i Vercel për të njëjtin commit rezultoi i suksesshëm.

## Rezultatet manuale

| Rasti | Rezultati i vëzhguar |
| --- | --- |
| Kërkesa për **Klinë → AAB** | **Pranuar**, me **0 vende të lira**. |
| Refuzimi i kërkesës së provës | **Refuzuar**, me numrin e vendeve të pandryshuar. |
| Njoftimet e pasagjerit | Numëruesi tregoi **2 të palexuara**. |
| Kërkesa për **Prishtinë → AAB** | Mbeti **Në pritje** sepse shoferi nuk ishte pronari i udhëtimit. |

## Prova 3 · Nisja dhe testimi

[README](README.md#testet-dhe-build-i) përmban dosjen e projektit, komandat dhe konfigurimin. `npm test` përdor databazë në memorie dhe sesione të kontrolluara nga testi.

## Kufizimet

Suita e CI kontrollon API-në dhe shkrimet në databazën e provës. Ekzekutimi në GitHub Actions dhe kontrolli i Vercel kaluan me sukses. OAuth i vërtetë dhe provat manuale verifikohen veçmas.

## Ndihma nga AI

Codex ndihmoi me testet, workflow-in, provën e defektit dhe dokumentimin e rezultateve lokale.
