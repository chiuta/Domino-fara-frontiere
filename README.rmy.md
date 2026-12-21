# Domino fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.2.3 · **Ultimo neverimos:** 2026-11-22

**Statuto:** stabilo; o dikhipe katar 2026-10-27 si pherdo (dikh CHANGELOG.md); o jekhutno khelipe o but ploske pe jekh than si **planuimé**, ma na si ancă kerdo · **Offline:** pherdo (nane kerutne pe rețea)

Ćhibă le interfațăqe: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh atlaso le dominoqo thaj jekh khelipe maškar jekh lokalno AI: 10 felurimata save šaj khelen (2–4 khelutne, ekipe 2 maškar 2 kaj o niamo trubuj) thaj 5 sade dokumentuime. Jekh sluno HTML-fișieri, offline, bi dependențe.

Šaj khelen (10): Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, Latin 2v2 (ținta 100), Latin 200, Mexican Train. Numa atlaso (5): Chicken Foot, Bergen / Double Bergen, Five Up, All Threes, regionalo Latin felurimata (Quinientos, Milo, Sudan).

**Živo aplikații:** https://chiuta.github.io/Domino-fara-frontiere/

![Fotografia le ekranoskiri: jekh Latin domino astali, jekh linia save phiren sar o sap, le agorenca sikade](screenshot.en.png)

## So si

Jekh atlaso le dominoqo (iranipe, niamurea, aproximări) thaj, vaś o felurimata save si kerde, jekh khelipnaskiri astali kaj tu kheles (than 0) maškar 1–3 AI-khelutne. O motori le niamengo si dulmutno katar o interfață ando jekh fișieri, kaj te šaj te probuil pe ando Node. O interfață thaj o teksturi le atlasoskere si ando 8 ćhiba (dikh „Ćhiba”).

## Šajipnasa

Numa so si verificuime ando kodo thaj ando testurea:

