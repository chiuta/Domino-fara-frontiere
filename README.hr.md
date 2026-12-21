# Domino fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilna; pregled od 2026-10-27 je primijenjen (vidi CHANGELOG.md); objedinjeni lokalni višekorisnički način je **planiran**, još nije implementiran · **Izvanmrežno:** potpuno (bez mrežnih zahtjeva)

Jezici sučelja: **rumunjski, engleski, francuski, talijanski, španjolski, portugalski (PT), njemački, mađarski**

Atlas domina i igra protiv lokalne umjetne inteligencije: 10 igrivih varijanti (2–4 igrača, timovi 2 protiv 2 gdje to pravilo zahtijeva) i 5 samo dokumentiranih unosa. Jedna HTML datoteka, izvanmrežno, bez ovisnosti.

Igrive (10): Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, Latinsko 2 protiv 2 (cilj 100), Latinsko 200, Mexican Train. Samo u atlasu (5): Chicken Foot, Bergen / Double Bergen, Five Up, All Threes, regionalne latinske varijante (Quinientos, Milo, Sudan).

**Aplikacija uživo:** https://chiuta.github.io/Domino-fara-frontiere/

![Snimka zaslona: latinski stol za domine, vijugav niz s označenim krajevima](screenshot.en.png)

## Što je to

Atlas domina (podrijetlo, pravila, aproksimacije) i, za implementirane varijante, stol za igru na kojem igrate (mjesto 0) protiv 1–3 igrača s umjetnom inteligencijom. Mehanizam pravila odvojen je od sučelja u istoj datoteci, tako da se može testirati u Nodeu. Sučelje i tekstovi atlasa dostupni su na 8 jezika (vidi „Jezici”).

## Značajke

Samo ono što je provjereno u kodu i u testovima:

- 10 igrivih varijanti, parametrizirani mehanizam za igre s „nizom” (Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, latinsko domino) i zaseban mehanizam za Mexican Train.
- Garniture dvostruke šestice (28 pločica), dvostruke devetke (55; samo Matador) i dvostruke dvanaestice (91; Mexican Train i Matador). Invarijanta 28/55/91 provjerava se pri svakom potezu u testovima.
- Velike SVG pločice s nacrtanim točkama; svaka pločica u ruci ima `aria-label` oblika „5–3”. Opcija „Znamenke” umjesto točaka.
- Vijugav stol: niz se na rubu lomi pločicom postavljenom okomito i mijenja smjer; nula pločica izvan zaslona (provjereno na 32.277 snimaka pri širinama od 8–26 stupaca, bez preklapanja i bez prelijevanja širine); pomicanje i zumiranje (−, prilagodi, +), uključujući pri 390 px.
- Spinner s četiri kraka (All Fives, Sniff); osobni vlakovi, meksički vlak, oznake i otvoreni dubli (Mexican Train).
- Prvi igrač: najveći dubl u rukama (ili 6-6 u latinskom dominu); vučenje iz zalihe gdje pravilo to dopušta; blokirana igra (nitko više ne može igrati): pobjeđuje onaj s najmanje preostalih bodova, uz pravilo bodovanja svake varijante (opisano u kartici varijante).
- Umjetna inteligencija na tri razine koje se doista razlikuju (vidi „Ograničenja”): 1 nasumična/pohlepna, 2 heuristike, 3 broji odigrane pločice i iz propuštanja zaključuje što protivnik nema. Umjetna inteligencija radi samo s javnim prikazom + vlastitom rukom.
- **Razine umjetne inteligencije provjerene simulacijom** (`tests/niveluri-sim.test.mjs`, 60 igara jedan na jedan po varijanti, mjesta izmjenjivana, 2026-10-27; latinske varijante s 4 igrača nisu simulirane). Razina 3 pobjeđuje razinu 1 u svakoj varijanti osim Fives and Threes: Block 58–2, Draw 57–3, Matador 48–12, All Fives 47–13, Muggins 45–15, Sniff 51–9, Mexican Train 58–2 (svi z ≥ 3,8); u Fives and Threes 34–26 (z = 1,0, nije značajno — u skladu s napomenom u atlasu da su razine tamo gotovo jednake). Razina 2 značajno pobjeđuje razinu 1 u Blocku, Drawu, Matadoru i Mexican Trainu, ali **ne** u All Fives (36–24), Muggins (34–26), Sniff (33–27) i Fives and Threes (28–32). Razina 3 značajno pobjeđuje razinu 2 u Blocku, Drawu, Matadoru, All Fives i Sniffu; u Muggins (z = 2,1) i Fives and Threes (z = 1,8) razlika je ispod praga 2,58.
- Savjet (H), izričit način „prikaži ruke umjetne inteligencije” samo za učenje, neobavezno sjeme (seed) za ponovljive igre, lokalna statistika, svijetla/tamna tema (pri prvom otvaranju slijedi se sistemska postavka), 3 veličine teksta, automatsko odigravanje jedinog poteza (vučenje/pas).
- „Poništi potez” (gumb ili tipka U): vraća na stanje prije vašeg zadnjeg poteza (do 40 koraka, uključujući poteze umjetne inteligencije odigrane u međuvremenu; stanje se klonira, ne preračunava). Igra u kojoj ste koristili poništavanje ne ulazi u statistiku.
- Slučajnost: `crypto.getRandomValues` s uzorkovanjem odbacivanjem; sa sjemenom, mulberry32 (isto uzorkovanje). Miješanje Fisher–Yates.
- Pristupačnost: potpuna igra tipkovnicom, `aria-live` na statusu, vidljiv fokus, ciljevi dodira ≥ 44 px (izmjereno pri 390 px; iznimka: gumbi u podnožju za donacije, ~29 px), fokus tipkovnice zadržan nakon svakog poteza, kontrast ≥ 4,5:1 (izmjeren na parovima boja obiju tema), `prefers-reduced-motion`, bez vodoravnog pomicanja pri 390 px, `<noscript>`, dinamični `lang`.

