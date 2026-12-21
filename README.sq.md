# Domino fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.3 · **Përditësuar së fundi:** 22 nëntor 2026

**Statusi:** i qëndrueshëm; rishikimi i 27.10.2026 u zbatua (shih CHANGELOG.md); lojtari i unifikuar vendas me shumë lojtarë është **i planifikuar**, ende i pazbatuar · **Offline:** i plotë (pa kërkesa rrjeti)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një atlas i dominos dhe një lojë kundër një inteligjence artificiale lokale: 10 variante të luajtshme (2–4 lojtarë, ekipe 2 kundër 2 aty ku e kërkon rregulli) dhe 5 shënime vetëm të dokumentuara. Një skedar i vetëm HTML, offline, pa varësi.

Të luajtshme (10): Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, Latin 2v2 (objektivi 100), Latin 200, Mexican Train. Vetëm në atlas (5): Chicken Foot, Bergen / Double Bergen, Five Up, All Threes, variantet rajonale latine (Quinientos, Milo, Sudan).

**Aplikacioni live:** https://chiuta.github.io/Domino-fara-frontiere/

![Pamje ekrani: një tavolinë latine dominoje, një vijë gjarpëruese me skajet e shënuara](screenshot.en.png)

## Çfarë është

Një atlas i dominos (origjina, rregullat, përafrimet) dhe, për variantet e zbatuara, një tavolinë loje ku luani (vendi 0) kundër 1–3 lojtarëve me IA. Motori i rregullave është i ndarë nga ndërfaqja brenda të njëjtit skedar, që të mund të testohet në Node. Ndërfaqja dhe tekstet e atlasit ofrohen në 8 gjuhë (shih "Gjuhët").

## Veçoritë

Vetëm ajo që është verifikuar në kod dhe në teste:

- 10 variante të luajtshme, një motor i parametrizuar për lojërat "me vijë" (Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, domino latine) dhe një motor i veçantë për Mexican Train.
- Seti double-6 (28 pllaka), double-9 (55; vetëm Matador) dhe double-12 (91; Mexican Train dhe Matador). Invarianti 28/55/91 verifikohet në çdo lëvizje në teste.
- Pllaka të mëdha SVG, me pikat të vizatuara; çdo pllakë në dorë ka një `aria-label` të formës "5–3". Një opsion "Shifra" në vend të pikave.
- Tavolinë gjarpëruese: vija thyhet në skaj me një pllakë të vendosur vertikalisht dhe ndryshon drejtim; zero pllaka jashtë ekranit (verifikuar në 32.277 pamje në gjerësi 8–26 kolonash, pa mbivendosje dhe pa tejkalim të gjerësisë); rrëshqitje dhe zmadhim (−, përshtat, +), edhe në 390 px.
- Spinner me katër krahë (All Fives, Sniff); trena personalë, treni meksikan, shënuesit dhe dopietat e hapura (Mexican Train).
- Lojtari i parë: dopieta më e lartë në duart (ose 6-6 në dominon latine); heqja nga stoku aty ku e lejon rregulli; loja e bllokuar (askush nuk mund të luajë më): fiton kush ka mbetur me më pak pikë, me rregullin e pikëzimit të secilit variant (përshkruar në fletën e variantit).
- IA në tre nivele që ndryshojnë realisht (shih "Kufizimet"): 1 e rastësishme/lakmitare, 2 heuristika, 3 numëron pllakat e luajtura dhe nga kalimet nxjerr përfundimin se çfarë nuk ka kundërshtari. IA punon vetëm mbi pamjen publike + dorën e vet.
- **Nivelet e IA të verifikuara me simulim** (`tests/niveluri-sim.test.mjs`, 60 lojëra një kundër një për variant, vendet të alternuara, 27.10.2026; variantet latine me 4 lojtarë nuk simulohen). Niveli 3 mposht nivelin 1 në çdo variant përveç Fives and Threes: Block 58–2, Draw 57–3, Matador 48–12, All Fives 47–13, Muggins 45–15, Sniff 51–9, Mexican Train 58–2 (të gjitha z ≥ 3,8); në Fives and Threes 34–26 (z = 1,0, jo domethënës — në përputhje me shënimin e atlasit se nivelet janë pothuajse të barabarta aty). Niveli 2 mposht nivelin 1 në mënyrë domethënëse në Block, Draw, Matador dhe Mexican Train, por **jo** në All Fives (36–24), Muggins (34–26), Sniff (33–27) dhe Fives and Threes (28–32). Niveli 3 mposht nivelin 2 në mënyrë domethënëse në Block, Draw, Matador, All Fives dhe Sniff; në Muggins (z = 2,1) dhe Fives and Threes (z = 1,8) diferenca është nën pragun 2,58.
- Sugjerimi (H), një mënyrë e qartë "shfaq duart e IA" vetëm për të mësuar, një farë opsionale për lojëra të riprodhueshme, statistika lokale, temë e çelët/e errët (në hapjen e parë ndiqet preferenca e sistemit), 3 madhësi teksti, lojë automatike e lëvizjes së vetme (heqje/kalim).
- "Zhbëj lëvizjen" (butoni ose tasti U): kthen në gjendjen para lëvizjes tuaj të fundit (deri në 40 hapa, përfshirë lëvizjet e IA të bëra ndërkohë; gjendja klonohet, nuk rillogaritet). Një lojë ku keni përdorur zhbërjen nuk numërohet në statistika.
- Rastësia: `crypto.getRandomValues` me kampionim me refuzim; me farë, mulberry32 (i njëjti kampionim). Përzierje Fisher–Yates.
- Qasshmëria: lojë e plotë me tastierë, `aria-live` te statusi, fokus i dukshëm, objektiva prekjeje ≥ 44 px (matur në 390 px; përjashtim: butonat në fundin e faqes për dhurime, ~29 px), fokusi i tastierës ruhet pas çdo lëvizjeje, kontrast ≥ 4,5:1 (matur te çiftet e ngjyrave të të dy temave), `prefers-reduced-motion`, pa rrëshqitje horizontale në 390 px, `<noscript>`, `lang` dinamik.

## Variantet

