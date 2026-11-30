# Domino fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.3 · **Posledná aktualizácia:** 22. 11. 2026

**Stav:** stabilná; revízia z 27. 10. 2026 zapracovaná (pozri CHANGELOG.md); zjednotený lokálny multiplayer je **plánovaný**, zatiaľ neimplementovaný · **Offline:** úplne (žiadne sieťové požiadavky)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas domina a hra proti lokálnej umelej inteligencii: 10 hrateľných variantov (2–4 hráči, tímy 2 proti 2 tam, kde to pravidlo vyžaduje) a 5 hesiel iba s opisom. Jeden súbor HTML, offline, bez závislostí.

Hrateľné (10): Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, Latin 2v2 (cieľ 100), Latin 200, Mexican Train. Iba atlas (5): Chicken Foot, Bergen / Double Bergen, Five Up, All Threes, regionálne latinské varianty (Quinientos, Milo, Sudan).

**Živá aplikácia:** https://chiuta.github.io/Domino-fara-frontiere/

![Snímka obrazovky: stôl latinského domina, hadovitá línia s vyznačenými koncami](screenshot.en.png)

## Čo to je

Atlas domina (pôvod, pravidlá, aproximácie) a pri implementovaných variantoch herný stôl, kde hráte (miesto 0) proti 1–3 hráčom s umelou inteligenciou. Engine pravidiel je v tom istom súbore oddelený od rozhrania, aby ho bolo možné testovať v Node. Rozhranie a texty atlasu sú dostupné v 8 jazykoch (pozri „Jazyky“).

## Funkcie

Iba to, čo je overené v kóde a v testoch:

- 10 hrateľných variantov, parametrizovaný engine pre „líniové“ hry (Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, latinské domino) a samostatný engine pre Mexican Train.
- Sady double-6 (28 kameňov), double-9 (55; iba Matador) a double-12 (91; Mexican Train a Matador). Invariant 28/55/91 sa v testoch overuje pri každom ťahu.
- Veľké SVG kamene s nakreslenými bodkami; každý kameň v ruke má `aria-label` v tvare „5–3“. Možnosť „Číslice“ namiesto bodiek.
- Hadovitý stôl: línia sa na okraji láme kameňom položeným zvislo a mení smer; nula kameňov mimo obrazovky (overené na 32 277 snímkach pri šírkach 8–26 stĺpcov, bez prekrytí a bez presahu šírky); posúvanie a zväčšenie (−, prispôsobiť, +), aj pri 390 px.
- Spinner so štyrmi ramenami (All Fives, Sniff); osobné vlaky, mexický vlak, značky a otvorené dubly (Mexican Train).
- Prvý hráč: najvyšší dubl v rukách (alebo 6-6 v latinskom domine); ťahanie zo zásoby tam, kde to pravidlo dovoľuje; zablokovaná hra (nikto už nemôže hrať): vyhráva ten, komu zostalo najmenej bodov, podľa pravidla bodovania každého variantu (opísané v karte variantu).
- Umelá inteligencia na troch skutočne odlišných úrovniach (pozri „Obmedzenia“): 1 náhodná/chamtivá, 2 heuristiky, 3 počíta odohrané kamene a z pasov vyvodzuje, čo súper nemá. Umelá inteligencia pracuje iba s verejným pohľadom a vlastnou rukou.
- **Úrovne umelej inteligencie overené simuláciou** (`tests/niveluri-sim.test.mjs`, 60 partií jeden na jedného na variant, striedanie miest, 27. 10. 2026; latinské varianty pre 4 hráčov sa nesimulujú). Úroveň 3 poráža úroveň 1 v každom variante okrem Fives and Threes: Block 58–2, Draw 57–3, Matador 48–12, All Fives 47–13, Muggins 45–15, Sniff 51–9, Mexican Train 58–2 (všade z ≥ 3,8); vo Fives and Threes 34–26 (z = 1,0, nevýznamné — v súlade s poznámkou v atlase, že tam sú úrovne takmer rovnaké). Úroveň 2 významne poráža úroveň 1 v Block, Draw, Matador a Mexican Train, ale **nie** v All Fives (36–24), Muggins (34–26), Sniff (33–27) a Fives and Threes (28–32). Úroveň 3 významne poráža úroveň 2 v Block, Draw, Matador, All Fives a Sniff; v Muggins (z = 2,1) a Fives and Threes (z = 1,8) je rozdiel pod prahom 2,58.
- Nápoveda (H), explicitný režim „zobraziť ruky umelej inteligencie“ iba na učenie, voliteľný seed pre reprodukovateľné partie, lokálna štatistika, svetlá/tmavá téma (pri prvom otvorení sa rešpektuje systémové nastavenie), 3 veľkosti textu, automatické odohranie jediného ťahu (ťahanie/pas).
- „Vrátiť ťah“ (tlačidlo alebo kláves U): vráti do stavu pred vaším posledným ťahom (až 40 krokov vrátane ťahov umelej inteligencie odohraných medzitým; stav sa klonuje, neprepočítava). Partia, v ktorej ste použili vrátenie, sa do štatistiky nezapočítava.
- Náhodnosť: `crypto.getRandomValues` s vzorkovaním zamietnutím; so seedom mulberry32 (rovnaké vzorkovanie). Miešanie Fisher–Yates.
- Prístupnosť: plné ovládanie klávesnicou, `aria-live` na stave, viditeľný fokus, dotykové plochy ≥ 44 px (zmerané pri 390 px; výnimka: tlačidlá v päte s darmi, ~29 px), zachovanie fokusu klávesnice po každom ťahu, kontrast ≥ 4,5:1 (zmerané na farebných dvojiciach oboch tém), `prefers-reduced-motion`, žiadne vodorovné posúvanie pri 390 px, `<noscript>`, dynamický `lang`.

