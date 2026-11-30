# Domino fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.3 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní; revize z 27. 10. 2026 zapracována (viz CHANGELOG.md); sjednocený místní multiplayer je **plánován**, zatím neimplementován · **Offline:** úplné (žádné síťové požadavky)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas dominových her a hra proti místní umělé inteligenci: 10 hratelných variant (2–4 hráči, týmy 2 proti 2 tam, kde to pravidlo vyžaduje) a 5 pouze zdokumentovaných položek. Jediný soubor HTML, offline, bez závislostí.

Hratelné (10): Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, Latin 2v2 (cíl 100), Latin 200, Mexican Train. Pouze v atlasu (5): Chicken Foot, Bergen / Double Bergen, Five Up, All Threes, regionální latinské varianty (Quinientos, Milo, Sudan).

**Živá aplikace:** https://chiuta.github.io/Domino-fara-frontiere/

![Snímek obrazovky: latinský dominový stůl, hadovitě se vinoucí řada s vyznačenými konci](screenshot.en.png)

## Co to je

Atlas dominových her (původ, pravidla, aproximace) a u implementovaných variant také herní stůl, kde hrajete (místo 0) proti 1–3 hráčům s umělou inteligencí. Jádro pravidel je v témže souboru odděleno od rozhraní, aby ho bylo možné testovat v Node. Rozhraní i texty atlasu jsou k dispozici v 8 jazycích (viz „Jazyky“).

## Funkce

Pouze to, co je ověřeno v kódu a v testech:

- 10 hratelných variant, parametrizované jádro pro hry s „řadou“ (Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, latinské domino) a samostatné jádro pro Mexican Train.
- Sady double-6 (28 kamenů), double-9 (55; pouze Matador) a double-12 (91; Mexican Train a Matador). Invariant 28/55/91 se v testech ověřuje při každém tahu.
- Velké kameny ve formátu SVG s nakreslenými oky; každý kámen v ruce má `aria-label` ve tvaru „5–3“. Volba „Číslice“ místo ok.
- Hadovitý stůl: řada se na okraji zalomí kamenem položeným svisle a změní směr; nula kamenů mimo obrazovku (ověřeno na 32 277 snímcích při šířkách 8–26 sloupců, bez překryvů a bez přetečení šířky); posouvání a zvětšování (−, přizpůsobit, +), včetně šířky 390 px.
- Spinner se čtyřmi rameny (All Fives, Sniff); osobní vlaky, mexický vlak, značky a otevřené dubleti (Mexican Train).
- První hráč: nejvyšší dublet v rukou (nebo 6-6 v latinském dominu); lízání z banku tam, kde to pravidlo dovoluje; zablokovaná hra (nikdo už nemůže zahrát): vyhrává ten, komu zůstane nejméně bodů, podle bodovacího pravidla každé varianty (popsaného na listu varianty).
- Umělá inteligence na třech skutečně odlišných úrovních (viz „Omezení“): 1 náhodná/chamtivá, 2 heuristiky, 3 počítá zahrané kameny a z pasů usuzuje, co soupeř nemá. Umělá inteligence pracuje pouze s veřejným pohledem + vlastní rukou.
- **Úrovně umělé inteligence ověřené simulací** (`tests/niveluri-sim.test.mjs`, 60 her jeden na jednoho pro každou variantu, střídání míst, 27. 10. 2026; latinské varianty pro 4 hráče se nesimulují). Úroveň 3 poráží úroveň 1 ve všech variantách kromě Fives and Threes: Block 58–2, Draw 57–3, Matador 48–12, All Fives 47–13, Muggins 45–15, Sniff 51–9, Mexican Train 58–2 (vše z ≥ 3,8); ve Fives and Threes 34–26 (z = 1,0, nevýznamné — v souladu s poznámkou v atlasu, že se tam úrovně téměř neliší). Úroveň 2 poráží úroveň 1 významně v Block, Draw, Matador a Mexican Train, ale **ne** v All Fives (36–24), Muggins (34–26), Sniff (33–27) a Fives and Threes (28–32). Úroveň 3 poráží úroveň 2 významně v Block, Draw, Matador, All Fives a Sniff; v Muggins (z = 2,1) a Fives and Threes (z = 1,8) je rozdíl pod prahem 2,58.
- Nápověda (H), výslovný režim „ukázat ruce umělé inteligence“ pouze pro učení, volitelný seed pro reprodukovatelné hry, místní statistiky, světlý/tmavý motiv (při prvním otevření se řídí systémovým nastavením), 3 velikosti textu, automatické provedení jediného možného tahu (lízání/pas).
- „Vrátit tah“ (tlačítko nebo klávesa U): vrátí do stavu před vaším posledním tahem (až 40 kroků, včetně tahů umělé inteligence provedených mezitím; stav se klonuje, nepřepočítává). Hra, ve které jste použili vrácení tahu, se do statistik nezapočítává.
- Náhodnost: `crypto.getRandomValues` s rejection samplingem; se seedem mulberry32 (stejné vzorkování). Míchání Fisher–Yates.
- Přístupnost: plné ovládání hry z klávesnice, `aria-live` na stavu, viditelný fokus, dotykové cíle ≥ 44 px (měřeno při 390 px; výjimka: tlačítka v patičce s dary, ~29 px), zachování klávesnicového fokusu po každém tahu, kontrast ≥ 4,5:1 (měřeno na barevných dvojicích obou motivů), `prefers-reduced-motion`, žádné vodorovné posouvání při 390 px, `<noscript>`, dynamické `lang`.

