# Domino fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.3 · **Laste ĝisdatigita:** 22 novembro 2026

**Stato:** stabila; la revizio de 2026-10-27 aplikita (vidu CHANGELOG.md); unuigita loka plurludanta reĝimo estas **planita**, ankoraŭ ne realigita · **Senrete:** plena (neniuj retpetoj)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Domenatlaso kaj ludo kontraŭ loka artefarita inteligento: 10 ludeblaj variantoj (2–4 ludantoj, teamoj 2 kontraŭ 2 kie la regulo postulas) kaj 5 nur dokumentitaj eroj. Unu sola HTML-dosiero, senrete, sen dependecoj.

Ludeblaj (10): Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, Latin 2v2 (celo 100), Latin 200, Mexican Train. Nur en la atlaso (5): Chicken Foot, Bergen / Double Bergen, Five Up, All Threes, regionaj latinaj variantoj (Quinientos, Milo, Sudan).

**Vivanta apo:** https://chiuta.github.io/Domino-fara-frontiere/

![Ekrankopio: latina domentabulo, serpentuma linio kun markitaj finoj](screenshot.en.png)

## Kio ĝi estas

Atlaso de domeno (origino, reguloj, proksimumoj) kaj, por la realigitaj variantoj, ludotabulo kie vi ludas (loko 0) kontraŭ 1–3 AI-ludantoj. La regulmotoro estas apartigita de la interfaco en la sama dosiero, por ke ĝi estu testebla en Node. La interfaco kaj la atlasaj tekstoj disponeblas en 8 lingvoj (vidu "Lingvoj").

## Funkcioj

Nur tio, kio estas kontrolita en la kodo kaj en la testoj:

- 10 ludeblaj variantoj, parametrigita motoro por la "linio-ludoj" (Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, latina domeno) kaj aparta motoro por Mexican Train.
- Aroj duoblo-6 (28 stonoj), duoblo-9 (55; nur Matador) kaj duoblo-12 (91; Mexican Train kaj Matador). La invarianto 28/55/91 estas kontrolata ĉe ĉiu movo en la testoj.
- Grandaj SVG-stonoj, kun desegnitaj punktoj; ĉiu stono en la mano havas `aria-label` de la formo "5–3". Opcio "Ciferoj" anstataŭ punktoj.
- Serpentuma tabulo: la linio rompiĝas ĉe la rando per vertikale metita stono kaj ŝanĝas direkton; nul stonoj ekster la ekrano (kontrolite per 32 277 momentaĵoj je larĝoj de 8–26 kolumnoj, sen interkovroj kaj sen superado de la larĝo); rulumado kaj zomado (−, adapti, +), ankaŭ je 390 px.
- Spinilo kun kvar brakoj (All Fives, Sniff); personaj trajnoj, la meksika trajno, markiloj kaj malfermitaj duobloj (Mexican Train).
- Unua ludanto: la plej alta duoblo en la manoj (aŭ 6-6 en latina domeno); preno el la stoko kie la regulo permesas; blokita ludo (neniu povas plu ludi): venkas tiu, kiu restas kun plej malmultaj punktoj, laŭ la poentada regulo de ĉiu varianto (priskribita en la folio de la varianto).
- AI je tri niveloj, kiuj vere malsamas (vidu "Limoj"): 1 hazarda/avida, 2 heŭristikoj, 3 kalkulas la ludatajn stonojn kaj el pasoj konkludas, kion kontraŭulo ne havas. La AI laboras nur kun la publika vido + sia propra mano.
- **AI-niveloj kontrolitaj per simulado** (`tests/niveluri-sim.test.mjs`, 60 unu-kontraŭ-unuaj ludoj por varianto, lokoj alternataj, 2026-10-27; la 4-ludantaj latinaj variantoj ne estas simulataj). Nivelo 3 venkas nivelon 1 en ĉiu varianto krom Fives and Threes: Block 58–2, Draw 57–3, Matador 48–12, All Fives 47–13, Muggins 45–15, Sniff 51–9, Mexican Train 58–2 (ĉiuj z ≥ 3,8); en Fives and Threes 34–26 (z = 1,0, ne signifa — konforme al la atlasa noto, ke la niveloj tie estas preskaŭ egalaj). Nivelo 2 venkas nivelon 1 signife en Block, Draw, Matador kaj Mexican Train, sed **ne** en All Fives (36–24), Muggins (34–26), Sniff (33–27) kaj Fives and Threes (28–32). Nivelo 3 venkas nivelon 2 signife en Block, Draw, Matador, All Fives kaj Sniff; en Muggins (z = 2,1) kaj Fives and Threes (z = 1,8) la diferenco estas sub la sojlo 2,58.
- Helpo (H), eksplicita reĝimo "montri la manojn de la AI" nur por lernado, laŭvola semo por reprodukteblaj ludoj, lokaj statistikoj, hela/malhela etoso (je la unua malfermo oni sekvas la sisteman preferon), 3 tekstograndoj, aŭtomata ludo de la sola movo (preno/paso).
- "Malfari movon" (butono aŭ klavo U): revenas al la stato antaŭ via lasta movo (ĝis 40 paŝoj, inkluzive de la AI-movoj faritaj intertempe; la stato estas klonita, ne rekalkulita). Ludo, en kiu vi uzis malfaron, ne kalkuliĝas en la statistikoj.
- Hazardo: `crypto.getRandomValues` kun rifuza specimenado; kun semo, mulberry32 (sama specimenado). Miksado de Fisher–Yates.
- Alirebleco: plena klavara ludo, `aria-live` ĉe la stato, videbla fokuso, tuŝceloj ≥ 44 px (mezuritaj je 390 px; escepto: la butonoj en la donaca piedo, ~29 px), klavara fokuso konservita post ĉiu movo, kontrasto ≥ 4,5:1 (mezurita ĉe la kolorparoj de ambaŭ etosoj), `prefers-reduced-motion`, neniu horizontala rulumo je 390 px, `<noscript>`, dinamika `lang`.

