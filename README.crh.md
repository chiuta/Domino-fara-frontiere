# Domino fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.2.3 · **Soñki yañartuv:** 2026-11-22

**Vaziyet:** sabit; 2026-10-27 teşkerüvi qullanıldı (CHANGELOG.md’ge baqıñız); birleşken yerli çoq oyunşılı rejim **planlaştırılğan**, ele realizə etilmegen · **Oflayn:** tam (şebekege hiç bir istek yoq)

Arayüz tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Domino atlası ve yerli yapay zekâğa qarşı oyun: 10 oynalğan variant (2–4 oyunşı, qaide talap etken yerde 2’ge qarşı 2 takımlar) ve 5 yalñız tasvirlengen yazı. Bir HTML dosyası, oflayn, bağlılıqsız.

Oynalğan (10): Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, Latin 2v2 (maqsat 100), Latin 200, Mexican Train. Yalñız atlas (5): Chicken Foot, Bergen / Double Bergen, Five Up, All Threes, mıntaqa Latin variantları (Quinientos, Milo, Sudan).

**Canlı ilova:** https://chiuta.github.io/Domino-fara-frontiere/

![Ekran körüntisi: Latin domino masası, ucları işaretlengen ilanvarı sızıq](screenshot.en.png)

## Bu ne

Domino atlası (kelip çıqışı, qaideler, yaqınlaştırmalar) ve realizə etilgen variantlar içün siz (0 numeralı yer) 1–3 yapay zekâ oyunşığa qarşı oynağan oyun masası. Qaideler motoru arayüzden ayrılğan, bir dosya içinde, Node’da sınalabilmesi içün. Arayüz ve atlas metinleri 8 tilde mevcut ("Tiller" bölümine baqıñız).

## İmkânlar

Yalñız kodda ve sınavlarda tasdıqlanğan şeyler:

- 10 oynalğan variant, "sızıq" oyunları içün parametrli motor (Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, Latin domino) ve Mexican Train içün ayrı motor.
- 6-6 çiftli (28 taş), 9-9 çiftli (55; yalñız Matador) ve 12-12 çiftli (91; Mexican Train ve Matador) setler. 28/55/91 invarianti sınavlarda er bir adımda tekşerile.
- Noqtaları çizilgen büyük SVG taşlar; elde er taşnıñ "5–3" kibi `aria-label`i bar. Noqtalarnıñ yerine "Rakamlar" opsiyası.
- Ilanvarı masa: sızıq kenarda taşnı dik qoyıp sınırlana ve yönelişni deñiştire; ekrannıñ dışında sıfır taş (8–26 sütun kenişliklerinde 32 277 kadrda tekşerilgen, üst-üste binmeler ve kenişlik taşması olmadan); ölçek ve masştab (−, sığdır, +), 390 px’te de.
- Dört qollu spinner (All Fives, Sniff); şahsiy trenler, Meksika treni, işaretler ve açıq çiftler (Mexican Train).
- İlk oyunşı: ellerdeki eñ büyük çift (yaki Latin dominoda 6-6); qaide izin berse, bazardan çekmek; bloklanğan oyun (kimse artıq oyñalamay): eñ az oçqosı qalğan yeñe, er variantnıñ oçqo esaplav qaidesi ile (variantnıñ kartasında tasvirlengen).
- Aqiqaten farqlı üç seviyeli yapay zekâ ("Cheklemeler" bölümine baqıñız): 1 tesadüfiy/açgöz, 2 evristikalar, 3 oynalğan taşlarnı saya ve paslardan raqibniñ neyi yoqlığını çıqara. Yapay zekâ yalñız açıq körünüş + öz eli ile çalışa.
- **Yapay zekâ seviyeleri simulyasiya ile tasdıqlanğan** (`tests/niveluri-sim.test.mjs`, er variant içün bire-bir 60 oyun, yerler deñiştirilip, 2026-10-27; 4 oyunşılı Latin variantlar simulyasiya etilmegen). 3-ünci seviye Fives and Threes’ten maada er variantta 1-inci seviyeni yeñe: Block 58–2, Draw 57–3, Matador 48–12, All Fives 47–13, Muggins 45–15, Sniff 51–9, Mexican Train 58–2 (er yerde z ≥ 3,8); Fives and Threes’te 34–26 (z = 1,0, ehemiyetli degil — seviyelerniñ anda deñ derecede olğanı aqqındaki atlas notasına uyğun). 2-nci seviye 1-inci seviyeni Block, Draw, Matador ve Mexican Train’de ehemiyetli şekilde yeñe, amma All Fives (36–24), Muggins (34–26), Sniff (33–27) ve Fives and Threes’te (28–32) **yeñmey**. 3-ünci seviye 2-nci seviyeni Block, Draw, Matador, All Fives ve Sniff’te ehemiyetli şekilde yeñe; Muggins (z = 2,1) ve Fives and Threes’te (z = 1,8) farq 2,58 eşiginden aşağıdır.
- İpucu (H), yalñız öğrenüv içün açıq "yapay zekâ ellerini köster" rejimi, tekrarlanğan oyunlar içün ihtiyariy seed, yerli statistika, açıq/qarañı tema (ilk açılışta sistema tercihi qullanıla), 3 metin ölçüsi, yalñız ameliyatnıñ avtomatik oynalması (çek/pas).
- "Ameliyatnı bekâr et" (tüvme yaki U tuşı): soñki ameliyatıñızdan evelki alğa qayta (40 adımğa qadar, arada yapılğan yapay zekâ ameliyatlarını da kirsetip; alnıñ kopiyası alına, yañıdan esaplanmay). Bekâr etüv qullanılğan oyun statistikağa kirmey.
- Tesadüfiylik: reddetüv ile nümüneleme qullanğan `crypto.getRandomValues`; seed ile mulberry32 (aynı nümüneleme). Fisher–Yates qarıştıruvı.
- Erişilebilirlik: tam klaviatura ile oyun, vaziyette `aria-live`, körünüvli fokus, ğıdıqlama maqsatları ≥ 44 px (390 px’te ölçülgen; müstesna: bağış alt bilgisindeki tüvmeler, ~29 px), er ameliyattan soñ klaviatura fokusınıñ saqlanması, qontrast ≥ 4,5:1 (ekilik temanıñ renk çiftlerinde ölçülgen), `prefers-reduced-motion`, 390 px’te ufqiy aydav yoq, `<noscript>`, dinamik `lang`.

## Variantlar