## Varianty

| Variant | Hrateľný? | ⚠ Aproximácie (stručne; celý text je v karte v aplikácii) |
|---|---|---|
| Block (bez ťahania) | áno | – |
| Draw (ťahanie zo zásoby) | áno | Ruky 7/7/6 (2/3/4 hráči), rezerva 2 kamene (Pagat); ⚠ dobrovoľné ťahanie nie je povolené (ťaháte iba vtedy, keď nemôžete hrať) |
| All Fives (so spinnerom) | áno | ⚠ ramená 3–4 sa otvárajú až po pokrytí oboch strán spinnera (americký úzus); zaokrúhľovanie na 5 na celkový súčet, nie kameň po kameni; pri 3 hráčoch sa remíza delí na polovicu zaokrúhlenú nadol |
| Muggins (All Fives bez spinnera) | áno | ⚠ zdroj je nekonzistentný; zvolilo sa „kto vyjde, ten zbiera“; bez tímov |
| Sniff | áno | americký variant (priečny Sniff = spinner); bočné konce spinnera sa počítajú, kým sú voľné (príklad 8/14/15 na Pagat overený); ⚠ zaokrúhľovanie a blokovanie zdroj neurčuje; bez tímov |
| Fives and Threes | áno | ⚠ bez tímov („chip out“ pri partneroch); začína sa najvyšším dublom namiesto žrebovania; umelá inteligencia: úrovne sa merateľne nelíšia |
| Matador (súčet 7) | áno | ⚠ matadori pre double-9/12 sú extrapolované; zdroj opisuje iba 4 hráčov (2–3 je rozšírenie); ruka 7 kameňov aj pri double-9/12; zvolené pravidlo pasu: „ťaháte, kým nemôžete hrať alebo kým nezostanú 2 kamene“ |
| Latinské domino v tímoch 2 proti 2, venezuelský štýl, cieľ 100 | áno | ⚠ mexická verzia (iné pravidlá blokovania/začiatku) nie je implementovaná; iba variant opísaný na Pagat; kubánska/dominikánska nie sú reprodukované; bez „opakovania ruky“, bez bonusov capicúa/chuchazo/dominao |
| Latinské domino 200 | áno | ⚠ ani čisté FID, ani čisté „Doscientos“ (hybrid); po zablokovaní začína hráč s najmenším počtom bodov z víťazného tímu; otvára sa 6-6 (FID vyberá žrebom kameňov); bez „Quinientos“ a „Chiva“ |
| Mexican Train (double-12, osobné vlaky) | áno | ⚠ 2–4 hráči (zdroj pripúšťa 10); 1, 3 alebo 13 kôl; prázdny dubl za 50 iba ako voľba; umelá inteligencia: úrovne 2 a 3 sú rovnako silné |
| Chicken Foot | iba atlas | neimplementované (stromové usporiadanie) |
| Bergen / Double Bergen | iba atlas | bodovanie Bergen nie je implementované |
| Five Up | iba atlas | úplné pravidlá neboli overené |
| All Threes | iba atlas | samostatne neimplementované |
| Regionálne latinské varianty (Quinientos, Milo, Sudan) | iba atlas | – |