| Varianti | I luajtshëm? | ⚠ Përafrimet (shkurt; teksti i plotë është te fleta brenda aplikacionit) |
|---|---|---|
| Block (pa heqje) | po | – |
| Draw (heqje nga stoku) | po | Duart 7/7/6 (2/3/4 lojtarë), një rezervë prej 2 pllakash (Pagat); ⚠ heqja vullnetare nuk lejohet (hiqni vetëm kur nuk mund të luani) |
| All Fives (me spinner) | po | ⚠ krahët 3–4 hapen vetëm pasi spinneri ka të dyja anët e mbuluara (praktika amerikane); rrumbullakimi në 5 mbi totalin, jo pllakë pas pllake; me 3 lojtarë, barazimi ndan gjysmën e rrumbullakuar poshtë |
| Muggins (All Fives pa spinner) | po | ⚠ burimi është jokonsistent; u zgjodh "kush del merr"; pa ekipe |
| Sniff | po | varianti amerikan (Sniff tërthor = spinner); skajet anësore të spinnerit numërohen derisa janë të lira (shembulli 8/14/15 në Pagat i verifikuar); ⚠ rrumbullakimi dhe bllokimi nuk janë specifikuar nga burimi; pa ekipe |
| Fives and Threes | po | ⚠ pa ekipe ("chip out" te partnerët); fillon me dopietën më të lartë në vend të short-it; IA: nivelet nuk ndryshojnë në mënyrë të matshme |
| Matador (shuma 7) | po | ⚠ matadorët për double-9/12 janë ekstrapoluar; burimi përshkruan vetëm 4 lojtarë (2–3 është zgjerim); dora me 7 pllaka edhe te double-9/12; rregulli i kalimit i zgjedhur: "hiqni derisa mund të luani ose mbeten 2 pllaka" |
| Domino latine në ekipe 2v2, stili venezuelan, objektivi 100 | po | ⚠ versioni meksikan (rregulla të ndryshme bllokimi/nisjeje) nuk është zbatuar; vetëm varianti i përshkruar në Pagat; ai kuban/dominikan nuk riprodhohen; pa "ribërje të dorës", pa bonuse capicúa/chuchazo/dominao |
| Domino latine 200 | po | ⚠ as FID i past as "Doscientos" i past (hibrid); pas një bllokimi fillon lojtari me më pak pikë nga ekipi fitues; hapet me 6-6 (FID zgjedh me heqje pllakash); pa "Quinientos" dhe "Chiva" |
| Mexican Train (double-12, trena personalë) | po | ⚠ 2–4 lojtarë (burimi lejon 10); 1, 3 ose 13 raunde; dopieta bosh në 50 vetëm si opsion; IA: nivelet 2 dhe 3 janë njëlloj të forta |
| Chicken Foot | vetëm atlas | i pazbatuar (rregullim në formë peme) |
| Bergen / Double Bergen | vetëm atlas | pikëzimi Bergen nuk është zbatuar |
| Five Up | vetëm atlas | rregullat e plota nuk u verifikuan |
| All Threes | vetëm atlas | nuk është zbatuar veçmas |
| Variantet rajonale latine (Quinientos, Milo, Sudan) | vetëm atlas | – |

"Colour dominoes" (term i paqartë) dhe Sebastopol nuk përfshihen (faqja burim nuk mund të konsultohej; nuk pohohet asgjë rreth tyre).

**Varianti latin i zgjedhur.** Domino latine në çifte luhet në disa versione rajonale. U zbatua versioni venezuelan/meksikan i përshkruar në Pagat (objektivi 100, në fund fituesi merr pikët e pllakave të mbetura të kundërshtarëve) dhe versioni 200 (FID/"Doscientos", të gjitha pikët e mbetura mblidhen, fituesi i dorës hap të radhës). Termat: "pase" = heqja dorë nga një lëvizje; "pase mutual" = tranque, domethënë bllokimi ku askush nuk mund të luajë më (fiton ekipi me më pak pikë, barazimi nuk jep pikë); "capot" = fitore me kundërshtarët në zero (një përkufizim i zgjedhur këtu, jo normë federate).

## Udhëzuesi i përdoruesit

1. Në **Atlas**, zgjidhni një variant dhe shtypni "Luaj". "Rregullat" tregon origjinën, rregullat dhe përafrimet.
2. Në dritaren e cilësimeve zgjidhni numrin e lojtarëve, ekipet (me 4), nivelin e IA, eventualisht një farë; shtypni "Luaj".
3. Kur është radha juaj, pllakat e luajtshme ngrihen dhe theksohen. Shtypni një pllakë; nëse ka vetëm një destinacion, luhet menjëherë, përndryshe zgjidhni destinacionin me butonat nën dorë ose duke shtypur një skaj të shënuar në tavolinë.
4. Nëse nuk keni lëvizje: "Hiq" (D) ose "Kalo" (P). Me "Auto" të aktivizuar, lëvizja e vetme bëhet automatikisht pas një sekonde.
5. Mexican Train: radha juaj e parë mund të jetë një zinxhir pllakash në trenin tuaj, pastaj "Mbyll radhën" (E). Një dopietë kërkon një pllakë shtesë; një dopietë e hapur duhet plotësuar. Kur kaloni, vendosni shënuesin tuaj në tren.
6. Tastiera: Tab te dora, shigjetat mes pllakave, Enter për të luajtur; D, P, E, H (sugjerim), U (zhbëj lëvizjen). Esc mbyll dritaret.
7. Butonat në qoshe: gjuha, tema, madhësia e tekstit, shifrat, auto, statistikat, rreth. Zmadhimi i tavolinës: −, ⤢, +.

