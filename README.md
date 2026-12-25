# AAB RideShare Mobile

RideShare është projekti i ushtrimeve të lëndës **Programimi për Pajisje Mobile**, Kolegji AAB, 2026/2027. PWA-ja e planifikuar u mundëson studentëve të gjejnë udhëtime drejt AAB-së dhe të kërkojnë një vend nga një shofer që ofron vende të lira. Milestone 01 përmban dokumentacionin e javëve 1–2.

## Rrjedha e MVP-së

1. Pasagjeri hap **listën e udhëtimeve** dhe krahason nisjen, orën dhe vendet e lira.
2. Te **detajet e udhëtimit**, pasagjeri kontrollon pikën e takimit dhe zgjedh **Kërko një vend** kur ka vende të lira.
3. Ekrani **Kërkesa në pritje** i tregon pasagjerit se kërkesa është dërguar. Statusi ndryshon në **E konfirmuar** pasi shoferi i udhëtimit e pranon.

Pagesat, hartat në kohë reale dhe chat-i janë jashtë MVP-së.

## Nisja lokale · Java 3

Përdor Node.js 20.9 ose më të ri dhe npm. Nga rrënja e repository-t:

```sh
cd aplikacioni
npm ci
npm run dev
```

Hap `http://localhost:3000`. Demoja e Javës 3 përdor tri udhëtime fiktive dhe shfaq vetëm statusin e simuluar **Në pritje**.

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

## Materialet e kursit

- [Java 1 · Nga një problem te një aplikacion](https://arbenl.github.io/lendet/2026-2027/mobile/java-01/)
- [Java 2 · RideShare, nga ideja te plani](https://arbenl.github.io/lendet/2026-2027/mobile/java-02/)
- [Java 3 · Nga skica te tri faqe që punojnë](https://arbenl.github.io/lendet/2026-2027/mobile/java-03/)