## Variantoj

| Varianto | Ludebla? | ⚠ Proksimumoj (mallonge; la plena teksto estas en la folio ene de la apo) |
|---|---|---|
| Block (sen preno) | jes | – |
| Draw (preno el la stoko) | jes | Manoj 7/7/6 (2/3/4 ludantoj), rezervo de 2 stonoj (Pagat); ⚠ libervola preno ne estas permesata (oni prenas nur kiam oni ne povas ludi) |
| All Fives (kun spinilo) | jes | ⚠ la brakoj 3–4 malfermiĝas nur post kiam la spinilo havas ambaŭ flankojn kovritaj (usona uzado); rondigo al 5 sur la sumo, ne stono post stono; kun 3 ludantoj, egalo dividas duonon rondigitan malsupren |
| Muggins (All Fives sen spinilo) | jes | ⚠ la fonto estas nekonsekvenca; elektiĝis "kiu elludas, kolektas"; sen teamoj |
| Sniff | jes | la usona varianto (transversa Sniff = spinilo); la flankaj finoj de la spinilo estas kalkulataj dum ili estas liberaj (la ekzemplo 8/14/15 ĉe Pagat kontrolita); ⚠ rondigo kaj blokado ne specifitaj de la fonto; sen teamoj |
| Fives and Threes | jes | ⚠ sen teamoj ("chip out" ĉe partneroj); komencas per la plej alta duoblo anstataŭ per lotado; AI: la niveloj ne malsamas mezureble |
| Matador (sumo 7) | jes | ⚠ la matadoroj por duoblo-9/12 estas ekstrapolitaj; la fonto priskribas nur 4 ludantojn (2–3 estas etendo); la mano de 7 stonoj ankaŭ ĉe duoblo-9/12; la elektita pasa regulo: "oni prenas ĝis oni povas ludi aŭ restas 2 stonoj" |
| Latina domeno en teamoj 2v2, venezuela stilo, celo 100 | jes | ⚠ la meksika versio (malsamaj reguloj de blokado/komenco) ne estas realigita; nur la varianto priskribita ĉe Pagat; la kuba/dominika ne estas reproduktitaj; sen "refaro de mano", sen bonusoj capicúa/chuchazo/dominao |
| Latina domeno 200 | jes | ⚠ nek pura FID nek pura "Doscientos" (hibrido); post blokado komencas la ludanto kun la plej malmultaj punktoj el la venkinta teamo; malfermo per 6-6 (FID elektas per prenado de stonoj); sen "Quinientos" kaj "Chiva" |
| Mexican Train (duoblo-12, personaj trajnoj) | jes | ⚠ 2–4 ludantoj (la fonto permesas 10); 1, 3 aŭ 13 raŭndoj; la malplena duoblo je 50 nur kiel opcio; AI: niveloj 2 kaj 3 estas same fortaj |
| Chicken Foot | nur atlaso | ne realigita (arba aranĝo) |
| Bergen / Double Bergen | nur atlaso | la poentado de Bergen ne estas realigita |
| Five Up | nur atlaso | la plenaj reguloj ne estis kontrolitaj |
| All Threes | nur atlaso | ne realigita aparte |
| Regionaj latinaj variantoj (Quinientos, Milo, Sudan) | nur atlaso | – |