## Gjuhët

Elementët e ndërfaqes (butonat, mesazhet, regjistri, rezultatet) janë në rumanisht, anglisht, frëngjisht, italisht, spanjisht, portugalisht, gjermanisht dhe hungarisht, me ndërruës dhe zbulim automatik. **Tekstet e gjata të atlasit (origjina, përshkrimi, rregullat, përafrimet e të 15 fletëve) janë përkthyer në të 8 gjuhët, dhe kërkimi përfshin emrin dhe përshkrimin në gjuhën aktuale. Lënë siç janë: lista e burimeve (citime/URL; rreshti i saj i dytë mbetet në rumanisht) dhe termat e dominos latine (pase, tranque, capot), mbajtur si në burim. Përkthimet në frëngjisht, italisht, spanjisht, portugalisht, gjermanisht dhe hungarisht janë automatike dhe nuk janë verifikuar nga folës amtarë.** Barazia e çelësave të përkthimit verifikohet me një skriptë (`tests/i18n-check.js`: 180 çelësa × 7 gjuhë, pa boshllëqe, të njëjtat vendmbajtës).

## Privatësia dhe rrjeti

Pa telemetri, pa kërkesa rrjeti, pa `fetch`, pa `eval`. CSP: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'` (skripta është lidhur me hash; `style-src 'unsafe-inline'` nevojitet për stilin inline dhe për bllokun e mbështetjes). Preferencat dhe statistikat ruhen në `localStorage` (çelësi `domino-fara-frontiere.prefs`), që përdoret vetëm brenda `try/catch`; pa të aplikacioni funksionon (testuar me `localStorage` të bllokuar). `innerHTML` përdoret vetëm për SVG të gjeneruar nga numra të plotë dhe vargje që kalojnë përmes `esc()`. Lidhjet e vetme të jashtme janë Buy Me a Coffee në bllokun e mbështetjes (`rel="noopener"`), kopjuar identikisht nga repot e tjera.

## Kufizimet dhe paralajmërimet

- **IA**: nuk ka qasje te duart e të tjerëve. Niveli 1: i rastësishëm (ose lakmitar në pikë në lojërat që pikëzojnë në skaje). Niveli 2: heuristika (pikë, fleksibilitet, dopieta, mbajtja e matadorëve). Niveli 3: përveç kësaj numëron pllakat e luajtura, nga kalimet nxjerr përfundimin se çfarë nuk ka një kundërshtar dhe vlerëson probabilitetin që kundërshtarët të kalojnë. Forca e matur (300 lojëra, vende të alternuara): niveli 3 mposht nivelin 1 në 54–98% të lojërave (sipas variantit) dhe nivelin 2 në 52–76%; niveli 2 mposht nivelin 1 në 48–98%. **Përjashtime**: në Fives and Threes nivelet janë praktikisht të barabarta (~50%), dhe në Mexican Train nivelet 2 dhe 3 janë njëlloj të forta (44% për nivelin 3 kundër 2), të dyja mposhtin qartë nivelin 1 (80–85%). Mënyra "shfaq duart e IA" është e qartë dhe vetëm për të mësuar; IA gjithsesi nuk shikon dorën tuaj.
- Rregullat e disa lojërave ndryshojnë nga rajoni në rajon; zgjedhjet e bëra gjenden në kolonën ⚠ dhe në fletët brenda aplikacionit.
- Nuk është mjet basti dhe nuk ka vlerë zyrtare për federatat.
- Ndërfaqja u kontrollua vizualisht në Chromium (1280×800 dhe 390×844); nuk u testua në Safari, Firefox ose me lexues të vërtetë ekrani.
- Mënyra me shumë lojtarë në rrjet nuk u zbatua (dhe nuk do të zbatohet: aplikacioni nuk ka rrjet).