## Varianty

| Varianta | Hratelná? | ⚠ Aproximace (stručně; úplný text je na listu v aplikaci) |
|---|---|---|
| Block (bez lízání) | ano | – |
| Draw (lízání z banku) | ano | Ruce 7/7/6 (2/3/4 hráči), rezerva 2 kameny (Pagat); ⚠ dobrovolné lízání není dovoleno (líže se jen tehdy, když nelze zahrát) |
| All Fives (se spinnerem) | ano | ⚠ ramena 3–4 se otevírají až poté, co jsou u spinneru zakryty obě strany (americký úzus); zaokrouhlení na 5 z celkového součtu, ne kámen po kameni; ve 3 hráčích se při shodě dělí polovina zaokrouhlená dolů |
| Muggins (All Fives bez spinneru) | ano | ⚠ zdroj si protiřečí; zvoleno „kdo skončí, sbírá“; bez týmů |
| Sniff | ano | americká varianta (příčný Sniff = spinner); boční konce spinneru se počítají, dokud jsou volné (ověřen příklad 8/14/15 na Pagatu); ⚠ zaokrouhlení a blokování zdroj neuvádí; bez týmů |
| Fives and Threes | ano | ⚠ bez týmů („chip out“ u partnerů); začíná se nejvyšším dubletem místo losování; umělá inteligence: úrovně se měřitelně neliší |
| Matador (součet 7) | ano | ⚠ matadoři pro double-9/12 jsou extrapolováni; zdroj popisuje jen 4 hráče (2–3 je rozšíření); ruka o 7 kamenech i u double-9/12; zvolené pravidlo pasu: „líže se, dokud lze zahrát nebo zbývají 2 kameny“ |
| Latinské domino v týmech 2v2, venezuelský styl, cíl 100 | ano | ⚠ mexická verze (jiná pravidla blokování/zahájení) není implementována; pouze varianta popsaná na Pagatu; kubánská/dominikánská nejsou reprodukovány; žádné „opakování ruky“, žádné bonusy capicúa/chuchazo/dominao |
| Latinské domino 200 | ano | ⚠ ani čisté FID, ani čisté „Doscientos“ (hybrid); po zablokování začíná hráč s nejméně body z vítězného týmu; začíná se 6-6 (FID volí losováním kamenů); bez „Quinientos“ a „Chiva“ |
| Mexican Train (double-12, osobní vlaky) | ano | ⚠ 2–4 hráči (zdroj dovoluje 10); 1, 3 nebo 13 kol; prázdný dublet za 50 pouze jako volba; umělá inteligence: úrovně 2 a 3 jsou stejně silné |
| Chicken Foot | pouze atlas | neimplementováno (stromové uspořádání) |
| Bergen / Double Bergen | pouze atlas | bodování Bergen není implementováno |
| Five Up | pouze atlas | úplná pravidla nebyla ověřena |
| All Threes | pouze atlas | není implementováno samostatně |
| Regionální latinské varianty (Quinientos, Milo, Sudan) | pouze atlas | – |