## Varijante

| Varijanta | Igriva? | ⚠ Aproksimacije (ukratko; puni tekst je u kartici u aplikaciji) |
|---|---|---|
| Block (bez vučenja) | da | – |
| Draw (vučenje iz zalihe) | da | Ruke 7/7/6 (2/3/4 igrača), pričuva od 2 pločice (Pagat); ⚠ dobrovoljno vučenje nije dopušteno (vučete samo kad ne možete igrati) |
| All Fives (sa spinnerom) | da | ⚠ krakovi 3–4 otvaraju se tek nakon što su obje strane spinnera pokrivene (američka praksa); zaokruživanje na 5 na ukupnom zbroju, a ne pločicu po pločicu; s 3 igrača neriješeno dijeli polovicu zaokruženu prema dolje |
| Muggins (All Fives bez spinnera) | da | ⚠ izvor je nedosljedan; odabrano je „tko izađe, pobire”; bez timova |
| Sniff | da | američka varijanta (poprečni Sniff = spinner); bočni krajevi spinnera broje se dok su slobodni (primjer 8/14/15 na Pagatu provjeren); ⚠ zaokruživanje i blokiranje izvor ne određuje; bez timova |
| Fives and Threes | da | ⚠ bez timova („chip out” kod partnera); otvara se najvećim dublom umjesto izvlačenjem; AI: razine se mjerljivo ne razlikuju |
| Matador (zbroj 7) | da | ⚠ matadori za dvostruku devetku/dvanaesticu su ekstrapolirani; izvor opisuje samo 4 igrača (2–3 je proširenje); ruka od 7 pločica i pri dvostrukoj devetki/dvanaestici; odabrano pravilo propuštanja: „vučete dok ne možete igrati ili ne ostanu 2 pločice” |
| Latinsko domino u timovima 2 protiv 2, venezuelanski stil, cilj 100 | da | ⚠ meksička verzija (drukčija pravila blokiranja/početka) nije implementirana; samo varijanta opisana na Pagatu; kubanska/dominikanska nisu reproducirane; bez „ponavljanja ruke”, bez bonusa capicúa/chuchazo/dominao |
| Latinsko domino 200 | da | ⚠ ni čisti FID ni čisti „Doscientos” (hibrid); nakon blokade počinje igrač s najmanje bodova iz pobjedničkog tima; otvara se s 6-6 (FID bira izvlačenjem pločica); bez „Quinientos” i „Chiva” |
| Mexican Train (dvostruka dvanaestica, osobni vlakovi) | da | ⚠ 2–4 igrača (izvor dopušta 10); 1, 3 ili 13 rundi; prazan dubl na 50 samo kao opcija; AI: razine 2 i 3 jednako su jake |
| Chicken Foot | samo atlas | nije implementirano (raspored u obliku stabla) |
| Bergen / Double Bergen | samo atlas | bodovanje Bergena nije implementirano |
| Five Up | samo atlas | puna pravila nisu provjerena |
| All Threes | samo atlas | nije zasebno implementirano |
| Regionalne latinske varijante (Quinientos, Milo, Sudan) | samo atlas | – |

