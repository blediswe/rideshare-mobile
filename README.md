# AAB RideShare Mobile

RideShare është projekti i ushtrimeve të lëndës **Programimi për Pajisje Mobile**, Kolegji AAB, 2026/2027. PWA-ja e planifikuar u mundëson studentëve të gjejnë udhëtime drejt AAB-së dhe të kërkojnë një vend nga një shofer që ofron vende të lira. Milestone 01 përmban dokumentacionin e javëve 1–2.

## Rrjedha e MVP-së

1. Pasagjeri hap **listën e udhëtimeve** dhe krahason nisjen, orën dhe vendet e lira.
2. Te **detajet e udhëtimit**, pasagjeri kontrollon pikën e takimit dhe zgjedh **Kërko një vend** kur ka vende të lira.
3. Ekrani **Kërkesa në pritje** i tregon pasagjerit se kërkesa është dërguar. Statusi ndryshon në **E konfirmuar** pasi shoferi i udhëtimit e pranon.

Pagesat, hartat në kohë reale dhe chat-i janë jashtë MVP-së.

## Nisja lokale · Java 4

Përdor Node.js 20.9 ose më të ri dhe npm.

1. Në Neon Console zgjidh projektin dhe degën e zhvillimit ku ke leje të punosh. Te **Connect**, kopjo connection string të PostgreSQL për atë databazë. [Dokumentacioni i Neon](https://neon.com/docs/connect/connect-from-any-app)
2. Në **SQL Editor** të së njëjtës degë dhe databazë, ekzekuto [schema.sql](aplikacioni/schema.sql). Ai krijon tabelën `rides` dhe shton udhëtimet me ID `1`, `2` e `3`. Riekzekutimi i seed-it ruan rreshtat me ID që ekzistojnë.
3. Nga rrënja e repository-t, instalo paketat.

```sh
cd aplikacioni
npm ci
```

Nëse `aplikacioni/.env.local` mungon, krijoje duke kopjuar `aplikacioni/.env.example`. Vendos connection string te `DATABASE_URL=`, duke ruajtur parametrat e dhënë nga Neon. `.env.local` përjashtohet nga Git. Pastaj, nga `aplikacioni/`:

```sh
npm run dev
```

Hap `http://localhost:3000`. Lista dhe detajet lexojnë tabelën `rides` në server. Pas një ndryshimi në Neon, rifresko faqet për të parë vlerën e re. **Kërko vend** hap ekranin e simuluar **Në pritje**.

Për konfigurim në Vercel, përdor `aplikacioni` si **Root Directory** dhe cakto `DATABASE_URL` te **Environment Variables** të projektit. [Udhëzimet e kursit për Neon](https://arbenl.github.io/lendet/2026-2027/mobile/java-04/ushtrimet.html)

Nga `aplikacioni/` ekzekuto kontrollet:

```sh
npm run lint
npm run typecheck
npm run build
```

Për ta hapur build-in e prodhimit, ekzekuto `npm start` nga e njëjta dosje.

## Dokumentet

- [Exit Ticket](exit-ticket.md) për problemin, përdoruesin kryesor dhe një veçori jashtë MVP-së.
- [PRD](prd.md) për rolet, kërkesat, rrjedhat dhe kriteret e pranimit.
- [Java 2](java-02.md) për përshkrimin e tri ekraneve dhe planin e provës me një koleg.
- [Java 3](java-03.md) për implementimin dhe rezultatet e kontrolleve.
- [Java 4](java-04.md) për leximet nga PostgreSQL, verifikimet lokale dhe provat që mbeten në Neon.

## Materialet e kursit

- [Java 1 · Nga një problem te një aplikacion](https://arbenl.github.io/lendet/2026-2027/mobile/java-01/)
- [Java 2 · RideShare, nga ideja te plani](https://arbenl.github.io/lendet/2026-2027/mobile/java-02/)
- [Java 3 · Nga skica te tri faqe që punojnë](https://arbenl.github.io/lendet/2026-2027/mobile/java-03/)
- [Java 4 · RideShare me të dhëna që ruhen](https://arbenl.github.io/lendet/2026-2027/mobile/java-04/)