„Farebné domina“ (nejednoznačný pojem) a Sebastopol nie sú zahrnuté (zdrojovú stránku nebolo možné nájsť; nič sa o nich netvrdí).

**Zvolený latinský variant.** Latinské párové domino sa hrá v niekoľkých regionálnych verziách. Implementovala sa venezuelská/mexická verzia opísaná na Pagat (cieľ 100, na konci víťaz berie body zostávajúcich kameňov súperov) a verzia 200 (FID/„Doscientos“, sčítajú sa všetky zostávajúce body, víťaz ruky otvára nasledujúcu). Pojmy: „pase“ = vynechanie ťahu; „pase mutual“ = tranque, teda blokovanie, pri ktorom už nikto nemôže hrať (vyhráva tím s menším počtom bodov, remíza nedáva body); „capot“ = víťazstvo so súpermi na nule (definícia zvolená tu, nie federačná norma).

## Používateľská príručka

1. V **Atlase** vyberte variant a stlačte „Hrať“. „Pravidlá“ zobrazia pôvod, pravidlá a aproximácie.
2. V okne nastavení vyberte počet hráčov, tímy (pri 4), úroveň umelej inteligencie, prípadne seed; stlačte „Hrať“.
3. Keď ste na rade, hrateľné kamene sú zdvihnuté a zvýraznené. Stlačte kameň; ak má jediný cieľ, odohrá sa hneď, inak cieľ vyberiete tlačidlami pod rukou alebo stlačením vyznačeného konca na stole.
4. Ak nemáte ťah: „Ťahať“ (D) alebo „Pas“ (P). Pri zapnutom „Auto“ sa jediný ťah vykoná automaticky po sekunde.
5. Mexican Train: váš prvý ťah môže byť reťaz kameňov na vašom vlaku, potom „Ukončiť ťah“ (E). Dubl vyžaduje ďalší kameň; otvorený dubl sa musí splniť. Keď pasujete, položíte svoju značku na vlak.
6. Klávesnica: Tab na ruku, šípky medzi kameňmi, Enter na odohranie; D, P, E, H (nápoveda), U (vrátiť ťah). Esc zatvára okná.
7. Tlačidlá v rohu: jazyk, téma, veľkosť textu, číslice, auto, štatistika, o aplikácii. Zväčšenie na stole: −, ⤢, +.

## Jazyky

Prvky rozhrania (tlačidlá, správy, záznam, výsledky) sú v rumunčine, angličtine, francúzštine, taliančine, španielčine, portugalčine, nemčine a maďarčine, s prepínačom a automatickým rozpoznaním. **Dlhé texty atlasu (pôvod, opis, pravidlá, aproximácie všetkých 15 kariet) sú preložené do všetkých 8 jazykov a vyhľadávanie pokrýva názov a opis v aktuálnom jazyku. Ponechané tak, ako sú: zoznam zdrojov (citácie/URL; jeho druhý riadok zostáva v rumunčine) a termíny latinského domina (pase, tranque, capot), zachované tak ako v zdroji. Preklady do francúzštiny, taliančiny, španielčiny, portugalčiny, nemčiny a maďarčiny sú automatické a rodení hovoriaci ich neoverili.** Parita prekladových kľúčov sa overuje skriptom (`tests/i18n-check.js`: 180 kľúčov × 7 jazykov, bez medzier, s rovnakými zástupnými znakmi).

## Súkromie a sieť

Žiadna telemetria, žiadne sieťové požiadavky, žiadny `fetch`, žiadny `eval`. CSP: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'` (skript je viazaný hašom; `style-src 'unsafe-inline'` je potrebný pre vložený štýl a pre blok podpory). Nastavenia a štatistika sa ukladajú do `localStorage` (kľúč `domino-fara-frontiere.prefs`), prístup iba v `try/catch`; bez neho aplikácia funguje (testované s blokovaným `localStorage`). `innerHTML` sa používa iba pre SVG generované z celých čísel a pre reťazce prepustené cez `esc()`. Jediné externé odkazy sú Buy Me a Coffee v bloku podpory (`rel="noopener"`), skopírované identicky z ostatných repozitárov.