"Colour dominoes" (ambigua termino) kaj Sebastopol ne estas inkluzivitaj (la fonta paĝo ne povis esti konsultita; nenio estas aserta pri ili).

**La elektita latina varianto.** Latina duopa domeno estas ludata en pluraj regionaj versioj. Realigitaj estis la venezuela/meksika versio priskribita ĉe Pagat (celo 100, fine la venkinto prenas la punktojn de la restintaj stonoj de la kontraŭuloj) kaj la versio 200 (FID/"Doscientos", ĉiuj restintaj punktoj estas adiciataj, la venkinto de la mano malfermas la sekvan). La terminoj: "pase" = sindeteno de movo; "pase mutual" = tranque, tio estas la blokado, en kiu neniu povas plu ludi (venkas la teamo kun malpli da punktoj, egalo donas neniujn punktojn); "capot" = venko kun la kontraŭuloj je nulo (difino elektita ĉi tie, ne federacia normo).

## Uzogvidilo

1. En la **Atlaso**, elektu varianton kaj premu "Ludi". "Reguloj" montras la originon, la regulojn kaj la proksimumojn.
2. En la agorda fenestro elektu la nombron de ludantoj, la teamojn (ĉe 4), la AI-nivelon, eventuale semon; premu "Ludi".
3. Kiam estas via vico, la ludeblaj stonoj estas levitaj kaj emfazitaj. Premu stonon; se ĝi havas solan celon, ĝi estas ludata tuj, alie vi elektas la celon per la butonoj sub la mano aŭ premante markitan finon sur la tabulo.
4. Se vi ne havas movon: "Preni" (D) aŭ "Pasi" (P). Kun "Aŭtomata" ŝaltita, la sola movo okazas aŭtomate post unu sekundo.
5. Mexican Train: via unua vico povas esti ĉeno de stonoj sur via trajno, poste "Fini vicon" (E). Duoblo postulas plian stonon; malfermita duoblo devas esti satisfaktata. Kiam vi pasas, vi metas vian markilon sur la trajnon.
6. Klavaro: Tab al la mano, sagoj inter stonoj, Enter por ludi; D, P, E, H (helpo), U (malfari movon). Esc fermas la fenestrojn.
7. La butonoj en la angulo: lingvo, etoso, tekstogrando, ciferoj, aŭtomata, statistikoj, pri. Zomo sur la tabulo: −, ⤢, +.

## Lingvoj

La interfacaj elementoj (butonoj, mesaĝoj, protokolo, rezultoj) estas en la rumana, angla, franca, itala, hispana, portugala, germana kaj hungara, kun ŝaltilo kaj aŭtomata detekto. **La longaj atlasaj tekstoj (origino, priskribo, reguloj, proksimumoj de ĉiuj 15 folioj) estas tradukitaj al ĉiuj 8 lingvoj, kaj la serĉo kovras la nomon kaj la priskribon en la nuna lingvo. Lasitaj kiel ili estas: la listo de fontoj (citaĵoj/URL-oj; ĝia dua linio restas rumana) kaj la terminoj de la latina domeno (pase, tranque, capot), konservitaj kiel en la fonto. La tradukoj al la franca, itala, hispana, portugala, germana kaj hungara estas aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj.** La pariteco de la tradukŝlosiloj estas kontrolata per skripto (`tests/i18n-check.js`: 180 ŝlosiloj × 7 lingvoj, sen mankoj, samaj lokokupiloj).

## Privateco kaj reto

Neniu telemetrio, neniuj retpetoj, neniu `fetch`, neniu `eval`. CSP: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'` (la skripto estas ligita per haŝo; `style-src 'unsafe-inline'` estas necesa por la enlinia stilo kaj por la subtena bloko). Preferoj kaj statistikoj estas konservataj en `localStorage` (ŝlosilo `domino-fara-frontiere.prefs`), alirata nur en `try/catch`; sen ĝi la apo funkcias (testite kun blokita `localStorage`). `innerHTML` estas uzata nur por SVG generita el entjeroj kaj ĉenoj pasigitaj tra `esc()`. La sola eksteraj ligiloj estas Buy Me a Coffee en la subtena bloko (`rel="noopener"`), kopiitaj identaj el la aliaj deponejoj.

## Limoj kaj avertoj