| Variant | Oynala mı? | ⚠ Yaqınlaştırmalar (qısqa; tam metin ilovadaki kartada) |
|---|---|---|
| Block (çekmeden) | evet | – |
| Draw (bazardan çekip) | evet | Eller 7/7/6 (2/3/4 oyunşı), 2 taşlıq zapas (Pagat); ⚠ ihtiyariy çekmek yasaqtır (yalñız oynamağa taş olmağanda çekesiñiz) |
| All Fives (spinner ile) | evet | ⚠ 3–4 qollar yalñız spinnerniñ ekilik tarafı yapılğanından soñ açıla (amerikan qullanışı); toplamğa 5’ke yuvarlaq etmek, taş-taş degil; 3 oyunşı ile deñlikte yarımı aşağığa yuvarlaqlanıp bölüne |
| Muggins (spinnersiz All Fives) | evet | ⚠ menba ziddiyetli; "çıqqan ala" saylandı; takımlar yoq |
| Sniff | evet | amerikan variantı (köndelenen Sniff = spinner); spinnerniñ yan uçları serbest olğan müddetçe sayıla (Pagat’taki 8/14/15 misali tasdıqlanğan); ⚠ yuvarlaqlav ve bloklav menbada körsetilmegen; takımlar yoq |
| Fives and Threes | evet | ⚠ takımlar yoq (şerikler içün "chip out"); jreb ile degil, eñ büyük çift ile başlana; yapay zekâ: seviyeler ölçülebilir şekilde farqlanmay |
| Matador (toplam 7) | evet | ⚠ 9-9/12-12 içün matadorlar extrapolyasiya etilgen; menba yalñız 4 oyunşını tasvirley (2–3 — kenişletüv); 9-9/12-12’de de 7 taşlıq el; saylanğan pas qaidesi: "oynamağa taş çıqqanğa yaki 2 taş qalğanğa qadar çekesiñiz" |
| Latin domino, 2’ge qarşı 2 takımlar, venesuela üslübi, maqsat 100 | evet | ⚠ Meksika versiyası (başqa bloklav/başlav qaideleri) realizə etilmegen; yalñız Pagat’ta tasvirlengen variant; kuba/dominikan reproduktsiya etilmegen; "elni yañıdan oyna" yoq, capicúa/chuchazo/dominao bonusları yoq |
| Latin domino 200 | evet | ⚠ ne sufiy FID, ne sufiy "Doscientos" (gibrid); blokdan soñ yeñgen takımdan eñ az oçqolı oyunşı başlay; 6-6 ile açıla (FID taşlarnı çekip saylay); "Quinientos" ve "Chiva" yoq |
| Mexican Train (12-12 çiftli, şahsiy trenler) | evet | ⚠ 2–4 oyunşı (menba 10’ğa qadar izin bere); 1, 3 yaki 13 raund; 50 oçqolıq boş çift yalñız opsiya olaraq; yapay zekâ: 2 ve 3 seviyeler deñ derecede küçlü |
| Chicken Foot | yalñız atlas | realizə etilmegen (ağaç tizilişi) |
| Bergen / Double Bergen | yalñız atlas | Bergen oçqo esaplavı realizə etilmegen |
| Five Up | yalñız atlas | tam qaideler tasdıqlanmağan |
| All Threes | yalñız atlas | ayrı realizə etilmegen |
| Mıntaqa Latin variantları (Quinientos, Milo, Sudan) | yalñız atlas | – |

