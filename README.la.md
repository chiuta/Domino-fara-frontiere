# Domino fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.2.3 · **Postremo renovatum:** die 22 Novembris 2026

**Condicio:** stabilis; recognitio diei 27 Octobris 2026 adhibita (vide CHANGELOG.md); lusus localis multorum lusorum unificatus **in consilio est**, nondum perfectus · **Sine rete:** plenus (nullae petitiones ad rete)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas dominorum et lusus contra intellegentiam artificialem localem: 10 variantes quae ludi possunt (2–4 lusores, manus 2 contra 2 ubi regula postulat) et 5 tantum descriptae. Unum tantum fasciculum HTML, sine rete, sine dependentiis.

Quae ludi possunt (10): Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, Latin 2v2 (meta 100), Latin 200, Mexican Train. In atlante tantum (5): Chicken Foot, Bergen / Double Bergen, Five Up, All Threes, variantes Latinae regionales (Quinientos, Milo, Sudan).

**Applicatio viva:** https://chiuta.github.io/Domino-fara-frontiere/

![Imago tabulae: mensa dominorum Latinorum, linea serpentina cum finibus signatis](screenshot.en.png)

## Quid sit

Atlas dominorum (origo, regulae, approximationes) et, pro variantibus perfectis, mensa lusoria in qua ludis (sedes 0) contra 1–3 lusores IA. Machina regularum ab interfacie in eodem fasciculo separata est, ut in Node probari possit. Interfacies et textus atlantis in 8 linguis praesto sunt (vide "Linguae").

## Proprietates

Id solum quod in codice et in probationibus comprobatum est:

- 10 variantes quae ludi possunt, machina parametris instructa pro ludis "lineae" (Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, domino Latinum) et machina separata pro Mexican Train.
- Copiae duplicis-6 (28 tesserae), duplicis-9 (55; Matador tantum) et duplicis-12 (91; Mexican Train et Matador). Invariabile 28/55/91 in omni motu in probationibus comprobatur.
- Tesserae SVG magnae, punctis depictis; quaeque tessera in manu `aria-label` formae "5–3" habet. Optio "Numeri" loco punctorum.
- Mensa serpentina: linea in margine tessera erecta frangitur et directionem mutat; nullae tesserae extra scaenam (comprobatum in 32 277 instantaneis ad latitudines 8–26 columnarum, sine superpositionibus et sine latitudinis excessu); volutatio et amplificatio (−, aptare, +), etiam ad 390 px.
- Spinner quattuor bracchiorum (All Fives, Sniff); trames personales, trames Mexicanus, signa et duplices apertae (Mexican Train).
- Primus lusor: duplex altissimus in manibus (vel 6-6 in domino Latino); sumptio ex acervo ubi regula permittit; ludus obstructus (nemo iam ludere potest): vincit qui pauciora puncta retinet, secundum regulam numerandi cuiusque variantis (in pagina variantis descriptam).
- IA tribus gradibus qui re vera differunt (vide "Termini"): 1 fortuita/avida, 2 heuristica, 3 tesseras lusas numerat et ex praetermissionibus colligit quid adversarius non habeat. IA tantum in conspectu publico + manu sua operatur.
- **Gradus IA per simulationem comprobati** (`tests/niveluri-sim.test.mjs`, 60 ludi unus contra unum pro variante, sedibus alternatis, die 27 Octobris 2026; variantes Latinae quattuor lusorum non simulantur). Gradus 3 gradum 1 vincit in omni variante praeter Fives and Threes: Block 58–2, Draw 57–3, Matador 48–12, All Fives 47–13, Muggins 45–15, Sniff 51–9, Mexican Train 58–2 (omnes z ≥ 3,8); in Fives and Threes 34–26 (z = 1,0, non significans — congruenter cum nota atlantis gradus ibi paene aequales esse). Gradus 2 gradum 1 significanter vincit in Block, Draw, Matador et Mexican Train, sed **non** in All Fives (36–24), Muggins (34–26), Sniff (33–27) et Fives and Threes (28–32). Gradus 3 gradum 2 significanter vincit in Block, Draw, Matador, All Fives et Sniff; in Muggins (z = 2,1) et Fives and Threes (z = 1,8) differentia infra limen 2,58 est.
- Monitum (H), modus apertus "manus IA ostende" ad discendum tantum, semen optionale pro ludis iterabilibus, statisticae locales, thema clarum/obscurum (in prima apertura praelatio systematis sequitur), 3 magnitudines textus, ludus automaticus unici motus (sumptio/praetermissio).
- "Motum revoca" (bulla vel clavis U): ad statum ante ultimum motum tuum redit (usque ad 40 gradus, motibus IA interim factis comprehensis; status clonatur, non recalculatur). Ludus in quo revocatione usus es in statisticis non numeratur.
- Fortuitum: `crypto.getRandomValues` cum exemplis reiciendis; cum semine, mulberry32 (eadem exempla). Permixtio Fisher–Yates.
- Accessibilitas: ludus plenus per claviaturam, `aria-live` in condicione, focus visibilis, areae tactus ≥ 44 px (mensurae ad 390 px; exceptio: bullae in pede donationum, ~29 px), focus claviaturae post omnem motum servatus, contrastus ≥ 4,5:1 (mensus in paribus colorum utriusque thematis), `prefers-reduced-motion`, nulla volutatio horizontalis ad 390 px, `<noscript>`, `lang` dynamicum.

