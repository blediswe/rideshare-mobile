# AAB RideShare Mobile

RideShare është PWA-ja e ushtrimeve të lëndës **Programimi për Pajisje Mobile**, Kolegji AAB, 2026/2027. Studentët gjejnë udhëtime drejt AAB-së dhe u kërkojnë shoferëve vende të lira. [Demoja publike](https://ridesharemobile.vercel.app)

## Rrjedha e MVP-së

1. Pasagjeri hap **listën e udhëtimeve** dhe krahason nisjen, orën dhe vendet e lira.
2. Te **detajet e udhëtimit**, pasagjeri kontrollon pikën e takimit dhe zgjedh **Kërko një vend** kur ka vende të lira.
3. Kërkesa shfaqet **Në pritje** derisa shoferi pronar të vendosë. Statusi bëhet **Pranuar** ose **Refuzuar**, dhe pasagjeri merr njoftim.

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

Hap `http://localhost:3000`. Lista dhe detajet lexojnë tabelën `rides` në server. **Kërko vend** hap ekranin ku pasagjeri i kyçur mund të dërgojë dhe ndjekë kërkesën.

Për konfigurim në Vercel, përdor `aplikacioni` si **Root Directory** dhe cakto `DATABASE_URL` te **Environment Variables** të projektit. [Udhëzimet e kursit për Neon](https://arbenl.github.io/lendet/2026-2027/mobile/java-04/ushtrimet.html)

Nga `aplikacioni/` ekzekuto kontrollet:

```sh
npm run lint
npm run typecheck
npm run build
```

Për ta hapur build-in e prodhimit, ekzekuto `npm start` nga e njëjta dosje.

## Hyrja me GitHub · Java 5

Kur të jesh gati ta konfigurosh hyrjen, apliko [schema-java05.sql](aplikacioni/schema-java05.sql) në degën e zhvillimit që përdor aplikacioni. Migrimi krijon `profilet` dhe shton `rides.shofer_id`. Udhëtimet ekzistuese marrin pronar vetëm kur e cakton në PostgreSQL.

1. Te GitHub, hap **Settings → Developer settings → OAuth Apps** dhe regjistro një aplikacion për zhvillim lokal. Vendos `http://localhost:3000` si **Homepage URL** dhe `http://localhost:3000/api/auth/callback/github` si **Authorization callback URL**. [Udhëzimi i GitHub](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app)
2. Plotëso `GITHUB_ID` me Client ID dhe `GITHUB_SECRET` me Client Secret në `aplikacioni/.env.local`. Ruaj `DATABASE_URL` ekzistues, cakto `NEXTAUTH_URL=http://localhost:3000` dhe gjenero `NEXTAUTH_SECRET` me `openssl rand -base64 32` ose me një gjenerator lokal të sekreteve. Mbaje `.env.local` jashtë Git-it. [Shablloni i variablave](aplikacioni/.env.example), [Opsionet e NextAuth](https://next-auth.js.org/configuration/options)
3. Rinis `npm run dev`, hap `/panel` dhe zgjidh **Hyr me GitHub**. Në hyrjen e parë profili merr rolin **Pasagjer**. Paneli shfaq ID-në e GitHub që i duhet administratorit për caktimin e pronësisë.

Për ta provuar panelin si shofer në databazën e ushtrimeve, përdor ID-në e një profili që është krijuar nga hyrja me GitHub. Zëvendëso `ID_GITHUB` në të dy komandat dhe ekzekutoji në SQL Editor kur ke leje për caktimin.

```sql
BEGIN;
UPDATE profilet SET roli = 'shofer' WHERE github_id = 'ID_GITHUB';
UPDATE rides
SET shofer_id = 'ID_GITHUB'
WHERE id = '2' AND shofer_id IS NULL
  AND EXISTS (SELECT 1 FROM profilet WHERE github_id = 'ID_GITHUB' AND roli = 'shofer');
COMMIT;
```

Pas rifreskimit, `/panel` tregon formularët për udhëtimet e atij shoferi. Ndryshimi i orës verifikohet në server me identitetin nga sesioni dhe rolin e pronësinë aktuale nga databaza. Sesioni ruhet në cookie-n e NextAuth. Lista dhe detajet hapen edhe pa hyrje.

Në prodhim, cakto `NEXTAUTH_URL` te adresa HTTPS e aplikacionit dhe përdor një OAuth App për atë adresë, me callback `/api/auth/callback/github`. Vendos variablat e prodhimit te **Environment Variables** të projektit.

## Udhëtimet e preferuara · Java 9

Pas miratimit, apliko [schema-java09.sql](aplikacioni/schema-java09.sql) në të njëjtën databazë ku janë aplikuar skemat e Javës 4 dhe 5. Migrimi krijon tabelën `preferimet`. Çifti i përdoruesit dhe udhëtimit është çelësi primar i saj.

Hyr me GitHub, hap detajet e një udhëtimi dhe shtyp **Ruaj udhëtimin**. Ylli dhe numri i preferimeve ndryshojnë gjatë ruajtjes. Pas konfirmimit nga serveri, preferimi shfaqet edhe pas rifreskimit. Nëse ruajtja dështon, përdor **Provo përsëri**. Service worker-i vazhdon të ruajë vetëm listën publike dhe skedarët për lexim offline.

## Kërkesat për vend dhe sinkronizimi

Pas miratimit, apliko [schema-java10.sql](aplikacioni/schema-java10.sql) në databazën ku janë aplikuar skemat e Javës 4 dhe 5. Pasagjeri dërgon kërkesën nga detajet e udhëtimit dhe shoferi pronar vendos në `/panel`. Ekranet e kërkesave rilexojnë statusin dhe vendet çdo 5 sekonda dhe menjëherë pas rilidhjes. Vetëm pranimi ul numrin e vendeve.

Pas Javës 10, [schema-java11.sql](aplikacioni/schema-java11.sql) shton njoftimet për vendimet e reja. Pasagjeri mund të ndjekë njoftimet dhe të hapë kërkesën nga **Njoftimet** në krye të faqes.

## Testet dhe build-i

Nga `aplikacioni/` me Node.js 24, përdor të njëjtën renditje si [GitHub Actions](.github/workflows/kontrolli.yml).

```sh
npm ci
npm test
npm run lint
npm run typecheck
npm run build
```

Testet thërrasin API-në e kërkesave me sesione fiktive dhe një databazë PGlite në memorie. Kontrollojnë pranimin, `409` kur vendi është zënë dhe `403` për shoferin jopronar. `npm run start` nis build-in lokal me konfigurimin e aplikacionit të përshkruar më sipër.

## Dokumentet

- [Exit Ticket](exit-ticket.md) për problemin, përdoruesin kryesor dhe një veçori jashtë MVP-së.
- [PRD](prd.md) për rolet, kërkesat, rrjedhat dhe kriteret e pranimit.
- [Java 2](java-02.md) për përshkrimin e tri ekraneve dhe planin e provës me një koleg.
- [Java 3](java-03.md) për implementimin dhe rezultatet e kontrolleve.
- [Java 4](java-04.md) për leximet nga PostgreSQL dhe verifikimet lokale e në Neon.
- [Java 5](java-05.md) për hyrjen me GitHub, autorizimin dhe rezultatet e provave.
- [Java 6](java-06.md) për PWA dhe funksionimin offline.
- [Java 7](java-07.md) për rastin personal dhe korrigjimin.
- [Java 8](java-08.md) për vendndodhjen dhe vendtakimin.
- [Java 9](java-09.md) për preferimet optimiste dhe rezultatet e provave.
- [Java 10](java-10.md) për kërkesat, sinkronizimin dhe rezultatet e provave.
- [Java 11](java-11.md) për njoftimet personale dhe historinë e leximit.
- [Java 12](java-12.md) për autorizimin, transaksionin dhe provën e vendit të fundit.
- [Java 13](java-13.md) për matjet mobile Lighthouse dhe kontrollin pas optimizimit.
- [Java 14](java-14.md) për testet e pranimit, defektin provues dhe CI.
- [Java 15](java-15.md) për rrjedhën e demos, vendimet teknike dhe mbrojtjen.

## Materialet e kursit

- [Java 1 · Nga një problem te një aplikacion](https://arbenl.github.io/lendet/2026-2027/mobile/java-01/)
- [Java 2 · RideShare, nga ideja te plani](https://arbenl.github.io/lendet/2026-2027/mobile/java-02/)
- [Java 3 · Nga skica te tri faqe që punojnë](https://arbenl.github.io/lendet/2026-2027/mobile/java-03/)
- [Java 4 · RideShare me të dhëna që ruhen](https://arbenl.github.io/lendet/2026-2027/mobile/java-04/)
- [Java 5 · Hyrja dhe lejet](https://arbenl.github.io/lendet/2026-2027/mobile/java-05/)