- 10 felurimata save šaj khelen, jekh motori parametrizuime vaś o khelimata „ando linia” (Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, Latin domino) thaj jekh dulmutno motori vaś o Mexican Train.
- Seturi double-6 (28 plăcuțe), double-9 (55; numa Matador) thaj double-12 (91; Mexican Train thaj Matador). O invariantó 28/55/91 si verificuime ando testurea ko sako dromo.
- Bare SVG-plăcuțe, le punktencar ćhinde; sako plăcuța ando vast si la jekh `aria-label` sar „5–3”. Jekh opțiuni „Cifre” ando than le punktengo.
- Astali save phirel sar o sap: i linia phagjol ko kraj anda jekh plăcuța thodi vertikalo thaj paruvel o drom; zero plăcuțe avri andar o ekrano (verificuime ko 32.277 snapshoturi ko lățimi katar 8–26 coloane, bi pe-pe thodipe thaj bi nikaripe avri andar i lățimi); derulare thaj mărire (−, potrivire, +), vi ko 390 px.
- Spinneri le štarenca vasta (All Fives, Sniff); personalo trenuri, o mexicano trenu, markeri thaj putarde dubluri (Mexican Train).
- O primo khelutno: o maj baro dublu ando vasta (vaj 6-6 ando Latin domino); lipe andar o boneyard kaj o niamo muk; blocuime khelipe (khonik na maj šaj te khelel): ghelo kon si les o maj cit punktea mukhle, le niamenca vaś punktuipe vaś sako felurimo (zumavdo ando kartela le felurimaskiri).
- AI ko trin niveluri save čače si diferite (dikh „Limite”): 1 hazardo/lakomo, 2 euristike, 3 ginavel o plăcuțe khelde thaj anda o pase ćhinel so nane jekhe protivnikose. O AI kerel buti numa le publično dikhipnaha + piri vlastiti vast.
- **O niveluri le AI-eskere verificuime prin simulare** (`tests/niveluri-sim.test.mjs`, 60 khelimata jekh-jekhese ko felurimo, o thana paruvde, 2026-10-27; o Latin felurimata vaś 4 khelutne na si simuluime). O nivelu 3 phagel o nivelu 1 ando sako felurimo avral Fives and Threes: Block 58–2, Draw 57–3, Matador 48–12, All Fives 47–13, Muggins 45–15, Sniff 51–9, Mexican Train 58–2 (sa z ≥ 3,8); ando Fives and Threes 34–26 (z = 1,0, na si semnificativo — kana si thaj o notă ando atlaso kaj o niveluri si dur sar jekh); O nivelu 2 phagel semnificativo o nivelu 1 ando Block, Draw, Matador thaj Mexican Train, ali **na** ando All Fives (36–24), Muggins (34–26), Sniff (33–27) thaj Fives and Threes (28–32). O nivelu 3 phagel semnificativo o nivelu 2 ando Block, Draw, Matador, All Fives thaj Sniff; ando Muggins (z = 2,1) thaj Fives and Threes (z = 1,8) i diferența si tala o prago 2,58.
- Ndipe (H), jekh sikado režimo „sikav o vasta le AI-eskere” numa vaś siklipe, jekh opționalo seminția vaś khelimata so šaj te repetin pe, lokalno statistiki, ćerdo/kalo tema (ko primo putaripe si ando sistemo i preferința), 3 mărimi le tekstoske, automato khelipe le jekhe mutarimaskoro (lipe/pas).
- „Anulim o mutaripe” (buton vaj o klapa U): irisarel ko stărto angle ćiro palutno mutaripe (ji ko 40 pasuri, vi le AI-eskere mutaripen kerde maškar; o stărto si klonuime, na iranipe ginavdo). O khelipe kaj tu ličaras anulim na si ginavdo ando statistiki.
- Hazardo: `crypto.getRandomValues` le rejection sampling-ea; le seminția, mulberry32 (o ista sampling). Amestekipe Fisher–Yates.
- Accesibilitate: pherdo khelipe katar tastatura, `aria-live` ko statuto, vizibilo fokus, ținte atingerea ≥ 44 px (măsuruime ko 390 px; avrijal: o butoane ando footer le donațiengo, ~29 px), o fokus le tastaturaqo pašol pal sako mutaripe, kontrasto ≥ 4,5:1 (măsuruime ko perechi le rangengo vaś duj o teme), `prefers-reduced-motion`, bi orizontalo derulare ko 390 px, `<noscript>`, dinamicno `lang`.

## Felurimata