- **AI**: ĝi ne havas aliron al la manoj de aliaj. Nivelo 1: hazarda (aŭ avida laŭ punktoj en la ludoj poentantaj sur la finoj). Nivelo 2: heŭristikoj (punktoj, fleksebleco, duobloj, konservo de la matadoroj). Nivelo 3: aldone kalkulas la ludatajn stonojn, el pasoj konkludas, kion kontraŭulo ne havas, kaj taksas la probablon, ke la kontraŭuloj pasos. La mezurita forto (300 ludoj, lokoj alternataj): nivelo 3 venkas nivelon 1 en 54–98% de la ludoj (laŭ varianto) kaj nivelon 2 en 52–76%; nivelo 2 venkas nivelon 1 en 48–98%. **Esceptoj**: en Fives and Threes la niveloj estas praktike egalaj (~50%), kaj en Mexican Train niveloj 2 kaj 3 estas same fortaj (44% por nivelo 3 kontraŭ 2), ambaŭ klare venkas nivelon 1 (80–85%). La reĝimo "montri la manojn de la AI" estas eksplicita kaj nur por lernado; la AI ĉiuokaze ne rigardas vian manon.
- La reguloj de iuj ludoj malsamas de regiono al regiono; la faritaj elektoj estas en la kolumno ⚠ kaj en la folioj ene de la apo.
- Ĝi ne estas vetilo kaj ne havas oficialan valoron por federacioj.
- La interfaco estis vide kontrolita en Chromium (1280×800 kaj 390×844); ĝi ne estis testita en Safari, Firefox aŭ per veraj ekranlegiloj.
- Reta plurludanta reĝimo ne estis realigita (kaj ne estos: la apo ne havas reton).

## Testoj

Ĉio sekva estis farita sur la fina `index.html` (la skriptoj estas konservataj ekster la pakaĵo):

- **Ludoj AI kontraŭ AI**, 500 ludoj por agordo, validigitaj paŝo post paŝo de sendependa leĝeco-validigilo (reimplementita el la reguloj, sen kodo el la motoro): Block 2/3/4, Draw 2/3/4, Matador duoblo-6/9/12 je 2/3/4, All Fives 2/3/4 + teamoj, Muggins 2/3/4, Sniff 2/3/4, Fives and Threes 2/3/4, Latin 100 kaj Latin 200; Mexican Train 2/3/4 × 500 ludoj × 13 raŭndoj (19 500 raŭndoj). Rezulto: **0 malsukcesoj** (neniuj motoraj blokiĝoj, neniuj kontraŭleĝaj movoj, la invarianto 28/55/91 ĉe ĉiu movo, manoj kaj stoko identaj al la validigilo, la finaj punktoj egalaj al la sendepende kalkulitaj, la venko ĉe la fino de la mano identa).
- **Mane skribitaj scenaroj**: 227 kontroloj, 0 malsukcesoj (poentado sur la finoj ĉe All Fives / Muggins / Fives and Threes, inkluzive de duoblo ĉe la fino, spinilo kaj foresto de spinilo; Mexican Train: malfermitaj duobloj sur la propra trajno, sur alies markita/nemarkita kaj sur la meksika, unua vico, markiloj, blokado, la malplena duoblo je 50, 13 raŭndoj; AI sen aliro al la manoj).
- **Aranĝo de la tabulo**: 32 277 momentaĵoj, 12,7 milionoj da kontroloj (neniuj interkovroj, neniu superado de la larĝo, ĝusta nombro de stonoj), larĝoj de 8 ĝis 26 kolumnoj.
- **UI** (Playwright + Chromium): unu kompleta ludo ludita tra la interfaco por ĉiu varianto je 1280 px kaj 390 px, 0 konsolaj eraroj, 0 CSP-malobservoj, 0 eksteraj petoj, neniu horizontala rulumo; klavara ludo; blokita `localStorage`; aŭtomata detekto de lingvo; tuŝceloj ≥ 44 px (krom la piedo).

## Fontoj

- Pagat.com: Muggins, Block, All Fives, Sniff, Fives and Threes, Matador, Bergen, Latin Partnership Dominoes, Mexican Train, Chicken Foot kaj la paĝoj de familioj (fives-familio, train-familio, matador-kongruo, Bergen-poentado). La reguloj estis legitaj kaj realigitaj laŭ la teksto; kie la fonto estas nekonsekvenca aŭ silentas, la elekto estas markita per ⚠.
- Por la kubaj, dominikaj kaj Sebastopol-versioj neniu fonto povis esti konsultita; ne estas aserte, ke ili estas reproduktitaj.

## Loka rulado