„Obojene domine” (dvosmislen pojam) i Sebastopol nisu uključeni (izvorna stranica nije se mogla konzultirati; o njima se ništa ne tvrdi).

**Odabrana latinska varijanta.** Latinsko domino u paru igra se u nekoliko regionalnih verzija. Implementirana je venezuelanska/meksička verzija opisana na Pagatu (cilj 100, na kraju pobjednik uzima bodove preostalih pločica protivnika) i verzija 200 (FID/„Doscientos”, svi preostali bodovi se zbrajaju, pobjednik ruke otvara sljedeću). Pojmovi: „pase” = suzdržavanje od poteza; „pase mutual” = tranque, to jest blokada u kojoj nitko više ne može igrati (pobjeđuje tim s manje bodova, neriješeno ne daje bodova); „capot” = pobjeda uz protivnike na nuli (definicija odabrana ovdje, nije federacijska norma).

## Korisnički vodič

1. U **Atlasu** odaberite varijantu i pritisnite „Igraj”. „Pravila” prikazuje podrijetlo, pravila i aproksimacije.
2. U prozoru postavki odaberite broj igrača, timove (kod 4), razinu umjetne inteligencije, eventualno sjeme (seed); pritisnite „Igraj”.
3. Kad ste na redu, igrive pločice su podignute i istaknute. Pritisnite pločicu; ako ima jedno odredište, odmah se igra, a inače odredište birate gumbima ispod ruke ili pritiskom na označeni kraj na stolu.
4. Ako nemate potez: „Vuci” (D) ili „Pas” (P). S uključenim „Auto” jedini se potez odigrava automatski nakon sekunde.
5. Mexican Train: vaš prvi red može biti lanac pločica na vašem vlaku, zatim „Završi potez” (E). Dubl traži dodatnu pločicu; otvoreni dubl mora se zadovoljiti. Kad pasirate, svoju oznaku stavljate na vlak.
6. Tipkovnica: Tab do ruke, strelice između pločica, Enter za igranje; D, P, E, H (savjet), U (poništi potez). Esc zatvara prozore.
7. Gumbi u kutu: jezik, tema, veličina teksta, znamenke, auto, statistika, o aplikaciji. Zumiranje stola: −, ⤢, +.

## Jezici

Elementi sučelja (gumbi, poruke, dnevnik, rezultati) su na rumunjskom, engleskom, francuskom, talijanskom, španjolskom, portugalskom, njemačkom i mađarskom, s izbornikom i automatskim prepoznavanjem. **Dugi tekstovi atlasa (podrijetlo, opis, pravila, aproksimacije svih 15 kartica) prevedeni su na svih 8 jezika, a pretraga obuhvaća naziv i opis na trenutačnom jeziku. Ostavljeno kako jest: popis izvora (citati/URL-ovi; njegov drugi redak ostaje na rumunjskom) i pojmovi latinskog domina (pase, tranque, capot), zadržani kao u izvoru. Prijevodi na francuski, talijanski, španjolski, portugalski, njemački i mađarski su automatski i nisu provjereni od izvornih govornika.** Paritet prijevodnih ključeva provjerava se skriptom (`tests/i18n-check.js`: 180 ključeva × 7 jezika, bez praznina, isti rezervirani znakovi).

## Privatnost i mreža

Bez telemetrije, bez mrežnih zahtjeva, bez `fetch`, bez `eval`. CSP: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'` (skripta je vezana hashom; `style-src 'unsafe-inline'` potreban je za ugrađeni stil i za blok podrške). Postavke i statistika čuvaju se u `localStorage` (ključ `domino-fara-frontiere.prefs`), kojem se pristupa samo u `try/catch`; bez njega aplikacija radi (testirano s blokiranim `localStorage`). `innerHTML` se koristi samo za SVG generiran iz cijelih brojeva i nizova propuštenih kroz `esc()`. Jedine vanjske poveznice su Buy Me a Coffee u bloku podrške (`rel="noopener"`), identično preuzete iz drugih repozitorija.

## Ograničenja i upozorenja

