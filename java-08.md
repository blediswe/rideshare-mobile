# RideShare — Java 8

## Çfarë ndërtova

Detajet e udhëtimit dhe `/java-08-test` përdorin të njëjtin komponent klienti. Pasagjeri mund të shkruajë një vendtakim dhe ta konfirmojë në telefon. Butoni i vendndodhjes nis një lexim të vetëm dhe paraqet saktësinë në metra. Teksti i konfirmuar dhe saktësia mbahen në gjendjen e faqes. [Udhëzimet e Javës 8](https://arbenl.github.io/lendet/2026-2027/mobile/java-08/)

## Provat që bëra

Të tetë kontrollet e kontratës kaluan automatikisht në Microsoft Edge `159.0.4402.78` me viewport `375 × 812 px` dhe Node.js `24.15.0`. Build-i u nis nga një dosje pa skedarë `.env` ose kredenciale databaze dhe OAuth. Faqja e provës ngarkoi udhëtimin fiktiv të Dritonit. Përgjigjet e Geolocation API u simuluan në shfletues. [Kontrata e testimit automatik](https://arbenl.github.io/lendet/2026-2027/mobile/java-08/testimi-automatik.html)

### Prova 1: Leja nuk kërkohet sapo hapet faqja.

- **Kontrolli 1 · Hapja**. Pas ngarkimit, gjendja ishte `idle` dhe numri i thirrjeve te Geolocation API ishte zero.
- **Kontrolli 5 · Suksesi**. Klikimi nisi leximin dhe butoni u çaktivizua gjatë `loading`. Përgjigjja e simuluar shfaqi `37 m` dhe gjendjen `success`. Pas rezultatit, butoni u aktivizua dhe vendtakimi i konfirmuar mbeti i njëjtë.

### Prova 2: Refuzimi i lejes nuk e bllokon përdoruesin.

- **Kontrolli 2 · Konfirmimi manual**. Teksti `  Biblioteka  ` u konfirmua dhe u shfaq si `Biblioteka`, pa hapësirat anësore.
- **Kontrolli 3 · Teksti në shkrim**. Shkrimi i `Parkingu` pa konfirmim e la `Biblioteka` si zgjedhjen e konfirmuar.
- **Kontrolli 4 · Teksti bosh**. Pas konfirmimit të një fushe me vetëm hapësira, u shfaq gabimi i validimit dhe u ruajt zgjedhja `Biblioteka`.
- **Kontrolli 6 · Refuzimi**. Kodi `1` dha gjendjen `denied`, përfundoi pritjen dhe lejoi konfirmimin manual.
- **Kontrolli 7 · Skadimi i kohës**. Kodi `3` dha gjendjen `timeout`, përfundoi pritjen dhe lejoi konfirmimin manual.
- **Kontrolli 8 · Mungesa e API-së**. Pa `navigator.geolocation`, klikimi dha gjendjen `unavailable`. Fusha dhe konfirmimi manual mbetën funksionalë.

Rikontrolli shtesë vërtetoi se kodi `2` shfaq mesazh të ndryshëm nga mungesa e API-së dhe se butoni mund të provojë sërish pas gabimit.

### Prova 3: Dëshmitë në GitHub nuk tregojnë adresën time reale.

Kontrolli përdori një përgjigje fiktive të shfletuesit. Ndërfaqja shfaqi vetëm saktësinë e simuluar. Kontrolli i tekstit të faqes, storage-it, cookie-ve dhe kërkesave të rrjetit konfirmoi se faqja e provës nuk shfaqi koordinata, nuk shkroi gjendje në ruajtjen e shfletuesit dhe nuk bëri kërkesa API ose kërkesa jashtë serverit lokal.

### Verifikimi manual në Microsoft Edge

Përdoruesi raportoi këto rezultate nga prova manuale në Edge.

- Vendndodhja u mor me sukses dhe ndërfaqja shfaqi saktësi rreth `64 m`.
- Vendtakimi `biblioteka` u shkrua dhe u konfirmua manualisht.
- Pas bllokimit të lejes së vendndodhjes, aplikacioni shfaqi mesazhin e refuzimit dhe ofroi shkrimin manual të vendtakimit ose riprovimin.
- Ndërfaqja shfaqi saktësinë e matjes pa zbuluar koordinatat reale.

## Ku gjendet puna

- [Komponenti i vendtakimit](aplikacioni/src/components/Vendtakimi.tsx), i përdorur te [detajet e udhëtimit](aplikacioni/src/app/udhetimi/%5Bid%5D/page.tsx) dhe [faqja e provës](aplikacioni/src/app/java-08-test/page.tsx).
- [Konfigurimi i testimit](mobile-week08.json) tregon rrugën `/java-08-test`.

`npm run lint`, `npm run typecheck` dhe `npm run build` kaluan. Në një provë shtesë me PostgreSQL lokal në memorie, detajet shfaqën komponentin, veprimi **Kërko vend (simulim)** hapi ekranin **Në pritje** dhe kufiri me zero vende e mbajti kërkesën të çaktivizuar.

## Çfarë mbetet për përmirësim

Në telefon fizik, aplikacioni mori vendndodhjen me saktësi të raportuar rreth 20 m dhe 31 m në dy matje të ndryshme. Pas bllokimit të lejes, u verifikua edhe alternativa manuale. Zgjedhja lokale rivendoset kur faqja ringarkohet. Verifikimi i veçantë me koleg mbetet për t'u kryer.

## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)

Codex ndihmoi me komponentin, konfigurimin dhe skriptin e përkohshëm të kontrolleve automatike në Edge. Vëzhgimet e provës manuale u dhanë nga përdoruesi dhe u dokumentuan nga Codex.

## Prova me një hyrje të re

- Hyrja që provova: vetëm hapësira në fushë pas konfirmimit të `Biblioteka`, në kontrollin automatik.
- Parashikimi im para klikimit: parashikimi personal do të shënohet gjatë demonstrimit me kolegun.
- Çfarë pashë realisht: rezultati i kontrollit lokal është te Kontrolli 4.
- Skedari dhe funksioni që e shpjegojnë: `Vendtakimi.tsx`, funksioni `konfirmo`.
- Çfarë kuptova ose korrigjova: `trim()` e kthen tekstin me hapësira në tekst bosh dhe validimi përfundon përpara përditësimit të zgjedhjes së konfirmuar.

Pritshmëria e kontrollit automatik ishte që fusha me vetëm hapësira të refuzohej pa fshirë vendtakimin e konfirmuar më parë. Parashikimi i veçantë me koleg nuk është dokumentuar.