## Variantes

| Variatio | Ludi potest? | ⚠ Approximationes (breviter; textus plenus in pagina intra applicationem est) |
|---|---|---|
| Block (sine sumptione) | ita | – |
| Draw (sumptio ex acervo) | ita | Manus 7/7/6 (2/3/4 lusores), reservatio 2 tesserarum (Pagat); ⚠ sumptio voluntaria non permittitur (sumis tantum cum ludere non potes) |
| All Fives (cum spinner) | ita | ⚠ bracchia 3–4 aperiuntur tantum postquam spinner utrumque latus tectum habet (usus Americanus); rotundatio ad 5 in summa, non tessera per tesseram; cum 3 lusoribus, paritas dimidium deorsum rotundatum dividit |
| Muggins (All Fives sine spinner) | ita | ⚠ fons sibi non constat; electum est "qui exit colligit"; sine manibus |
| Sniff | ita | variatio Americana (Sniff transversum = spinner); fines laterales spinneris numerantur dum liberi sunt (exemplum 8/14/15 apud Pagat comprobatum); ⚠ rotundatio et obstructio a fonte non specificantur; sine manibus |
| Fives and Threes | ita | ⚠ sine manibus ("chip out" apud socios); incipit duplice altissimo loco sortitionis; IA: gradus mensurabiliter non differunt |
| Matador (summa 7) | ita | ⚠ matadores pro duplice-9/12 extrapolati sunt; fons tantum 4 lusores describit (2–3 est extensio); manus 7 tesserarum etiam in duplice-9/12; regula praetermissionis electa: "sumis donec ludere potes vel 2 tesserae manent" |
| Domino Latinum in manibus 2v2, stilo Venezuelano, meta 100 | ita | ⚠ versio Mexicana (regulae obstructionis/initii diversae) non perfecta est; tantum variatio apud Pagat descripta; Cubana/Dominicana non reddita; sine "manus repetita", sine bonis capicúa/chuchazo/dominao |
| Domino Latinum 200 | ita | ⚠ neque FID merum neque "Doscientos" merum (hybridum); post obstructionem incipit lusor cum paucissimis punctis ex manu victrice; aperit cum 6-6 (FID tesseris sumptis eligit); sine "Quinientos" et "Chiva" |
| Mexican Train (duplex-12, trames personales) | ita | ⚠ 2–4 lusores (fons 10 permittit); 1, 3 vel 13 ambitus; duplex vacuum ad 50 tantum ut optio; IA: gradus 2 et 3 aeque validi sunt |
| Chicken Foot | in atlante tantum | non perfectum (dispositio arborea) |
| Bergen / Double Bergen | in atlante tantum | numeratio Bergen non perfecta est |
| Five Up | in atlante tantum | regulae plenae non comprobatae sunt |
| All Threes | in atlante tantum | non separatim perfectum |
| Variantes Latinae regionales (Quinientos, Milo, Sudan) | in atlante tantum | – |