| Felurimo | Šaj khelen? | ⚠ Aproximări (pe scurt; o pherdo tekstu si ando kartela andi aplikații) |
|---|---|---|
| Block (bi lipe) | va | – |
| Draw (lipe andar o boneyard) | va | Vasta 7/7/6 (2/3/4 khelutne), jekh rezerva anda 2 plăcuțe (Pagat); ⚠ o lipe pe dji nane muklo (lel numa kana na šaj te khelel) |
| All Fives (le spinner-ea) | va | ⚠ o vasta 3–4 putren numa pala so o spinneri si les duj rig phandle (amerikano ușo); rotunjire ko 5 pe o total, na plăcuța pe plăcuța; le 3 khelutnenca, jekh egalitate phagel o jumătate rotunjime tele |
| Muggins (All Fives bi spinner) | va | ⚠ o izvoro na si konsistento; si alosardo „kon iklel lel”; bi ekipe |
| Sniff | va | o amerikano felurimo (Sniff transversalo = spinneri); o rigaqe agora le spinneroskere si ginade sar si les mukhle (o ekzemplo 8/14/15 ko Pagat verificuime); ⚠ rotunjire thaj blocarea na si phenime ando izvoro; bi ekipe |
| Fives and Threes | va | ⚠ bi ekipe („chip out” ko partnerea); putrel le maj baro dublu ando than le tragerea ko sorți; AI: o niveluri na si diferite ando mod măsurabilo |
| Matador (suma 7) | va | ⚠ o matadorea vaś double-9/12 si extrapolime; o izvoro describel numa 4 khelutnen (2–3 si jekh extensiune); o vast anda 7 plăcuțe vi ko double-9/12; o niamo le pasoske alosardo: „lel ji kana šaj te khelel vaj ji kana mukhle 2 plăcuțe” |
| Latin domino ando ekipe 2v2, venezuelano stilo, ținta 100 | va | ⚠ i mexicano versia (aver niamurea vaś blocare/start) na si kerdi; numa o felurimo describuime ko Pagat; o cubano/dominicano na si repetime; bi „refacerea le vastesko”, bi bonusi capicúa/chuchazo/dominao |
| Latin domino 200 | va | ⚠ na si FID curato, na si curato „Doscientos” (jekh hibridu); pala blocare, startil o khelutno le maj cit punktenca andar i ekipa so ćidel; putrel le 6-6 (o FID alel prin tragerea plăcuțengi); bi „Quinientos” thaj „Chiva” |
| Mexican Train (double-12, personalo trenuri) | va | ⚠ 2–4 khelutne (o izvoro muk 10); 1, 3 vaj 13 ture; o dublu goli le 50 numa sar opțiuni; AI: o niveluri 2 thaj 3 si jekhutne zuralo |
| Chicken Foot | numa atlaso | na si kerdo (aranjare sar kaštesko rukh) |
| Bergen / Double Bergen | numa atlaso | o punktuipe Bergen na si kerdo |
| Five Up | numa atlaso | o pherdo niamurea na si verificuime |
| All Threes | numa atlaso | na si kerdo dulmutnes |
| Regionalo Latin felurimata (Quinientos, Milo, Sudan) | numa atlaso | – |

„Colour dominoes” (jekh termeno bi ćaćipe) thaj Sebastopol na si ande (i pagina-izvoro na šaj te dikhel pe; ništo na si phenimo pa lende).

**O alosardo Latin felurimo.** O Latin domino le partnerenca khelel pe ando but regionalo versii. Si kerdi i venezuelano/mexicano versia describuime ko Pagat (ținta 100, ando agor o phagado lel o punktea le protivnikengere plăcuțen mukhlen) thaj i versia 200 (FID/„Doscientos”, sa o punktea mukhle si ćidime, o phagado le vastesko putrel o aver); o termenea: „pase” = te na kerel mutaripe; „pase mutual” = tranque, kodo si o blocare kana khonik na maj šaj te khelel (i ekipa le maj cit punktenca phagel, jekh egalitate na del punktea); „capot” = phagipe kana o protivnikea si zero (jekh definiția alosardi kaj, na jekh federalo norma).

## Ghid le khelutnesko

1. Ando **Atlaso**, alos jekh felurimo thaj dab „Khel”. „Niamurea” sikavel o iranipe, o niamurea thaj o aproximări.
2. Ando prozoro le setăriengo alos o numero le khelutnengo, o ekipe (ko 4), o nivelu le AI-esko, opționalo jekh seminția; dab „Khel”.
3. Kana si ćiro rindo, o plăcuțe save šaj te khelen pe uštyaren thaj sikaven pe. Dab jekh plăcuța; te si la jekh sluno than, si khelde pe duma; aver, alosares o than le butonenca tala o vast vaj dabindoj jekh sikado kraj ando astali.
4. Te nane tut mutaripe: „Lel” (D) vaj „Pas” (P). Le „Auto” phandlo, o jekhutno mutaripe kerel pe automato palal jekh sekunda.
5. Mexican Train: ćiro primo rindo šaj te avel jekh sirma plăcuțengi pe ćiro trenu, pala „Agorisar o rindo” (E). Jekh dublu trubuj jekh avri plăcuța; jekh putardo dublu trubuj te si pherdo. Kana den pas, thos ćiro marker pe o trenu.
6. Tastatura: Tab ko vast, strelițe maškar o plăcuțe, Enter te khel; D, P, E, H (ndipe), U (anulim o mutaripe). Esc phandel o prozoria.
7. O butoane ando kolțo: ćhib, tema, mărimi le tekstoske, cifre, auto, statistiki, pal. Mărire ko astali: −, ⤢, +.