## Obmedzenia a upozornenia

- **Umelá inteligencia**: nemá prístup k cudzím rukám. Úroveň 1: náhodná (alebo chamtivá na body v hrách, kde sa bodujú konce). Úroveň 2: heuristiky (body, flexibilita, dubly, uchovávanie matadorov). Úroveň 3: navyše počíta odohrané kamene, z pasov vyvodzuje, čo súper nemá, a odhaduje pravdepodobnosť, že súperi spasujú. Nameraná sila (300 partií, striedanie miest): úroveň 3 poráža úroveň 1 v 54–98 % partií (podľa variantu) a úroveň 2 v 52–76 %; úroveň 2 poráža úroveň 1 v 48–98 %. **Výnimky**: vo Fives and Threes sú úrovne prakticky rovnaké (~50 %) a v Mexican Train sú úrovne 2 a 3 rovnako silné (44 % pre úroveň 3 proti 2), obe jasne poráža úroveň 1 (80–85 %). Režim „zobraziť ruky umelej inteligencie“ je explicitný a iba na učenie; umelá inteligencia sa na vašu ruku aj tak nepozerá.
- Pravidlá niektorých hier sa líšia región od regiónu; vykonané voľby sú v stĺpci ⚠ a v kartách v aplikácii.
- Nie je to nástroj na stávkovanie a nemá oficiálnu hodnotu pre federácie.
- Rozhranie bolo vizuálne skontrolované v Chromiu (1280×800 a 390×844); netestovalo sa v Safari, vo Firefoxe ani so skutočnými čítačkami obrazovky.
- Sieťový multiplayer nebol implementovaný (a ani nebude: aplikácia nemá sieť).

## Testy

Všetko nasledujúce bolo spustené na finálnom `index.html` (skripty sa uchovávajú mimo balíka):

- **Partie umelá inteligencia proti umelej inteligencii**, 500 partií na konfiguráciu, krok za krokom overené nezávislým validátorom legálnosti (implementovaným znovu podľa pravidiel, bez kódu enginu): Block 2/3/4, Draw 2/3/4, Matador double-6/9/12 pri 2/3/4, All Fives 2/3/4 + tímy, Muggins 2/3/4, Sniff 2/3/4, Fives and Threes 2/3/4, Latin 100 a Latin 200; Mexican Train 2/3/4 × 500 partií × 13 kôl (19 500 kôl). Výsledok: **0 zlyhaní** (žiadne zablokovania enginu, žiadne nelegálne ťahy, invariant 28/55/91 pri každom ťahu, ruky a zásoba zhodné s validátorom, konečné body rovné nezávisle vypočítaným, víťazstvo na konci ruky zhodné).
- **Ručne napísané scenáre**: 227 kontrol, 0 zlyhaní (bodovanie na koncoch v All Fives / Muggins / Fives and Threes vrátane dubla na konci, spinnera a neprítomnosti spinnera; Mexican Train: otvorené dubly na vlastnom vlaku, na cudzom označenom/neoznačenom a na mexickom, prvý ťah, značky, blokovanie, prázdny dubl za 50, 13 kôl; umelá inteligencia bez prístupu k rukám).
- **Rozloženie stola**: 32 277 snímok, 12,7 milióna kontrol (bez prekrytí, bez presahu šírky, správny počet kameňov), šírky od 8 do 26 stĺpcov.
- **UI** (Playwright + Chromium): jedna úplná partia odohraná cez rozhranie pre každý variant pri 1280 px a 390 px, 0 chýb v konzole, 0 porušení CSP, 0 externých požiadaviek, žiadne vodorovné posúvanie; hra klávesnicou; blokovaný `localStorage`; automatické rozpoznanie jazyka; dotykové plochy ≥ 44 px (okrem päty).

## Zdroje

- Pagat.com: Muggins, Block, All Fives, Sniff, Fives and Threes, Matador, Bergen, Latin Partnership Dominoes, Mexican Train, Chicken Foot a stránky rodín (rodina fives, rodina train, párovanie matador, bodovanie Bergen). Pravidlá boli prečítané a implementované z textu; tam, kde je zdroj nekonzistentný alebo mlčí, je voľba označená ⚠.
- Pre kubánsku, dominikánsku verziu a Sebastopol nebolo možné nájsť žiadny zdroj; netvrdí sa, že sú reprodukované.