"Colour dominoes" (terminus ambiguus) et Sebastopol non includuntur (pagina fontis consuli non potuit; nihil de iis affirmatur).

**Variatio Latina electa.** Domino Latinum sociale pluribus versionibus regionalibus luditur. Perfecta est versio Venezuelana/Mexicana apud Pagat descripta (meta 100, in fine victor puncta tesserarum reliquarum adversariorum accipit) et versio 200 (FID/"Doscientos", omnia puncta reliqua addita, victor manus proximam aperit). Termini: "pase" = abstinentia a motu; "pase mutual" = tranque, id est obstructio in qua nemo iam ludere potest (vincit manus cum paucioribus punctis, paritas nulla puncta dat); "capot" = victoria adversariis ad nihil redactis (definitio hic electa, non norma foederationis).

## Manuale usoris

1. In **Atlante** variationem elige et "Ludere" preme. "Regulae" originem, regulas et approximationes ostendit.
2. In fenestra configurationum numerum lusorum, manus (in 4), gradum IA, fortasse semen elige; "Ludere" preme.
3. Cum tua vice est, tesserae quae ludi possunt elevantur et illustrantur. Tesseram preme; si unum tantum destinatum habet, statim luditur, alioqui destinatum eligis bullis sub manu vel fine signato in mensa premendo.
4. Si motum non habes: "Sumere" (D) vel "Praeterire" (P). Cum "Auto" accenso, unicus motus post unum secundum sponte fit.
5. Mexican Train: prima vice tua catena tesserarum in trame tuo esse potest, deinde "Finire vicem" (E). Duplex tesseram additam postulat; duplex aperta satisfieri debet. Cum praeteris, signum tuum in tramitem ponis.
6. Claviatura: Tab ad manum, sagittae inter tesseras, Enter ad ludendum; D, P, E, H (monitum), U (motum revoca). Esc fenestras claudit.
7. Bullae in angulo: lingua, thema, magnitudo textus, numeri, auto, statisticae, de. Amplificatio in mensa: −, ⤢, +.

## Linguae

Elementa interfaciei (bullae, nuntii, commentarius, eventus) sunt Romanice, Anglice, Gallice, Italice, Hispanice, Lusitanice, Germanice et Hungarice, cum commutatore et detectione automatica. **Longi textus atlantis (origo, descriptio, regulae, approximationes omnium 15 paginarum) in omnes 8 linguas translati sunt, et quaestio nomen et descriptionem in lingua praesenti complectitur. Relicta ut sunt: index fontium (citationes/URL; secunda eius linea Romanice manet) et termini domini Latini (pase, tranque, capot), ut in fonte servati. Translationes Gallica, Italica, Hispanica, Lusitanica, Germanica et Hungarica automaticae sunt et a loquentibus nativis non comprobatae.** Paritas clavium translationis scripto comprobatur (`tests/i18n-check.js`: 180 claves × 7 linguae, sine lacunis, eadem signa locum tenentia).

## Secretum et rete

Nulla telemetria, nullae petitiones ad rete, nullum `fetch`, nullum `eval`. CSP: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'` (scriptum hash ligatum est; `style-src 'unsafe-inline'` necessarium est pro stilo inserto et pro bloco auxilii). Praelationes et statisticae in `localStorage` servantur (clavis `domino-fara-frontiere.prefs`), tantum in `try/catch` adita; sine eo applicatio operatur (probatum cum `localStorage` obstructo). `innerHTML` solum pro SVG ex numeris integris et catenis per `esc()` transmissis generato adhibetur. Sola nexus externa sunt Buy Me a Coffee in bloco auxilii (`rel="noopener"`), ex aliis repositoriis eodem modo transcripta.