- **AI**: nema pristup tuđim rukama. Razina 1: nasumična (ili pohlepna po bodovima u igrama koje boduju na krajevima). Razina 2: heuristike (bodovi, fleksibilnost, dubli, čuvanje matadora). Razina 3: dodatno broji odigrane pločice, iz propuštanja zaključuje što protivnik nema i procjenjuje vjerojatnost da će protivnici propustiti. Izmjerena snaga (300 igara, mjesta izmjenjivana): razina 3 pobjeđuje razinu 1 u 54–98% igara (ovisno o varijanti), a razinu 2 u 52–76%; razina 2 pobjeđuje razinu 1 u 48–98%. **Iznimke**: u Fives and Threes razine su praktički jednake (~50%), a u Mexican Trainu razine 2 i 3 jednako su jake (44% za razinu 3 protiv 2), obje jasno pobjeđuju razinu 1 (80–85%). Način „prikaži ruke umjetne inteligencije” je izričit i samo za učenje; umjetna inteligencija ionako ne gleda vašu ruku.
- Pravila nekih igara razlikuju se od regije do regije; učinjeni odabiri nalaze se u stupcu ⚠ i u karticama u aplikaciji.
- Nije alat za klađenje i nema službenu vrijednost za federacije.
- Sučelje je vizualno provjereno u Chromiumu (1280×800 i 390×844); nije testirano na Safariju, Firefoxu niti sa stvarnim čitačima zaslona.
- Višekorisnički način putem mreže nije implementiran (i neće biti: aplikacija nema mrežu).

## Testovi

Sve navedeno pokrenuto je na završnom `index.html` (skripte se čuvaju izvan paketa):

- **Igre umjetna inteligencija protiv umjetne inteligencije**, 500 igara po konfiguraciji, provjeravane korak po korak neovisnim validatorom ispravnosti poteza (ponovno implementiranim prema pravilima, bez koda iz mehanizma): Block 2/3/4, Draw 2/3/4, Matador dvostruka šestica/devetka/dvanaestica pri 2/3/4, All Fives 2/3/4 + timovi, Muggins 2/3/4, Sniff 2/3/4, Fives and Threes 2/3/4, Latinsko 100 i Latinsko 200; Mexican Train 2/3/4 × 500 igara × 13 rundi (19.500 rundi). Rezultat: **0 grešaka** (bez zastoja mehanizma, bez nedopuštenih poteza, invarijanta 28/55/91 pri svakom potezu, ruke i zaliha identični validatoru, završni bodovi jednaki neovisno izračunatima, pobjeda na kraju ruke identična).
- **Ručno napisani scenariji**: 227 provjera, 0 grešaka (bodovanje krajeva u All Fives / Muggins / Fives and Threes, uključujući dubl na kraju, spinner i izostanak spinnera; Mexican Train: otvoreni dubli na vlastitom vlaku, na tuđem označenom/neoznačenom i na meksičkom, prvi red, oznake, blokada, prazan dubl na 50, 13 rundi; AI bez pristupa rukama).
- **Raspored stola**: 32.277 snimaka, 12,7 milijuna provjera (bez preklapanja, bez prelijevanja širine, ispravan broj pločica), širine od 8 do 26 stupaca.
- **Sučelje** (Playwright + Chromium): jedna potpuna igra odigrana kroz sučelje za svaku varijantu pri 1280 px i 390 px, 0 grešaka u konzoli, 0 povreda CSP-a, 0 vanjskih zahtjeva, bez vodoravnog pomicanja; igra tipkovnicom; blokiran `localStorage`; automatsko prepoznavanje jezika; ciljevi dodira ≥ 44 px (osim podnožja).

## Izvori

- Pagat.com: Muggins, Block, All Fives, Sniff, Fives and Threes, Matador, Bergen, Latin Partnership Dominoes, Mexican Train, Chicken Foot i stranice obitelji (obitelj petica, obitelj vlakova, uparivanje matadora, bodovanje Bergena). Pravila su pročitana i implementirana prema tekstu; gdje je izvor nedosljedan ili šuti, odabir je označen s ⚠.
- Za kubansku, dominikansku i sebastopolsku verziju nije se mogao konzultirati nijedan izvor; ne tvrdi se da su reproducirane.

## Lokalno pokretanje