## Testet

Gjithçka më poshtë u ekzekutua mbi `index.html` përfundimtar (skriptat mbahen jashtë paketës):

- **Lojëra IA kundër IA**, 500 lojëra për konfigurim, të validuara hap pas hapi nga një validues i pavarur ligjshmërie (rizbatuar nga rregullat, pa kod nga motori): Block 2/3/4, Draw 2/3/4, Matador double-6/9/12 me 2/3/4, All Fives 2/3/4 + ekipe, Muggins 2/3/4, Sniff 2/3/4, Fives and Threes 2/3/4, Latin 100 dhe Latin 200; Mexican Train 2/3/4 × 500 lojëra × 13 raunde (19.500 raunde). Rezultati: **0 dështime** (pa bllokime të motorit, pa lëvizje të paligjshme, invarianti 28/55/91 në çdo lëvizje, duart dhe stoku identike me validuesin, pikët përfundimtare të barabarta me ato të llogaritura në mënyrë të pavarur, fitorja në fund të dorës identike).
- **Skenarë të shkruar me dorë**: 227 kontrolle, 0 dështime (pikëzimi në skaje te All Fives / Muggins / Fives and Threes, përfshirë një dopietë në skaj, spinner dhe mungesë spinneri; Mexican Train: dopieta të hapura në trenin e vet, në atë të tjetrit të shënuar/të pashënuar dhe në atë meksikan, radha e parë, shënuesit, bllokimi, dopieta bosh në 50, 13 raunde; IA pa qasje te duart).
- **Shtrimi i tavolinës**: 32.277 pamje, 12,7 milionë kontrolle (pa mbivendosje, pa tejkalim të gjerësisë, numër i saktë pllakash), gjerësi nga 8 në 26 kolona.
- **UI** (Playwright + Chromium): një lojë e plotë e luajtur përmes ndërfaqes për çdo variant në 1280 px dhe 390 px, 0 gabime në konsolë, 0 shkelje CSP, 0 kërkesa të jashtme, pa rrëshqitje horizontale; lojë me tastierë; `localStorage` i bllokuar; zbulim automatik i gjuhës; objektiva prekjeje ≥ 44 px (përveç fundit të faqes).

## Burimet

- Pagat.com: Muggins, Block, All Fives, Sniff, Fives and Threes, Matador, Bergen, Latin Partnership Dominoes, Mexican Train, Chicken Foot dhe faqet e familjeve (familja fives, familja train, përputhja matador, pikëzimi Bergen). Rregullat u lexuan dhe u zbatuan nga teksti; ku burimi është jokonsistent ose hesht, zgjedhja shënohet me ⚠.
- Për versionet kubane, dominikane dhe Sebastopol nuk u konsultua asnjë burim; nuk pohohet se ato riprodhohen.

## Ekzekutimi lokal

Hapni `index.html` në një shfletues (nuk ka nevojë për server). Për të rindërtuar nga burimet e punës: `node build.mjs`; për teste: `node tests/fuzz.js <index.html> 500`, `node tests/scenarios.js <index.html>`, `node tests/layout.js <index.html>`, `node tests/i18n-check.js` (skriptat ndodhen në direktorinë e punës, jashtë paketës së publikuar).

## Historiku / Changelog

### 1.2.7 — 2026-10-23
- Çelësat e ruajtjes tani mbajnë prefiksin e aplikacionit (`domino-fara-frontiere.prefs`); të dhënat ekzistuese (preferencat, tema dhe statistikat) migrohen automatikisht në nisje, dhe kopjet e vjetra `.fff.json` mund të importohen ende.
- fff-kit 1.2.0: ruajtja pa prefiks u korrigjua

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600.000 iteracione, mbrojtje kundër clickjacking.