## Termini et monita

- **IA**: manus aliorum non videt. Gradus 1: fortuitus (vel avidus in punctis in ludis qui in finibus numerant). Gradus 2: heuristica (puncta, flexibilitas, duplices, matadores servare). Gradus 3: insuper tesseras lusas numerat, ex praetermissionibus colligit quid adversarius non habeat, et probabilitatem aestimat adversarios praetermissuros esse. Vis mensa (300 ludi, sedibus alternatis): gradus 3 gradum 1 vincit in 54–98% ludorum (secundum variationem) et gradum 2 in 52–76%; gradus 2 gradum 1 vincit in 48–98%. **Exceptiones**: in Fives and Threes gradus paene aequales sunt (~50%), et in Mexican Train gradus 2 et 3 aeque validi sunt (44% pro gradu 3 contra 2), ambo gradum 1 manifeste vincunt (80–85%). Modus "manus IA ostende" apertus est et ad discendum tantum; IA manum tuam utique non inspicit.
- Regulae quorundam ludorum a regione ad regionem differunt; electiones factae in columna ⚠ et in paginis intra applicationem sunt.
- Instrumentum sponsionum non est et valorem officialem foederationibus non habet.
- Interfacies visu in Chromium comprobata est (1280×800 et 390×844); in Safari, Firefox vel cum lectoribus scaenae veris non probata est.
- Modus multorum lusorum per rete non perfectus est (neque perficietur: applicatio rete non habet).

## Probationes

Omnia quae sequuntur in `index.html` finali peracta sunt (scripta extra fasciculum servantur):

- **Ludi IA contra IA**, 500 ludi per configurationem, gradatim a validatore legitimitatis independente comprobati (ex regulis iterum perfecto, sine codice ex machina): Block 2/3/4, Draw 2/3/4, Matador duplex-6/9/12 cum 2/3/4, All Fives 2/3/4 + manus, Muggins 2/3/4, Sniff 2/3/4, Fives and Threes 2/3/4, Latin 100 et Latin 200; Mexican Train 2/3/4 × 500 ludi × 13 ambitus (19 500 ambitus). Eventus: **0 defectus** (nullae obstructiones machinae, nulli motus illegitimi, invariabile 28/55/91 in omni motu, manus et acervus cum validatore identici, puncta finalia iis independenter computatis aequalia, victoria in fine manus identica).
- **Scaenaria manu scripta**: 227 comprobationes, 0 defectus (numeratio in finibus in All Fives / Muggins / Fives and Threes, duplice in fine comprehensa, spinner et absentia spinneris; Mexican Train: duplices apertae in trame proprio, in alieno signato/non signato et in Mexicano, prima vice, signa, obstructio, duplex vacuum ad 50, 13 ambitus; IA sine aditu ad manus).
- **Dispositio mensae**: 32 277 instantanea, 12,7 miliones comprobationum (nullae superpositiones, nullus excessus latitudinis, numerus tesserarum rectus), latitudines ab 8 ad 26 columnas.
- **UI** (Playwright + Chromium): unus ludus completus per interfaciem pro qualibet variatione ad 1280 px et 390 px, 0 errores in consola, 0 violationes CSP, 0 petitiones externae, nulla volutatio horizontalis; ludus per claviaturam; `localStorage` obstructus; detectio linguae automatica; areae tactus ≥ 44 px (praeter pedem).

## Fontes

- Pagat.com: Muggins, Block, All Fives, Sniff, Fives and Threes, Matador, Bergen, Latin Partnership Dominoes, Mexican Train, Chicken Foot et paginae familiarum (familia fives, familia train, congruentia matador, numeratio Bergen). Regulae ex textu lectae et perfectae sunt; ubi fons sibi non constat vel tacet, electio per ⚠ signatur.
- Pro versionibus Cubana, Dominicana et Sebastopol nullus fons consuli potuit; non affirmatur eas redditas esse.

## Currere localiter