## Lokálne spustenie

Otvorte `index.html` v prehliadači (nepotrebuje server). Na opätovné zostavenie z pracovných zdrojov: `node build.mjs`; na testy: `node tests/fuzz.js <index.html> 500`, `node tests/scenarios.js <index.html>`, `node tests/layout.js <index.html>`, `node tests/i18n-check.js` (skripty sú v pracovnom adresári, mimo zverejneného balíka).

## História / Zoznam zmien

### 1.2.7 — 2026-10-23
- Kľúče úložiska teraz nesú predponu aplikácie; existujúce údaje (nastavenia, téma a štatistika) sa pri spustení automaticky migrujú a staré kópie `.fff.json` sa stále dajú importovať.
- fff-kit 1.2.0: opravené úložisko bez predpony

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

- 1.2.3 — 2026-10-22: doladenie pre mobily a prístupnosť: text aspoň 12 px a dotykové plochy aspoň 24 px. viditeľný fokus klávesnice na každom ovládacom prvku.
- 1.2.2 — 2026-10-22: **oprava**: sekcia zdrojov je teraz preložená do každého jazyka.
- 1.2.1 — 2026-10-19: všetkých 15 kariet atlasu (názov, pôvod, opis, pravidlá, aproximácie; približne 21 000 znakov) je preložených do fr, it, es, pt, de, hu; poznámka „text v angličtine“ sa už nezobrazuje; vyhľadávanie pokrýva názov a opis v aktuálnom jazyku.
- 1.1.0 — 2026-10-14: Záloha a označovanie údajov (fff-kit).

- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (prvá číslovaná verzia; v dialógu „O aplikácii“).

Kolo 7:
- Rozohraná partia (po prvom ťahu), ktorá nie je dokončená, teraz pri opätovnom načítaní alebo zatvorení stránky žiada potvrdenie prehliadača (`beforeunload`), aby ste partiu omylom nestratili; po „koniec hry“ a pred prvým ťahom sa otázka nezobrazí. Partia sa medzi návštevami neukladá. Haš CSP prepočítaný; axe-core = 0 porušení pri 1280 a 360 px.
- Súbor `tests/` a `build.mjs` zo sekcie „Lokálne spustenie“ zostávajú mimo zverejneného repozitára (uvedené aj tam); kontroly: `node --check`, jedna partia cez rozhranie, 0 chýb konzoly/CSP.

Kolo 6:
- Nové: „Vrátiť ťah“ (U) so zásobníkom 40 stavov; partie s vrátením sú vylúčené zo štatistiky. Počiatočná téma sleduje `prefers-color-scheme`, ak nie je uložená iná. Záznam hry sa dá posúvať klávesnicou (landmark s `tabindex`). Haš CSP prepočítaný.
- Keď ste vybrali kameň, ktorý sa dá položiť na dva konce, nad tlačidlami cieľa sa teraz zobrazí viditeľná správa „Vyberte, kam položiť …“ (predtým bola iba správa v stave).
- Prístupnosť: nadpisy kariet v atlase sú h2 (správne poradie pod h1), blok podpory je landmark `complementary`; axe-core = 0 porušení pri 1280 a 360 px. Haš CSP skriptu prepočítaný.
- Poznámka: sada testov z README (`tests/`) a `build.mjs` nie sú v tomto repozitári; po zmene sa overili `node --check`, jedna partia cez rozhranie a 0 chýb konzoly/CSP.

## Licencia

MIT — pozri súbor `LICENSE`.

## Obchodné názvy

„Mexican Train“ a ďalšie názvy produktov môžu byť ochrannými známkami ich držiteľov; aplikácia s nimi nie je nijako spojená a názvy sa používajú opisne pre tradičné pravidlá domina.

## Autor

Alexandru-Ionuț Chiuță (Alexio).

## Nezávislý audit

Samostatný adverzárny audit opravil: ruky v Draw, bodovanie v Sniff, začínajúceho hráča po zablokovaní v Latin 200, pád pri štatistike poškodenej v localStorage, stratu fokusu klávesnice, záložné riešenie pre nelegálny ťah umelej inteligencie. Spustené na finálnej verzii: nezávislý fuzz (línia + vlak), 135 scenárov, test skrytých informácií pre umelú inteligenciu, 6000 stolov, RNG, i18n, ako aj testy zostavovateľa.