## Ćhiba

O elementea le interfațaqe (butoane, mesaje, jurnalo, rezultate) si ando română, anglikani, franțuzitiko, italikani, spaniolitiko, portugalitiko, nemțeskí thaj ungrikani ćhib, le jekh paruvdutno thaj automato descoperire. **O lungo teksturi le atlasoskere (iranipe, descriere, niamurea, aproximări vaś sa o 15 kartelă) si paruvde ando sa o 8 ćhiba, thaj o căutare cuprinzel o anav thaj i descriere ando akanutni ćhib. Mukhle sar si: i lista le izvorengi (citatea/URL-ia; i dujto rig lakri ačhel ando română) thaj o termenea le Latin dominoske (pase, tranque, capot), pašle sar ando izvoro. O paruvdipe ando franțuzitiko, italikani, spaniolitiko, portugalitiko, nemțeskí thaj ungrikani si automate thaj na si verificuime katar manușa so vorbin len sar mamaćhib.** I paritatea le paruvdipaskere cheile si verificuime le jekhe skriptoha (`tests/i18n-check.js`: 180 cheile × 7 ćhiba, bi gaurea, o isto placeholder-ia).

## Privatnost thaj rețea

Bi telemetria, bi kerutne pe rețea, bi `fetch`, bi `eval`. CSP: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'` (o skripto si phandlo prin hash; `style-src 'unsafe-inline'` trubul vaś o stilo inline thaj vaś o bloko le sprijinesko). O preferințe thaj o statistiki ačhen ando `localStorage` (cheia `domino-fara-frontiere.prefs`), pašle numa ando `try/catch`; bi lestar i aplikații kerel buti (zumavdi le `localStorage` phandlo). `innerHTML` si ličardo numa vaś SVG kerdo anda integera thaj stringuri so si ćhide prin `esc()`. O sluno avrutne legaturi si Buy Me a Coffee ando bloko le sprijinesko (`rel="noopener"`), kopiime isto anda aver repozitorii.

## Limite thaj avertismente

- **AI**: nane les drom ko vasta le averengere. Nivelu 1: hazardo (vaj lakomo pe punktea ando khelimata save punktuin pe o agorea). Nivelu 2: euristike (punktea, flexibilitate, dubluri, te ćhal o matadorea). Nivelu 3: avri kaj, ginavel o plăcuțe khelde, anda o pase ćhinel so nane jekhe protivnikose, thaj preuil i probabilitatea kaj o protivnikea den pas. O măsuruime zor (300 khelimata, o thana paruvde): o nivelu 3 phagel o nivelu 1 ando 54–98% khelimata (pala o felurimo) thaj o nivelu 2 ando 52–76%; o nivelu 2 phagel o nivelu 1 ando 48–98%. **Avrijal**: ando Fives and Threes o niveluri si practico jekhutne (~50%), thaj ando Mexican Train o niveluri 2 thaj 3 si jekhutne zuralo (44% vaś nivelu 3 pe 2), duj phagen sikado o nivelu 1 (80–85%). O režimo „sikav o vasta le AI-eskere” si sikado thaj numa vaś siklipe; o AI vi aćhavtar na dikhel ćiro vast.
- O niamurea le nekobor khelimatengere si diferite katar regiuni ko regiuni; o alosarde si ando kolona ⚠ thaj ando kartelă andi aplikații.
- Na si instrumento vaś pariuri thaj nane les oficialo valoare vaś federații.
- O interfață si verificuime vizualo ando Chromium (1280×800 thaj 390×844); na si zumavdo ko Safari, Firefox vaj le čače cititorea le ekranoskere.
- O režimo multiplayer ande rețea na si kerdo (thaj na ka avel: i aplikații nane la rețea).