Aperi `index.html` in navigatro (servo non eget). Ad reficiendum ex fontibus operis: `node build.mjs`; ad probationes: `node tests/fuzz.js <index.html> 500`, `node tests/scenarios.js <index.html>`, `node tests/layout.js <index.html>`, `node tests/i18n-check.js` (scripta in directorio operis sunt, extra fasciculum publicatum).

## Historia / Changelog

### 1.2.7 — 2026-10-23
- Claves repositionis nunc praefixum applicationis ferunt (`domino-fara-frontiere.prefs`); data exstantia (praelationes, thema et statisticae) in initio sponte migrantur, et exempla vetera `.fff.json` adhuc importari possunt.
- fff-kit 1.2.0: repositio sine praefixo correcta

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: areae tactus et magnitudo textus minima.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, protectio contra clickjacking.

- 1.2.3 — 2026-10-22: perpolitio pro telephonis mobilibus et accessibilitate: textus saltem 12 px et areae tactus saltem 24 px. focus claviaturae visibilis in omni regimine.
- 1.2.2 — 2026-10-22: **correctio**: pars fontium nunc in omnem linguam translata est.
- 1.2.1 — 2026-10-19: omnes 15 paginae atlantis (nomen, origo, descriptio, regulae, approximationes; circiter 21 000 characteres) in fr, it, es, pt, de, hu translatae sunt; nota "textus Anglice" non iam apparet; quaestio nomen et descriptionem in lingua praesenti complectitur.
- 1.1.0 — 2026-10-14: Exemplar tutelare et notatio datorum (fff-kit).

- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur (prima versio numerata; in dialogo "De").

Ambitus 7:
- Ludus qui coepit (post primum motum) nec finitus est nunc confirmationem navigatri postulat in recarcando vel claudenda pagina (`beforeunload`), ne ludum casu perdas; post "ludus finitus" et ante primum motum nulla quaestio apparet. Ludus inter visitationes non servatur. Hash CSP iterum computatus; axe-core = 0 violationes ad 1280 et 360 px.
- Corpus `tests/` et `build.mjs` e parte "Currere localiter" extra repositorium publicatum manent (ibi quoque dictum); comprobationes: `node --check`, unus ludus per interfaciem, 0 errores consolae/CSP.

Ambitus 6:
- Novum: "Motum revoca" (U) cum acervo 40 statuum; ludi cum revocatione e statisticis excluduntur. Thema initiale `prefers-color-scheme` sequitur si nullum aliud servatum est. Commentarius ludi per claviaturam volvi potest (landmark cum `tabindex`). Hash CSP iterum computatus.
- Cum tesseram elegisti quae in duobus finibus poni potest, nuntius visibilis "Elige ubi ponatur …" nunc supra bullas destinati apparet (antea tantum nuntius condicionis erat).
- Accessibilitas: tituli tabularum in atlante sunt h2 (ordo rectus sub h1), blocus auxilii est `complementary` landmark; axe-core = 0 violationes ad 1280 et 360 px. Hash CSP scripti iterum computatus.
- Nota: corpus probationum ex README (`tests/`) et `build.mjs` in hoc repositorio non sunt; post mutationem comprobata sunt `node --check`, unus ludus per interfaciem et 0 errores consolae/CSP.

## Licentia

MIT — vide fasciculum `LICENSE`.

## Nomina mercatoria

"Mexican Train" et alia nomina productorum notae mercatoriae dominorum suorum esse possunt; applicatio cum iis non coniuncta est, et nomina descriptive pro regulis dominorum traditionalibus adhibentur.

## Auctor

Alexandru-Ionuț Chiuță (Alexio).

## Recognitio independens

Recognitio adversaria separata correxit: manus in Draw, numerationem in Sniff, lusorem incipientem post obstructionem in Latin 200, ruinam ob statisticas in localStorage corruptas, amissionem foci claviaturae, subsidium pro motu IA illegitimo. Peracta in versione finali: fuzz independens (linea + trames), 135 scaenaria, probatio informationis occultae pro IA, 6000 tabulae, RNG, i18n, praeterea probationes constructoris.