„Barevná domina“ (nejednoznačný pojem) a Sebastopol nejsou zahrnuty (zdrojovou stránku nebylo možné prostudovat; nic se o nich netvrdí).

**Zvolená latinská varianta.** Latinské partnerské domino se hraje v několika regionálních verzích. Byla implementována venezuelská/mexická verze popsaná na Pagatu (cíl 100, na konci vítěz bere body zbylých kamenů soupeřů) a verze 200 (FID/„Doscientos“, všechny zbylé body se sčítají, vítěz handu začíná další). Pojmy: „pase“ = vynechání tahu; „pase mutual“ = tranque, tedy blokace, při které už nikdo nemůže zahrát (vyhrává tým s méně body, remíza body nedává); „capot“ = vítězství, kdy soupeři mají nulu (zde zvolená definice, nikoli federační norma).

## Uživatelská příručka

1. V **Atlasu** vyberte variantu a stiskněte „Hrát“. „Pravidla“ zobrazí původ, pravidla a aproximace.
2. V okně nastavení zvolte počet hráčů, týmy (u 4), úroveň umělé inteligence, případně seed; stiskněte „Hrát“.
3. Když jste na tahu, hratelné kameny jsou zvednuté a zvýrazněné. Stiskněte kámen; má-li jediné místo určení, zahraje se okamžitě, jinak místo určení zvolíte tlačítky pod rukou nebo stisknutím vyznačeného konce na stole.
4. Nemáte-li tah: „Líznout“ (D) nebo „Pas“ (P). Se zapnutým „Auto“ se jediný možný tah provede automaticky po vteřině.
5. Mexican Train: váš první tah může být řetěz kamenů na vašem vlaku, poté „Ukončit tah“ (E). Dublet vyžaduje další kámen; otevřený dublet musí být uspokojen. Když pasujete, položíte na vlak svou značku.
6. Klávesnice: Tab do ruky, šipky mezi kameny, Enter pro zahrání; D, P, E, H (nápověda), U (vrátit tah). Esc zavírá okna.
7. Tlačítka v rohu: jazyk, motiv, velikost textu, číslice, auto, statistiky, o aplikaci. Zvětšení na stole: −, ⤢, +.

## Jazyky

Prvky rozhraní (tlačítka, zprávy, záznam, výsledky) jsou v rumunštině, angličtině, francouzštině, italštině, španělštině, portugalštině, němčině a maďarštině, s přepínačem a automatickou detekcí. **Dlouhé texty atlasu (původ, popis, pravidla, aproximace všech 15 listů) jsou přeloženy do všech 8 jazyků a vyhledávání prochází název a popis v aktuálním jazyce. Ponecháno tak, jak je: seznam zdrojů (citace/URL; jeho druhý řádek zůstává v rumunštině) a pojmy latinského domina (pase, tranque, capot), ponechané jako ve zdroji. Překlady do francouzštiny, italštiny, španělštiny, portugalštiny, němčiny a maďarštiny jsou automatické a nebyly ověřeny rodilými mluvčími.** Shoda překladových klíčů je ověřována skriptem (`tests/i18n-check.js`: 180 klíčů × 7 jazyků, bez mezer, stejné zástupné symboly).

## Soukromí a síť

Žádná telemetrie, žádné síťové požadavky, žádný `fetch`, žádný `eval`. CSP: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'` (skript je vázán hashem; `style-src 'unsafe-inline'` je potřeba pro vložený styl a pro blok podpory). Předvolby a statistiky se uchovávají v `localStorage` (klíč `domino-fara-frontiere.prefs`), přístup pouze v `try/catch`; bez něj aplikace funguje (testováno se zablokovaným `localStorage`). `innerHTML` se používá pouze pro SVG generované z celých čísel a řetězců procházejících přes `esc()`. Jedinými externími odkazy jsou Buy Me a Coffee v bloku podpory (`rel="noopener"`), zkopírované shodně z ostatních repozitářů.