## Testurea

Sa so avel tela si phirdo pe o agorutno `index.html` (o skripturi ačhen avri andar o pacheto):

- **Khelimata AI maškar AI**, 500 khelimata ko konfigurația, verificuime pas pa pas anda jekh nezavisimo validatori le legalitateski (kerdo palal pe o niamurea, bi kodo anda o motori): Block 2/3/4, Draw 2/3/4, Matador double-6/9/12 ko 2/3/4, All Fives 2/3/4 + ekipe, Muggins 2/3/4, Sniff 2/3/4, Fives and Threes 2/3/4, Latin 100 thaj Latin 200; Mexican Train 2/3/4 × 500 khelimata × 13 ture (19.500 ture). Rezultato: **0 greșeli** (bi blocuri le motoroskere, bi ilegalo mutaripe, o invariantó 28/55/91 ko sako mutaripe, o vasta thaj o boneyard jekhutne le validatoreha, o agorutne punktea jekhutne le nezavisimo ginavdenca, o phagipe ko agor le vastesko jekhutno).
- **Scenarii ćhinde le vastenca**: 227 verificări, 0 greșeli (punktuipe ko agorea ando All Fives / Muggins / Fives and Threes, vi jekh dublu ko agor, spinneri thaj lipsa le spinnerosko; Mexican Train: putarde dubluri pe piro trenu, pe averesko sikado/na sikado thaj pe o mexicano, o primo rindo, markeri, bloko, o dublu goli le 50, 13 ture; AI bi drom ko vasta).
- **Aranjarea le astalesko**: 32.277 snapshoturi, 12,7 milioane verificări (bi pe-pe thodipe, bi nikaripe avri andar i lățimi, korekto numero plăcuțengo), lățimi katar 8 ji ko 26 coloane.
- **UI** (Playwright + Chromium): jekh pherdo khelipe khelde prin o interfață vaś sako felurimo ko 1280 px thaj 390 px, 0 greșeli ando konsola, 0 violări CSP, 0 avrutne kerutne, bi orizontalo derulare; khelipe katar tastatura; `localStorage` phandlo; automato descoperire le ćhibaki; ținte atingerea ≥ 44 px (avral o footer).

## Izvorea

- Pagat.com: Muggins, Block, All Fives, Sniff, Fives and Threes, Matador, Bergen, Latin Partnership Dominoes, Mexican Train, Chicken Foot thaj o paginé le familiengere (familia fives, familia train, matador matching, Bergen scoring). O niamurea si genne thaj kerde pal o tekstu; kaj o izvoro na si konsistento vaj ćuć, o alosardo si sikado le ⚠.
- Vaś o cubano, dominicano thaj Sebastopol versii khonik izvoro na šaj te dikhel pe; na si phenimo kaj si repetime.

## Te phires lokalno

Putar `index.html` ando jekh browseri (nane les trebuipe vaś server). Te kereš palpale katar o buti-izvorea: `node build.mjs`; vaś testurea: `node tests/fuzz.js <index.html> 500`, `node tests/scenarios.js <index.html>`, `node tests/layout.js <index.html>`, `node tests/i18n-check.js` (o skripturi si ando buti-direktorio, avri andar o publikuime pacheto).

## Istoria / Changelog

### 1.2.7 — 2026-10-23
- O cheile le thanestar akana si le prefixo le aplikațiaqo (`domino-fara-frontiere.prefs`); o datele so si (preferințe, tema thaj statistiki) si migruime automato ko start, thaj o phurane kopii `.fff.json` šaj ačhen importuime.
- fff-kit 1.2.0: thanestar bi prefixo, adrisardo

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: ținte atingerea thaj minimalo mărimi le tekstoske.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 le 600.000 iterații, apărare anti-clickjacking.