- 1.2.3 — 2026-10-22: përmirësime për celular dhe qasshmëri: tekst të paktën 12 px dhe objektiva prekjeje të paktën 24 px. fokus i dukshëm i tastierës në çdo kontroll.
- 1.2.2 — 2026-10-22: **korrigjim**: seksioni i burimeve tani është përkthyer në çdo gjuhë.
- 1.2.1 — 2026-10-19: të 15 fletët e atlasit (emri, origjina, përshkrimi, rregullat, përafrimet; rreth 21.000 karaktere) janë përkthyer në fr, it, es, pt, de, hu; shënimi "tekst në anglisht" nuk shfaqet më; kërkimi përfshin emrin dhe përshkrimin në gjuhën aktuale.
- 1.1.0 — 2026-10-14: Kopje rezervë dhe etiketim i të dhënave (fff-kit).

- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion (versioni i parë i numëruar; në dialogun "Rreth").

Raundi 7:
- Një lojë e nisur (pas lëvizjes së parë) dhe e papërfunduar tani kërkon konfirmimin e shfletuesit gjatë ringarkimit ose mbylljes së faqes (`beforeunload`), që të mos e humbni lojën aksidentalisht; pas "fund loje" dhe para lëvizjes së parë nuk shfaqet pyetje. Loja nuk ruhet mes vizitave. Hash-i i CSP u rillogarit; axe-core = 0 shkelje në 1280 dhe 360 px.
- Paketa `tests/` dhe `build.mjs` nga seksioni "Ekzekutimi lokal" mbeten jashtë repozitorit të publikuar (thuhet edhe aty); kontrollet: `node --check`, një lojë përmes ndërfaqes, 0 gabime konsole/CSP.

Raundi 6:
- E re: "Zhbëj lëvizjen" (U) me një stivë prej 40 gjendjesh; lojërat me zhbërje përjashtohen nga statistikat. Tema fillestare ndjek `prefers-color-scheme` nëse nuk është ruajtur një tjetër. Regjistri i lojës mund të rrëshqitet nga tastiera (landmark me `tabindex`). Hash-i i CSP u rillogarit.
- Kur keni zgjedhur një pllakë që mund të vendoset në dy skaje, tani shfaqet një mesazh i dukshëm "Zgjidhni ku ta vendosni …" mbi butonat e destinacionit (më parë kishte vetëm mesazhin e statusit).
- Qasshmëria: titujt e kartave në atlas janë h2 (renditje e saktë nën h1), blloku i mbështetjes është një landmark `complementary`; axe-core = 0 shkelje në 1280 dhe 360 px. Hash-i CSP i skriptës u rillogarit.
- Shënim: paketa e testeve nga README (`tests/`) dhe `build.mjs` nuk janë në këtë repozitor; pas ndryshimit u verifikuan `node --check`, një lojë përmes ndërfaqes dhe 0 gabime konsole/CSP.

## Licenca

MIT — shih skedarin `LICENSE`.

## Emra tregtarë

"Mexican Train" dhe emra të tjerë produktesh mund të jenë marka tregtare të mbajtësve të tyre; aplikacioni nuk është i lidhur me ta, dhe emrat përdoren përshkrimisht për rregullat tradicionale të dominos.

## Autori

Alexandru-Ionuț Chiuță (Alexio).

## Auditim i pavarur

Një auditim i veçantë kundërshtar korrigjoi: duart në Draw, pikëzimin në Sniff, lojtarin që fillon pas një bllokimi në Latin 200, një përplasje te statistikat e korruptuara në localStorage, humbjen e fokusit të tastierës, një zgjidhje rezervë për një lëvizje të paligjshme të IA. Ekzekutuar mbi versionin përfundimtar: fuzz i pavarur (vijë + tren), 135 skenarë, test informacioni të fshehur për IA, 6000 tabela, RNG, i18n, plus testet e ndërtuesit.