## Omezení a upozornění

- **Umělá inteligence**: nemá přístup k cizím rukám. Úroveň 1: náhodná (nebo chamtivá na body ve hrách, které se bodují na koncích). Úroveň 2: heuristiky (body, flexibilita, dublety, uchování matadorů). Úroveň 3: navíc počítá zahrané kameny, z pasů usuzuje, co soupeř nemá, a odhaduje pravděpodobnost, že soupeři budou pasovat. Naměřená síla (300 her, střídání míst): úroveň 3 poráží úroveň 1 v 54–98 % her (podle varianty) a úroveň 2 v 52–76 %; úroveň 2 poráží úroveň 1 ve 48–98 %. **Výjimky**: ve Fives and Threes jsou úrovně prakticky stejné (~50 %) a v Mexican Train jsou úrovně 2 a 3 stejně silné (44 % pro úroveň 3 proti 2), obě jasně poráží úroveň 1 (80–85 %). Režim „ukázat ruce umělé inteligence“ je výslovný a pouze pro učení; umělá inteligence se na vaši ruku stejně nedívá.
- Pravidla některých her se liší region od regionu; provedené volby jsou ve sloupci ⚠ a na listech v aplikaci.
- Není to nástroj pro sázení a nemá žádnou oficiální hodnotu pro federace.
- Rozhraní bylo vizuálně zkontrolováno v Chromiu (1280×800 a 390×844); nebylo testováno v Safari, Firefoxu ani se skutečnými čtečkami obrazovky.
- Síťový multiplayerový režim nebyl implementován (a nebude: aplikace nemá síť).

## Testy

Vše následující bylo spuštěno na finálním `index.html` (skripty jsou uchovávány mimo balíček):

- **Hry umělá inteligence proti umělé inteligenci**, 500 her na konfiguraci, krok za krokem validovaných nezávislým validátorem legality (znovu implementovaným z pravidel, bez kódu z jádra): Block 2/3/4, Draw 2/3/4, Matador double-6/9/12 při 2/3/4, All Fives 2/3/4 + týmy, Muggins 2/3/4, Sniff 2/3/4, Fives and Threes 2/3/4, Latin 100 a Latin 200; Mexican Train 2/3/4 × 500 her × 13 kol (19 500 kol). Výsledek: **0 selhání** (žádná uváznutí jádra, žádné nelegální tahy, invariant 28/55/91 při každém tahu, ruce a bank shodné s validátorem, koncové body shodné s nezávisle vypočtenými, výhra na konci handu shodná).
- **Ručně psané scénáře**: 227 kontrol, 0 selhání (bodování na koncích v All Fives / Muggins / Fives and Threes, včetně dubletu na konci, spinneru a nepřítomnosti spinneru; Mexican Train: otevřené dublety na vlastním vlaku, na cizím označeném/neoznačeném a na mexickém, první tah, značky, blokace, prázdný dublet za 50, 13 kol; umělá inteligence bez přístupu k rukám).
- **Rozložení stolu**: 32 277 snímků, 12,7 milionu kontrol (žádné překryvy, žádné přetečení šířky, správný počet kamenů), šířky od 8 do 26 sloupců.
- **UI** (Playwright + Chromium): jedna kompletní hra odehraná přes rozhraní pro každou variantu při 1280 px a 390 px, 0 chyb v konzoli, 0 porušení CSP, 0 externích požadavků, žádné vodorovné posouvání; hra z klávesnice; zablokovaný `localStorage`; automatická detekce jazyka; dotykové cíle ≥ 44 px (kromě patičky).

## Zdroje

- Pagat.com: Muggins, Block, All Fives, Sniff, Fives and Threes, Matador, Bergen, Latin Partnership Dominoes, Mexican Train, Chicken Foot a stránky rodin (rodina fives, rodina train, párování matadorů, bodování Bergen). Pravidla byla přečtena a implementována podle textu; kde je zdroj nekonzistentní nebo mlčí, je volba označena ⚠.
- U kubánské, dominikánské a sebastopolské verze nebylo možné nahlédnout do žádného zdroje; netvrdí se, že jsou reprodukovány.

## Spuštění lokálně