"Renkli dominolar" (añlaşılmaz termin) ve Sebastopol kirsetilmegen (menba saifesine baqmaq mümkün olmadı; olar aqqında hiç bir şey da'va etilmey).

**Saylanğan Latin variantı.** Latin şerikli dominolar bir qaç mıntaqa versiyasında oynala. Pagat’ta tasvirlengen venesuela/meksika versiyası (maqsat 100, soñunda yeñgen raqiplerniñ qalğan taşlarınıñ oçqolarını ala) ve 200 versiyası (FID/"Doscientos", bütün qalğan oçqolar toplana, elniñ yeñgeni soñraki elni aça) realizə etildi. Terminler: "pase" = ameliyattan vaz keçmek; "pase mutual" = tranque, yani kimse artıq oynalamağan blok (oçqosı az takım yeñe, deñlik oçqo bermey); "capot" = raqipler sıfırda qalıp yeñüv (bu yerde saylanğan tarif, federal norma degil).

## Qullanıcı rehberi

1. **Atlas**’ta variantnı saylañız ve "Oyna" tüvmesine basıñız. "Qaideler" kelip çıqışnı, qaidelerni ve yaqınlaştırmalarnı köstere.
2. Ayarlar penceresinde oyunşılar sanını, takımlarnı (4’te), yapay zekâ seviyesini, mümkün olsa seed’ni saylañız; "Oyna" tüvmesine basıñız.
3. Sıra sizge kelgende, oynalabilir taşlar kötürile ve belgilene. Taşqa basıñız; bir yeri olsa, derhal oynala, yoqsa yerni elniñ altındaki tüvmeler ile yaki masadağı işaretlengen uçqa basıp saylaysıñız.
4. Ameliyatıñız olmasa: "Çek" (D) yaki "Pas" (P). "Avto" açıq olsa, yalñız ameliyat bir saniyeden soñ avtomatik yapıla.
5. Mexican Train: ilk sıranıñız öz trenñizdeki taşlar zincirı ola bilir, soñra "Sıranı tamamla" (E). Çift bir ek taş talap ete; açıq çift qanaatlandırılmalı. Pas etkende işaretinizni trenge qoyasıñız.
6. Klaviatura: Tab ile elge, oqlar ile taşlar arasında, Enter ile oyna; D, P, E, H (ipucu), U (ameliyatnı bekâr et). Esc pencerelerni yapa.
7. Küşedeki tüvmeler: til, tema, metin ölçüsi, rakamlar, avto, statistika, aqqında. Masada masştab: −, ⤢, +.

## Tiller

Arayüz elementleri (tüvmeler, mesajlar, jurnal, neticeler) romence, inglizce, fransızca, italyanca, ispanca, portugalca, nemseçe ve macarca olıp, deñiştirgich ve avtomatik tanıtuv ile. **Uzun atlas metinleri (15 kartanıñ kelip çıqışı, tasviri, qaideleri, yaqınlaştırmaları) 8 tilniñ cümlesine tercime etilgen, ve izlev cari tildeki adnı ve tasvirni qaplay. Olğanı kibi qaldırılğanlar: menbalar tizimi (sitatalar/URL’ler; onıñ ekinci satırı romence qala) ve Latin domino terminleri (pase, tranque, capot), menbadaki kibi saqlanğan. Fransızca, italyanca, ispanca, portugalca, nemseçe ve macarca tercimeler avtomatik olıp, ana tilli qullanıcılar tarafından tekşerilmegen.** Tercime açarlarınıñ paritetiyi skript ile tekşerile (`tests/i18n-check.js`: 180 açar × 7 til, boşluqsız, aynı yer tutqıçlar ile).

## Mahremiyet ve şebeke

Telemetriya yoq, şebeke istekleri yoq, `fetch` yoq, `eval` yoq. CSP: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'` (skript hash ile bağlanğan; `style-src 'unsafe-inline'` ilmiy stil ve destek bloku içün kerek). Tercihler ve statistika `localStorage`’da saqlana (açar `domino-fara-frontiere.prefs`), yalñız `try/catch` içinde erişile; onsız ilova çalışa (`localStorage` bloklanğanda sınalğan). `innerHTML` yalñız tam sanlardan çıqarılğan SVG içün ve `esc()` ile keçirilgen satırlar içün qullanıla. Yalñız tışqı bağlantılar destek blokundaki Buy Me a Coffee’dir (`rel="noopener"`), diger repolardan aynen kopiyalanğan.

## Cheklemeler ve ihtarlar

- **Yapay zekâ**: başqalarınıñ ellerine erişimi yoq. 1-inci seviye: tesadüfiy (yaki uçlarda oçqo toplağan oyunlarda oçqoğa köre açgöz). 2-nci seviye: evristikalar (oçqolar, çevikilik, çiftler, matadorlarnı saqlav). 3-ünci seviye: ilâveten oynalğan taşlarnı saya, paslardan raqibniñ neyi yoqlığını çıqara ve raqiplerniñ pas etüv ehtimalını baalay. Ölçülgen küç (300 oyun, yerler deñiştirilip): 3-ünci seviye 1-inci seviyeni oyunlarnıñ 54–98%’inde (variantqa köre), 2-nci seviyeni 52–76%’inde yeñe; 2-nci seviye 1-inci seviyeni 48–98%’inde yeñe. **İstisnalar**: Fives and Threes’te seviyeler amelde deñ (~50%), ve Mexican Train’de 2 ve 3 seviyeler deñ derecede küçlü (3-ünci seviye 2-nciğe qarşı 44%), ekisi de 1-inci seviyeni açıq yeñe (80–85%). "Yapay zekâ ellerini köster" rejimi açıq ve yalñız öğrenüv içün; yapay zekâ zaten sizniñ elinizge baqmay.
- Bazı oyunlarnıñ qaideleri mıntaqadan mıntaqağa farqlana; yapılğan saylavlar ⚠ sütununda ve ilovadaki kartalarda.
- Bu bahis aleti degil ve federatsiyalar içün resmiy qıymeti yoq.
- Arayüz Chromium’da körüv ile tekşerildi (1280×800 ve 390×844); Safari’de, Firefox’ta yaki aqiqiy ekran oqıyıcılar ile sınalmadı.
- Şebekeli çoq oyunşılı rejim realizə etilmedi (ve etilmeycek: ilovanıñ şebekesi yoq).

## Sınavlar

Aşağıdakilerniñ cümlesi soñki `index.html`’de yürütildi (skriptler paketten tışqarıda saqlana):

- **Yapay zekâğa qarşı yapay zekâ oyunları**, er yapılış içün 500 oyun, adım-adım bağımsız legallik tasdıqlayıcı ile tekşerilgen (qaidelerden qayta yazılğan, motordan kodsız): Block 2/3/4, Draw 2/3/4, Matador 6-6/9-9/12-12 2/3/4’te, All Fives 2/3/4 + takımlar, Muggins 2/3/4, Sniff 2/3/4, Fives and Threes 2/3/4, Latin 100 ve Latin 200; Mexican Train 2/3/4 × 500 oyun × 13 raund (19 500 raund). Netice: **0 hata** (motor tıqanmaları yoq, qanunsız ameliyatlar yoq, er adımda 28/55/91 invarianti, eller ve bazar tasdıqlayıcı ile aynı, soñki oçqolar bağımsız esaplanğanlarğa deñ, elniñ soñunda yeñüv aynı).
- **El ile yazılğan senariyler**: 227 tekşerüv, 0 hata (uçlarda oçqo toplağan All Fives / Muggins / Fives and Threes, uçta çift, spinner ve spinner yoqluğı da kirip; Mexican Train: öz trendeki, başqasınıñ işaretlengen/işaretlenmegen ve Meksika trenindeki açıq çiftler, ilk sıra, işaretler, blok, 50 oçqolıq boş çift, 13 raund; ellerge erişimsiz yapay zekâ).
- **Masa tizilişi**: 32 277 kadr, 12,7 milyon tekşerüv (üst-üste binme yoq, kenişlik taşması yoq, taşlar sanı doğru), 8–26 sütun kenişlikleri.
- **UI** (Playwright + Chromium): er variant içün 1280 px ve 390 px’te arayüz vastasınen bir tam oyun oynalğan, 0 konsol hatası, 0 CSP ihlâli, 0 tışqı istek, ufqiy aydav yoq; klaviatura ile oyun; `localStorage` bloklanğan; tilni avtomatik tanıtuv; ğıdıqlama maqsatları ≥ 44 px (alt bilgi müstesna).

## Menbalar

- Pagat.com: Muggins, Block, All Fives, Sniff, Fives and Threes, Matador, Bergen, Latin Partnership Dominoes, Mexican Train, Chicken Foot ve aile saifeleri (fives ailesi, train ailesi, matador eşleşmesi, Bergen oçqo esaplavı). Qaideler metinden oqulıp realizə etildi; menba ziddiyetli yaki sessiz olğan yerde saylav ⚠ ile işaretlendi.
- Kuba, dominikan ve Sebastopol versiyaları içün menba tapılmadı; olarnıñ reproduktsiya etilgeni da'va etilmey.

## Yerli çalıştıruv

`index.html`’ni brauzerde açıñız (serverge ihtiyaç yoq). İş menbalarından yañıdan yığmaq içün: `node build.mjs`; sınavlar içün: `node tests/fuzz.js <index.html> 500`, `node tests/scenarios.js <index.html>`, `node tests/layout.js <index.html>`, `node tests/i18n-check.js` (skriptler iş qatalogında, neşir etilgen paketten tışqarıda).

## Tarih / Deñişiklikler

### 1.2.7 — 2026-10-23
- Saqlav açarları endi ilova prefiksini taşıy; mevcut malümat (tercihler, tema ve statistika) başlanğanda avtomatik köçürile, eski `.fff.json` kopiyaları ise ele de içeri alına bilir.
- fff-kit 1.2.0: prefikssiz saqlav tüzetildi

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: ğıdıqlama maqsatları ve eñ az metin ölçüsi.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: 600 000 iteratsiyalı PBKDF2, clickjacking’ge qarşı qorçalav.

- 1.2.3 — 2026-10-22: mobil ve erişilebilirlik cilası: metin eñ az 12 px ve ğıdıqlama maqsatları eñ az 24 px. er bir idare elementinde körünüvli klaviatura fokusı.
- 1.2.2 — 2026-10-22: **tüzetme**: menbalar bölümi endi er tilge tercime etilgen.
- 1.2.1 — 2026-10-19: atlasnıñ 15 kartasınıñ cümlesi (ad, kelip çıqışı, tasvir, qaideler, yaqınlaştırmalar; taxminen 21 000 işaret) fr, it, es, pt, de, hu tillerine tercime etildi; "metin inglizce" notası endi çıqmay; izlev cari tildeki adnı ve tasvirni qaplay.
- 1.1.0 — 2026-10-14: Yedek nusqa ve malümatnı belgilev (fff-kit).

- 1.0.0 — 2026-10-12: versiya ve soñki yañartuv tarihı ilovada köstergile (ilk numeralı versiya; "Aqqında" diyalogında).

7-nci raund:
- Başlanğan (ilk ameliyattan soñ) ve bitmegen oyun endi saifeni yañıdan yükleğende yaki yapqanda brauzerniñ tasdığını soray (`beforeunload`), oyunnı tesadüfen yoğaltmaq içün; "oyun bitti"den soñ ve ilk ameliyattan evel sual çıqmay. Oyun ziyaretler arasında saqlanmay. CSP hashı yañıdan esaplandı; axe-core = 1280 ve 360 px’te 0 ihlâl.
- "Yerli çalıştıruv" bölümindeki `tests/` toplamı ve `build.mjs` neşir etilgen repodan tışqarıda qala (orada da körsetilgen); tekşerüvler: `node --check`, arayüz vastasınen bir oyun, 0 konsol/CSP hatası.

6-ncı raund:
- Yañı: 40 hal yığınlı "Ameliyatnı bekâr et" (U); bekâr etüvli oyunlar statistikadan çıqarıla. Başlanğıç tema, başqası saqlanmağan olsa, `prefers-color-scheme`’ni ızına. Oyun jurnalı klaviaturadan aydalabile (`tabindex` ile landmark). CSP hashı yañıdan esaplandı.
- İki uçqa qoyulabilgen taşnı saylağanıñızda, endi tayinat tüvmeleriniñ üstünde "… qayda qoyuvnı saylañız" körünüvli mesajı çıqa (evel yalñız vaziyet mesajı bar edi).
- Erişilebilirlik: atlastaki karta başlıqları h2 (h1 altında doğru tertip), destek bloku `complementary` landmark; axe-core = 1280 ve 360 px’te 0 ihlâl. Skriptniñ CSP hashı yañıdan esaplandı.
- Not: README’deki sınav toplamı (`tests/`) ve `build.mjs` bu repoda yoq; deñişiklikten soñ `node --check`, arayüz vastasınen bir oyun ve 0 konsol/CSP hatası tekşerildi.

## Lisenziya

MIT — `LICENSE` dosyasına baqıñız.

## Ticaret adları

"Mexican Train" ve diger mahsulat adları ozlarınıñ saiplerinıñ ticaret markaları ola bilir; ilova olar ile bağlı degil, adlar an'aneviy domino qaideleri içün tasvir maqsadı ile qullanıla.

## Müellif

Alexandru-Ionuț Chiuță (Alexio).

## Bağımsız denetim

Ayrı bir hasmane denetim tüzetti: Draw’daki eller, Sniff oçqo esaplavı, Latin 200’de blokdan soñki başlağan oyunşı, `localStorage`’da bozulğan statistikada çöküv, klaviatura fokusınıñ yoğalması, qanunsız yapay zekâ ameliyatı içün zapas yol. Soñki versiyada yürütildi: bağımsız fuzz (sızıq + tren), 135 senariy, yapay zekâ içün gizli malümat sınavı, 6000 masa, RNG, i18n, ve qurucınıñ sınavları.