Malfermu `index.html` en retumilo (ĝi ne bezonas servilon). Por rekonstrui el la laborfontoj: `node build.mjs`; por testoj: `node tests/fuzz.js <index.html> 500`, `node tests/scenarios.js <index.html>`, `node tests/layout.js <index.html>`, `node tests/i18n-check.js` (la skriptoj estas en la laborujo, ekster la eldonita pakaĵo).

## Historio / Changelog

### 1.2.7 — 2026-10-23
- La konservŝlosiloj nun portas la prefikson de la apo (`domino-fara-frontiere.prefs`); ekzistantaj datumoj (preferoj, etoso kaj statistikoj) estas migrataj aŭtomate ĉe starto, kaj malnovaj `.fff.json`-kopioj ankoraŭ povas esti importataj.
- fff-kit 1.2.0: neprefiksa konservado riparita

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: tuŝceloj kaj minimuma tekstogrando.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

- 1.2.3 — 2026-10-22: poluro por poŝtelefonoj kaj alirebleco: teksto almenaŭ 12 px kaj tuŝceloj almenaŭ 24 px. videbla klavara fokuso sur ĉiu kontrolilo.
- 1.2.2 — 2026-10-22: **riparo**: la fontosekcio nun estas tradukita en ĉiun lingvon.
- 1.2.1 — 2026-10-19: ĉiuj 15 atlasaj folioj (nomo, origino, priskribo, reguloj, proksimumoj; ĉirkaŭ 21 000 signoj) estas tradukitaj al fr, it, es, pt, de, hu; la noto "teksto en la angla" ne plu aperas; la serĉo kovras la nomon kaj priskribon en la nuna lingvo.
- 1.1.0 — 2026-10-14: Savkopio kaj etikedado de datumoj (fff-kit).

- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la apo (unua numerita versio; en la dialogo "Pri").

Raŭndo 7:
- Ludo, kiu komenciĝis (post la unua movo) kaj ne finiĝis, nun postulas la konfirmon de la retumilo ĉe reŝargo aŭ fermo de la paĝo (`beforeunload`), por ke vi ne perdu la ludon hazarde; post "ludo finita" kaj antaŭ la unua movo neniu demando aperas. La ludo ne estas konservata inter vizitoj. La CSP-haŝo rekalkulita; axe-core = 0 malobservoj je 1280 kaj 360 px.
- La kolekto `tests/` kaj `build.mjs` el la sekcio "Loka rulado" restas ekster la eldonita deponejo (dirite ankaŭ tie); kontroloj: `node --check`, unu ludo tra la interfaco, 0 konsolaj/CSP-eraroj.

Raŭndo 6:
- Nova: "Malfari movon" (U) kun stako de 40 statoj; ludoj kun malfaro estas ekskluditaj el la statistikoj. La komenca etoso sekvas `prefers-color-scheme` se neniu alia estas konservita. La ludprotokolo povas esti rulumata per klavaro (landmark kun `tabindex`). La CSP-haŝo rekalkulita.
- Kiam vi elektis stonon, kiu povas esti metita ĉe du finoj, nun aperas videbla mesaĝo "Elektu kie meti …" super la celbutonoj (antaŭe estis nur la statmesaĝo).
- Alirebleco: la kartaj titoloj en la atlaso estas h2 (ĝusta ordo sub h1), la subtena bloko estas `complementary` landmark; axe-core = 0 malobservoj je 1280 kaj 360 px. La CSP-haŝo de la skripto rekalkulita.
- Noto: la testaro el la README (`tests/`) kaj `build.mjs` ne estas en tiu ĉi deponejo; post la ŝanĝo kontrolitaj estis `node --check`, unu ludo tra la interfaco kaj 0 konsolaj/CSP-eraroj.

## Licenco

MIT — vidu la dosieron `LICENSE`.

## Komercaj nomoj

"Mexican Train" kaj aliaj produktonomoj povas esti varmarkoj de siaj posedantoj; la apo ne estas asociita kun ili, kaj la nomoj estas uzataj priskribe por tradiciaj domenaj reguloj.

## Aŭtoro

Alexandru-Ionuț Chiuță (Alexio).

## Sendependa revizio

Aparta kontraŭstara revizio korektis: la manojn en Draw, la poentadon de Sniff, la komencan ludanton post blokado en Latin 200, kraŝon pro difektitaj statistikoj en localStorage, perdon de klavara fokuso, rezervon por kontraŭleĝa movo de la AI. Farita sur la fina versio: sendependa fuzz (linio + trajno), 135 scenaroj, test pri kaŝita informo por la AI, 6000 tabuloj, RNG, i18n, plus la testoj de la konstruanto.