Otevřete `index.html` v prohlížeči (server není potřeba). Pro opětovné sestavení z pracovních zdrojů: `node build.mjs`; pro testy: `node tests/fuzz.js <index.html> 500`, `node tests/scenarios.js <index.html>`, `node tests/layout.js <index.html>`, `node tests/i18n-check.js` (skripty jsou v pracovním adresáři, mimo publikovaný balíček).

## Historie / Changelog

### 1.2.7 — 2026-10-23
- Klíče úložiště nyní nesou předponu aplikace (`domino-fara-frontiere.prefs`); stávající data (předvolby, motiv a statistiky) se při spuštění automaticky migrují a staré kopie `.fff.json` lze stále importovat.
- fff-kit 1.2.0: opraveno úložiště bez předpony

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 se 600 000 iteracemi, ochrana proti clickjackingu.

- 1.2.3 — 2026-10-22: vyladění mobilního zobrazení a přístupnosti: text alespoň 12 px a dotykové cíle alespoň 24 px. viditelný klávesnicový fokus na každém ovládacím prvku.
- 1.2.2 — 2026-10-22: **oprava**: sekce zdrojů je nyní přeložena do každého jazyka.
- 1.2.1 — 2026-10-19: všech 15 listů atlasu (název, původ, popis, pravidla, aproximace; asi 21 000 znaků) je přeloženo do fr, it, es, pt, de, hu; poznámka „text v angličtině“ se již nezobrazuje; vyhledávání prochází název a popis v aktuálním jazyce.
- 1.1.0 — 2026-10-14: Záloha a označování dat (fff-kit).

- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci (první číslovaná verze; v dialogu „O aplikaci“).

Kolo 7:
- Rozehraná hra (po prvním tahu), která není dokončena, nyní při opětovném načtení nebo zavření stránky žádá o potvrzení prohlížeče (`beforeunload`), abyste hru omylem neztratili; po „konci hry“ a před prvním tahem se žádná otázka neobjeví. Hra se mezi návštěvami neukládá. Hash CSP přepočítán; axe-core = 0 porušení při 1280 a 360 px.
- Sada `tests/` a `build.mjs` z části „Spuštění lokálně“ zůstávají mimo publikovaný repozitář (uvedeno i tam); kontroly: `node --check`, jedna hra přes rozhraní, 0 chyb konzole/CSP.

Kolo 6:
- Nové: „Vrátit tah“ (U) se zásobníkem 40 stavů; hry s vrácením tahu jsou vyloučeny ze statistik. Počáteční motiv se řídí `prefers-color-scheme`, není-li uložen jiný. Záznam hry lze procházet z klávesnice (landmark s `tabindex`). Hash CSP přepočítán.
- Když jste zvolili kámen, který lze položit na dva konce, nad tlačítky cíle se nyní objeví viditelná zpráva „Zvolte, kam položit …“ (dříve byla jen stavová zpráva).
- Přístupnost: nadpisy karet v atlasu jsou h2 (správné pořadí pod h1), blok podpory je landmark `complementary`; axe-core = 0 porušení při 1280 a 360 px. Hash CSP skriptu byl přepočítán.
- Poznámka: testovací sada z README (`tests/`) a `build.mjs` nejsou v tomto repozitáři; po změně byly ověřeny `node --check`, jedna hra přes rozhraní a 0 chyb konzole/CSP.

## Licence

MIT — viz soubor `LICENSE`.

## Obchodní názvy

„Mexican Train“ a další názvy produktů mohou být ochrannými známkami svých držitelů; aplikace s nimi není nijak spojena a názvy se používají popisně pro tradiční pravidla domina.

## Autor

Alexandru-Ionuț Chiuță (Alexio).

## Nezávislý audit

Samostatný adversariální audit opravil: ruce v Draw, bodování Sniff, začínajícího hráče po blokaci v Latin 200, pád na statistikách poškozených v localStorage, ztrátu klávesnicového fokusu, náhradní řešení pro nelegální tah umělé inteligence. Spuštěno na finální verzi: nezávislý fuzz (řada + vlak), 135 scénářů, test skryté informace pro umělou inteligenci, 6000 hracích polí, RNG, i18n, plus testy autora sestavení.