- 1.2.3 — 2026-10-22: lustruipe vaś mobilo thaj accesibilitate: tekstu minimum 12 px thaj ținte atingerea minimum 24 px. vizibilo fokus le tastaturaqo pe sako kontrolo.
- 1.2.2 — 2026-10-22: **adrisardo**: i secțiunea le izvorengi si akana paruvdi ando sako ćhib.
- 1.2.1 — 2026-10-19: sa o 15 kartelă le atlasoskere (anav, iranipe, descriere, niamurea, aproximări; ca. 21.000 semne) si paruvde ando fr, it, es, pt, de, hu; i notă „tekstu ando anglikani” na maj sikavel pe; o căutare cuprinzel o anav thaj i descriere ando akanutni ćhib.
- 1.1.0 — 2026-10-14: Backup thaj etichetare le datengi (fff-kit).

- 1.0.0 — 2026-10-12: i versia thaj i data le ultimo neverimaskiri si sikade ando aplikații (i prima numeruime versia; ando dialogo „Pal”).

Runda 7:
- Jekh khelipe so ćidja pe (pala o primo mutaripe) thaj na agorisardja pe akana mangel o confirmarea le browseroski kana irin pe i pagina vaj phandel pe (`beforeunload`), kaj te na našavel pe o khelipe pe nezno; pala „khelipe agorisardo” thaj angle o primo mutaripe, o pučhipe na avel. O khelipe na ačhel ašundo maškar o ićaripe. O hash CSP kerdo palpale; axe-core = 0 violări ko 1280 thaj 360 px.
- O set `tests/` thaj `build.mjs` anda i secțiunea „Te phires lokalno” ačhen avri andar o publikuime repozitorii (si phenimo vi odothe); verificări: `node --check`, jekh khelipe prin interfață, 0 greșeli konsola/CSP.

Runda 6:
- Neví: „Anulim o mutaripe” (U) le jekhe stivasa anda 40 stărturi; o khelimata le anulimasa si ćhide avri andar o statistiki. I primo tema phirel pala `prefers-color-scheme` te nane ašundi aver. O jurnalo le khelipeskoro šaj te derulil pe katar tastatura (landmark le `tabindex`-ea). O hash CSP kerdo palpale.
- Kana alosardan jekh plăcuța so šaj te thol pe ko duj agora, upre katar o butoane le thanengere avel akana jekh vizibilo mesaji „Alosar kaj te thos …” (angle sas numa o mesaji le statutoskoro).
- Accesibilitate: o titluri le kartelengere ando atlaso si h2 (korekto rindo tala h1), o bloko le sprijinesko si jekh landmark `complementary`; axe-core = 0 violări ko 1280 thaj 360 px. O hash CSP le skriptoskoro kerdo palpale.
- Notă: o set le testurengo anda README (`tests/`) thaj `build.mjs` nane ando kado repozitorii; pala o paruvdipe si verificuime `node --check`, jekh khelipe prin interfață thaj 0 greșeli konsola/CSP.

## Licența

MIT — dikh o fișieri `LICENSE`.

## Komerčialo anava

„Mexican Train” thaj aver anava produktengere šaj te avel marki komerčialo le patronenge lengere; i aplikații nane les legatura lenca, thaj o anava si ličarde descriptivo vaś o traditionalo niamurea le dominoske.

## Autori

Alexandru-Ionuț Chiuță (Alexio).

## Nezavisimo audito

Jekh dulmutno adversarialo audito adrisardja: o vasta ando Draw, o punktuipe ando Sniff, o khelutno so startil pala blocare ando Latin 200, jekh crash ko statistiki phagade ando localStorage, našipe le fokusosko le tastaturaqo, jekh fallback vaś jekh ilegalo mutaripe le AI-esko. Phirdo pe i agorutni versia: nezavisimo fuzz (linia + trenu), 135 scenarii, jekh test le garavdo informaciaqo vaś o AI, 6000 tabli, RNG, i18n, thaj o testurea le kerutnesere.