Otvorite `index.html` u pregledniku (ne treba poslužitelj). Za ponovnu izgradnju iz radnih izvora: `node build.mjs`; za testove: `node tests/fuzz.js <index.html> 500`, `node tests/scenarios.js <index.html>`, `node tests/layout.js <index.html>`, `node tests/i18n-check.js` (skripte su u radnom direktoriju, izvan objavljenog paketa).

## Povijest / Dnevnik promjena

### 1.2.7 — 2026-10-23
- Ključevi pohrane sada nose prefiks aplikacije (`domino-fara-frontiere.prefs`); postojeći podaci (postavke, tema i statistika) automatski se migriraju pri pokretanju, a stare kopije `.fff.json` i dalje se mogu uvesti.
- fff-kit 1.2.0: ispravljena pohrana bez prefiksa

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: ciljevi dodira i minimalna veličina teksta.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600.000 iteracija, zaštita od clickjackinga.

- 1.2.3 — 2026-10-22: dotjerivanje za mobilne uređaje i pristupačnost: tekst najmanje 12 px i ciljevi dodira najmanje 24 px. vidljiv fokus tipkovnice na svakoj kontroli.
- 1.2.2 — 2026-10-22: **ispravak**: odjeljak s izvorima sada je preveden na svaki jezik.
- 1.2.1 — 2026-10-19: svih 15 kartica atlasa (naziv, podrijetlo, opis, pravila, aproksimacije; oko 21.000 znakova) prevedeno je na fr, it, es, pt, de, hu; napomena „tekst na engleskom” više se ne pojavljuje; pretraga obuhvaća naziv i opis na trenutačnom jeziku.
- 1.1.0 — 2026-10-14: Sigurnosna kopija i označavanje podataka (fff-kit).

- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (prva numerirana verzija; u dijalogu „O aplikaciji”).

Runda 7:
- Igra koja je započela (nakon prvog poteza) i nije završena sada traži potvrdu preglednika pri ponovnom učitavanju ili zatvaranju stranice (`beforeunload`), kako igru ne biste slučajno izgubili; nakon „kraja igre” i prije prvog poteza pitanje se ne pojavljuje. Igra se ne sprema između posjeta. Hash CSP-a ponovno je izračunat; axe-core = 0 povreda pri 1280 i 360 px.
- Paket `tests/` i `build.mjs` iz odjeljka „Lokalno pokretanje” ostaju izvan objavljenog repozitorija (navedeno i tamo); provjere: `node --check`, jedna igra kroz sučelje, 0 grešaka u konzoli/CSP-u.

Runda 6:
- Novo: „Poništi potez” (U) sa složajem od 40 stanja; igre s poništavanjem isključene su iz statistike. Početna tema slijedi `prefers-color-scheme` ako nije spremljena druga. Dnevnik igre može se pomicati tipkovnicom (orijentir s `tabindex`). Hash CSP-a ponovno je izračunat.
- Kad ste odabrali pločicu koja se može postaviti na dva kraja, iznad gumba odredišta sada se pojavljuje vidljiva poruka „Odaberite gdje postaviti …” (prije je postojala samo poruka statusa).
- Pristupačnost: naslovi kartica u atlasu su h2 (ispravan redoslijed ispod h1), blok podrške je orijentir `complementary`; axe-core = 0 povreda pri 1280 i 360 px. Hash CSP-a skripte ponovno je izračunat.
- Napomena: skup testova iz README-a (`tests/`) i `build.mjs` nisu u ovom repozitoriju; nakon promjene provjereni su `node --check`, jedna igra kroz sučelje i 0 grešaka u konzoli/CSP-u.

## Licenca

MIT — vidi datoteku `LICENSE`.

## Trgovački nazivi

„Mexican Train” i drugi nazivi proizvoda mogu biti zaštitni znakovi svojih nositelja; aplikacija nije povezana s njima, a nazivi se koriste opisno za tradicionalna pravila domina.

## Autor

Alexandru-Ionuț Chiuță (Alexio).

## Neovisna revizija

Zasebna protivnička revizija ispravila je: ruke u Drawu, bodovanje u Sniffu, igrača koji počinje nakon blokade u Latinskom 200, rušenje zbog statistike oštećene u localStorageu, gubitak fokusa tipkovnice, rezervno rješenje za nedopušteni potez umjetne inteligencije. Pokrenuto na završnoj verziji: neovisni fuzz (niz + vlak), 135 scenarija, test skrivenih informacija za umjetnu inteligenciju, 6000 ploča, RNG, i18n, plus testovi graditelja.
