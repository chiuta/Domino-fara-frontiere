# Domino fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı; 2026-10-27 tarihli inceleme uygulandı (bkz. CHANGELOG.md); birleşik yerel çok oyunculu mod **planlanmıştır**, henüz uygulanmamıştır · **Çevrimdışı:** tam (ağ isteği yok)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Bir domino atlası ve yerel bir yapay zekâya karşı oyun: oynanabilir 10 çeşit (2–4 oyuncu, kuralın gerektirdiği yerde 2'ye 2 takımlar) ve yalnızca belgelenmiş 5 kayıt. Tek bir HTML dosyası, çevrimdışı, bağımlılık yok.

Oynanabilir (10): Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, Latin 2v2 (hedef 100), Latin 200, Mexican Train. Yalnızca atlas (5): Chicken Foot, Bergen / Double Bergen, Five Up, All Threes, bölgesel Latin çeşitleri (Quinientos, Milo, Sudan).

**Canlı uygulama:** https://chiuta.github.io/Domino-fara-frontiere/

![Ekran görüntüsü: bir Latin domino masası, uçları işaretlenmiş kıvrılan bir hat](screenshot.en.png)

## Nedir

Bir domino atlası (köken, kurallar, yaklaşımlar) ve uygulanan çeşitler için, 1–3 yapay zekâ oyuncusuna karşı oynadığınız (0 numaralı koltuk) bir oyun masası. Kural motoru, Node'da sınanabilmesi için aynı dosyada arayüzden ayrılmıştır. Arayüz ve atlas metinleri 8 dilde mevcuttur ("Diller" bölümüne bakın).

## Özellikler

Yalnızca kodda ve testlerde doğrulananlar:

- 10 oynanabilir çeşit, "hat" oyunları (Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, Latin domino) için parametreli bir motor ve Mexican Train için ayrı bir motor.
- Double-6 (28 taş), double-9 (55; yalnızca Matador) ve double-12 (91; Mexican Train ve Matador) takımları. 28/55/91 değişmezi testlerde her hamlede doğrulanır.
- Noktaları çizilmiş büyük SVG taşlar; elindeki her taşın "5–3" biçiminde bir `aria-label` değeri vardır. Noktalar yerine bir "Rakamlar" seçeneği.
- Kıvrılan masa: hat kenarda dikey yerleştirilmiş bir taşla kırılır ve yön değiştirir; ekran dışında sıfır taş (8–26 sütun genişliklerinde 32.277 anlık görüntüde doğrulandı; örtüşme yok, genişlik taşması yok); kaydırma ve yakınlaştırma (−, sığdır, +), 390 px dahil.
- Dört kollu spinner (All Fives, Sniff); kişisel trenler, Meksika treni, işaretçiler ve açık dubleler (Mexican Train).
- İlk oyuncu: ellerdeki en yüksek duble (Latin dominoda 6-6); kuralın izin verdiği yerde çekme yığınından (boneyard) taş çekme; tıkanmış oyun (artık kimse oynayamaz): her çeşidin puanlama kuralına göre elinde en az puan kalan kazanır (çeşidin kartında açıklanmıştır).
- Gerçekten farklılaşan üç düzeyli yapay zekâ ("Sınırlar" bölümüne bakın): 1 rastgele/açgözlü, 2 sezgisel yöntemler, 3 oynanan taşları sayar ve pas geçişlerinden bir rakibin elinde olmayanı çıkarır. Yapay zekâ yalnızca herkese açık görünümle + kendi eliyle çalışır.
- **Yapay zekâ düzeyleri simülasyonla doğrulandı** (`tests/niveluri-sim.test.mjs`, çeşit başına bire bir 60 oyun, koltuklar dönüşümlü, 2026-10-27; 4 oyunculu Latin çeşitleri simüle edilmez). Düzey 3, Fives and Threes dışındaki her çeşitte düzey 1'i yener: Block 58–2, Draw 57–3, Matador 48–12, All Fives 47–13, Muggins 45–15, Sniff 51–9, Mexican Train 58–2 (hepsinde z ≥ 3,8); Fives and Threes'te 34–26 (z = 1,0, anlamlı değil — atlas notundaki, düzeylerin orada neredeyse eşit olduğu bilgisiyle uyumlu). Düzey 2, Block, Draw, Matador ve Mexican Train'de düzey 1'i anlamlı biçimde yener, ancak All Fives (36–24), Muggins (34–26), Sniff (33–27) ve Fives and Threes'te (28–32) yenmez. Düzey 3, Block, Draw, Matador, All Fives ve Sniff'te düzey 2'yi anlamlı biçimde yener; Muggins (z = 2,1) ve Fives and Threes'te (z = 1,8) fark 2,58 eşiğinin altındadır.
- İpucu (H), yalnızca öğrenme amaçlı açık bir "yapay zekâ ellerini göster" modu, yeniden üretilebilir oyunlar için isteğe bağlı bir tohum, yerel istatistikler, açık/koyu tema (ilk açılışta sistem tercihi izlenir), 3 metin boyutu, tek hamlenin otomatik oynanması (çek/pas).
- "Hamleyi geri al" (düğme veya U tuşu): son hamlenizden önceki duruma döner (40 adıma kadar, bu arada yapılan yapay zekâ hamleleri dahil; durum yeniden hesaplanmaz, klonlanır). Geri almayı kullandığınız bir oyun istatistiklere sayılmaz.
- Rastgelelik: ret örneklemesiyle `crypto.getRandomValues`; tohumla birlikte mulberry32 (aynı örnekleme). Fisher–Yates karıştırması.
- Erişilebilirlik: tam klavye ile oyun, durum üzerinde `aria-live`, görünür odak, dokunma hedefleri ≥ 44 px (390 px'te ölçüldü; istisna: bağış altbilgisindeki düğmeler, ~29 px), her hamleden sonra korunan klavye odağı, kontrast ≥ 4,5:1 (her iki temanın renk çiftlerinde ölçüldü), `prefers-reduced-motion`, 390 px'te yatay kaydırma yok, `<noscript>`, dinamik `lang`.

## Çeşitler

| Çeşit | Oynanabilir mi? | ⚠ Yaklaşımlar (kısaca; tam metin uygulama içi kartta) |
|---|---|---|
| Block (çekmesiz) | evet | – |
| Draw (çekme yığınından çekme) | evet | Eller 7/7/6 (2/3/4 oyuncu), 2 taşlık bir yedek (Pagat); ⚠ isteğe bağlı çekmeye izin verilmez (yalnızca oynayamadığınızda çekersiniz) |
| All Fives (spinner ile) | evet | ⚠ 3–4. kollar yalnızca spinnerin her iki yanı kapatıldıktan sonra açılır (Amerikan uygulaması); yuvarlama taş taş değil toplam üzerinden 5'e yapılır; 3 oyuncuda beraberlikte yarı, aşağı yuvarlanarak bölünür |
| Muggins (spinnersız All Fives) | evet | ⚠ kaynak tutarsız; "eli bitiren toplar" seçildi; takım yok |
| Sniff | evet | Amerikan çeşidi (enine Sniff = spinner); spinnerin yan uçları boş oldukları sürece sayılır (Pagat'taki 8/14/15 örneği doğrulandı); ⚠ yuvarlama ve tıkanma kaynak tarafından belirtilmemiş; takım yok |
| Fives and Threes | evet | ⚠ takım yok (ortaklarda "chip out"); kura yerine en yüksek dubleyle açar; yapay zekâ: düzeyler ölçülebilir biçimde farklılaşmaz |
| Matador (toplam 7) | evet | ⚠ double-9/12 için matadorlar ekstrapolasyonla belirlendi; kaynak yalnızca 4 oyuncuyu anlatır (2–3 bir uzantıdır); 7 taşlık el double-9/12'de de geçerli; seçilen pas kuralı: "oynayabilene veya 2 taş kalana dek çekersiniz" |
| 2v2 takımlı Latin domino, Venezuela usulü, hedef 100 | evet | ⚠ Meksika sürümü (farklı tıkanma/başlangıç kuralları) uygulanmadı; yalnızca Pagat'ta anlatılan çeşit; Küba/Dominik sürümleri yeniden üretilmedi; "eli yeniden dağıtma" yok, capicúa/chuchazo/dominao bonusları yok |
| Latin domino 200 | evet | ⚠ ne saf FID ne saf "Doscientos" (bir melez); tıkanmadan sonra kazanan takımın en az puanlı oyuncusu başlar; 6-6 ile açılır (FID taş çekerek seçer); "Quinientos" ve "Chiva" yok |
| Mexican Train (double-12, kişisel trenler) | evet | ⚠ 2–4 oyuncu (kaynak 10'a izin verir); 1, 3 veya 13 tur; 50 puanlık boş duble yalnızca seçenek olarak; yapay zekâ: 2. ve 3. düzeyler eşit güçlüdür |
| Chicken Foot | yalnızca atlas | uygulanmadı (ağaç dizilimi) |
| Bergen / Double Bergen | yalnızca atlas | Bergen puanlaması uygulanmadı |
| Five Up | yalnızca atlas | tam kurallar doğrulanmadı |
| All Threes | yalnızca atlas | ayrıca uygulanmadı |
| Bölgesel Latin çeşitleri (Quinientos, Milo, Sudan) | yalnızca atlas | – |

"Renkli dominolar" (belirsiz bir terim) ve Sebastopol dahil edilmemiştir (kaynak sayfa incelenemedi; bunlar hakkında hiçbir iddiada bulunulmaz).

**Seçilen Latin çeşidi.** Latin ortaklı dominolar çeşitli bölgesel sürümlerde oynanır. Pagat'ta anlatılan Venezuela/Meksika sürümü (hedef 100, sonunda kazanan rakiplerin kalan taşlarının puanlarını alır) ve 200 sürümü (FID/"Doscientos", kalan tüm puanlar toplanır, elin kazananı bir sonrakini açar) uygulanmıştır. Terimler: "pase" = hamle yapmaktan kaçınma; "pase mutual" = tranque, yani kimsenin artık oynayamadığı tıkanma (daha az puanı olan takım kazanır, beraberlik puan getirmez); "capot" = rakipler sıfırdayken kazanılan zafer (burada seçilmiş bir tanım, federasyon normu değil).

## Kullanım kılavuzu

1. **Atlas**'ta bir çeşit seçin ve "Oyna"ya basın. "Kurallar" kökeni, kuralları ve yaklaşımları gösterir.
2. Ayarlar penceresinde oyuncu sayısını, takımları (4 kişide), yapay zekâ düzeyini, isteğe bağlı olarak bir tohumu seçin; "Oyna"ya basın.
3. Sıra sizdeyken oynanabilir taşlar yükseltilir ve vurgulanır. Bir taşa basın; tek bir hedefi varsa hemen oynanır, aksi halde hedefi elin altındaki düğmelerle veya masadaki işaretli bir uca basarak seçersiniz.
4. Hamleniz yoksa: "Çek" (D) veya "Pas" (P). "Otomatik" açıkken tek hamle bir saniye sonra otomatik yapılır.
5. Mexican Train: ilk sıranız kendi treninize bir taş zinciri olabilir, ardından "Sırayı bitir" (E). Bir duble ek bir taş gerektirir; açık bir duble karşılanmalıdır. Pas geçtiğinizde işaretçinizi trenin üzerine koyarsınız.
6. Klavye: Tab ile ele, oklarla taşlar arasında, oynamak için Enter; D, P, E, H (ipucu), U (hamleyi geri al). Esc pencereleri kapatır.
7. Köşedeki düğmeler: dil, tema, metin boyutu, rakamlar, otomatik, istatistikler, hakkında. Masada yakınlaştırma: −, ⤢, +.

## Diller

Arayüz öğeleri (düğmeler, iletiler, günlük, sonuçlar) Romence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca ve Macarcadır; bir değiştirici ve otomatik algılama vardır. **Uzun atlas metinleri (15 kartın tümünün kökeni, açıklaması, kuralları, yaklaşımları) 8 dilin hepsine çevrilmiştir ve arama, geçerli dildeki adı ve açıklamayı kapsar. Olduğu gibi bırakılanlar: kaynak listesi (alıntılar/URL'ler; ikinci satırı Romence kalır) ve Latin domino terimleri (pase, tranque, capot), kaynaktaki gibi korunmuştur. Fransızca, İtalyanca, İspanyolca, Portekizce, Almanca ve Macarca çeviriler otomatiktir ve anadili konuşanlarca doğrulanmamıştır.** Çeviri anahtarlarının eşitliği bir betikle doğrulanır (`tests/i18n-check.js`: 180 anahtar × 7 dil, boşluk yok, aynı yer tutucular).

## Gizlilik ve ağ

Telemetri yok, ağ isteği yok, `fetch` yok, `eval` yok. CSP: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'` (betik karma değeriyle bağlanmıştır; satır içi stil ve destek bloğu için `style-src 'unsafe-inline'` gereklidir). Tercihler ve istatistikler yalnızca `try/catch` içinde erişilen `localStorage` içinde tutulur (anahtar `domino-fara-frontiere.prefs`); o olmadan uygulama çalışır (`localStorage` engellenerek sınandı). `innerHTML` yalnızca tam sayılardan üretilen SVG ve `esc()` işlevinden geçirilen dizeler için kullanılır. Tek dış bağlantılar, destek bloğundaki Buy Me a Coffee'dir (`rel="noopener"`); diğer depolardan aynen kopyalanmıştır.

## Sınırlar ve uyarılar

- **Yapay zekâ**: başkalarının ellerine erişimi yoktur. Düzey 1: rastgele (veya uçlardan puan veren oyunlarda puan bakımından açgözlü). Düzey 2: sezgisel yöntemler (puan, esneklik, dubleler, matadorları saklama). Düzey 3: ek olarak oynanan taşları sayar, pas geçişlerinden bir rakibin elinde olmayanı çıkarır ve rakiplerin pas geçme olasılığını tahmin eder. Ölçülen güç (300 oyun, dönüşümlü koltuklar): düzey 3, oyunların %54–98'inde (çeşide bağlı olarak) düzey 1'i, %52–76'sında düzey 2'yi yener; düzey 2, düzey 1'i %48–98 oranında yener. **İstisnalar**: Fives and Threes'te düzeyler pratikte eşittir (~%50), Mexican Train'de ise 2. ve 3. düzeyler eşit güçlüdür (düzey 3'ün 2'ye karşı oranı %44); ikisi de düzey 1'i açıkça yener (%80–85). "Yapay zekâ ellerini göster" modu açıktır ve yalnızca öğrenme içindir; yapay zekâ zaten sizin elinize bakmaz.
- Bazı oyunların kuralları bölgeden bölgeye değişir; yapılan seçimler ⚠ sütununda ve uygulama içi kartlardadır.
- Bir bahis aracı değildir ve federasyonlar için resmî bir değeri yoktur.
- Arayüz Chromium'da (1280×800 ve 390×844) görsel olarak denetlendi; Safari'de, Firefox'ta veya gerçek ekran okuyucularla sınanmadı.
- Ağ üzerinden çok oyunculu mod uygulanmadı (ve uygulanmayacak: uygulamanın ağı yoktur).

## Testler

Aşağıdakilerin hepsi son `index.html` üzerinde çalıştırıldı (betikler paketin dışında tutulur):

- **Yapay zekâ–yapay zekâ oyunları**, yapılandırma başına 500 oyun, bağımsız bir yasallık doğrulayıcısı tarafından adım adım doğrulandı (kurallardan yeniden uygulandı, motordan kod içermez): Block 2/3/4, Draw 2/3/4, Matador double-6/9/12 için 2/3/4, All Fives 2/3/4 + takımlar, Muggins 2/3/4, Sniff 2/3/4, Fives and Threes 2/3/4, Latin 100 ve Latin 200; Mexican Train 2/3/4 × 500 oyun × 13 tur (19.500 tur). Sonuç: **0 başarısızlık** (motor kilitlenmesi yok, yasadışı hamle yok, her hamlede 28/55/91 değişmezi, eller ve çekme yığını doğrulayıcıyla özdeş, bitiş puanları bağımsız hesaplananlara eşit, el sonu kazancı özdeş).
- **El yazımı senaryolar**: 227 denetim, 0 başarısızlık (uçlardan puanlayan All Fives / Muggins / Fives and Threes, uçtaki bir duble, spinner ve spinner yokluğu dahil; Mexican Train: kendi trenindeki, başkasının işaretli/işaretsiz trenindeki ve Meksika trenindeki açık dubleler, ilk sıra, işaretçiler, tıkanma, 50 puanlık boş duble, 13 tur; ellere erişimi olmayan yapay zekâ).
- **Masa yerleşimi**: 32.277 anlık görüntü, 12,7 milyon denetim (örtüşme yok, genişlik taşması yok, doğru taş sayısı), 8 ila 26 sütun genişlikleri.
- **Arayüz** (Playwright + Chromium): her çeşit için 1280 px ve 390 px'te arayüz üzerinden oynanan bir tam oyun, 0 konsol hatası, 0 CSP ihlali, 0 dış istek, yatay kaydırma yok; klavye ile oyun; `localStorage` engelli; dil otomatik algılama; dokunma hedefleri ≥ 44 px (altbilgi hariç).

## Kaynaklar

- Pagat.com: Muggins, Block, All Fives, Sniff, Fives and Threes, Matador, Bergen, Latin Partnership Dominoes, Mexican Train, Chicken Foot ve aile sayfaları (fives ailesi, train ailesi, matador eşleştirmesi, Bergen puanlaması). Kurallar metinden okunup uygulanmıştır; kaynağın tutarsız veya sessiz olduğu yerlerde seçim ⚠ ile işaretlenmiştir.
- Küba, Dominik ve Sebastopol sürümleri için hiçbir kaynağa başvurulamamıştır; bunların yeniden üretildiği iddia edilmez.

## Yerel olarak çalıştırma

`index.html` dosyasını bir tarayıcıda açın (sunucu gerekmez). Çalışma kaynaklarından yeniden derlemek için: `node build.mjs`; testler için: `node tests/fuzz.js <index.html> 500`, `node tests/scenarios.js <index.html>`, `node tests/layout.js <index.html>`, `node tests/i18n-check.js` (betikler çalışma dizinindedir, yayımlanan paketin dışındadır).

## Geçmiş / Değişiklik günlüğü

### 1.2.7 — 2026-10-23
- Depolama anahtarları artık uygulama önekini taşıyor (`domino-fara-frontiere.prefs`); mevcut veriler (tercihler, tema ve istatistikler) başlangıçta otomatik olarak taşınır ve eski `.fff.json` kopyaları hâlâ içe aktarılabilir.
- fff-kit 1.2.0: öneksiz depolama düzeltildi

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, clickjacking karşıtı koruma.

- 1.2.3 — 2026-10-22: mobil ve erişilebilirlik cilası: metin en az 12 px ve dokunma hedefleri en az 24 px. her denetimde görünür klavye odağı.
- 1.2.2 — 2026-10-22: **düzeltme**: kaynaklar bölümü artık her dile çevrilmiştir.
- 1.2.1 — 2026-10-19: 15 atlas kartının tümü (ad, köken, açıklama, kurallar, yaklaşımlar; yaklaşık 21.000 karakter) fr, it, es, pt, de, hu dillerine çevrildi; "metin İngilizce" notu artık görünmüyor; arama geçerli dildeki adı ve açıklamayı kapsıyor.
- 1.1.0 — 2026-10-14: Yedekleme ve veri etiketleme (fff-kit).

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir (ilk numaralı sürüm; "Hakkında" iletişim kutusunda).

7. Tur:
- Başlamış (ilk hamleden sonra) ve bitmemiş bir oyun, yanlışlıkla kaybetmemeniz için sayfa yeniden yüklenirken veya kapatılırken artık tarayıcının onayını ister (`beforeunload`); "oyun bitti" sonrasında ve ilk hamleden önce soru çıkmaz. Oyun ziyaretler arasında kaydedilmez. CSP karması yeniden hesaplandı; axe-core = 1280 ve 360 px'te 0 ihlal.
- "Yerel olarak çalıştırma" bölümündeki `tests/` takımı ve `build.mjs` yayımlanan deponun dışında kalır (orada da belirtilmiştir); denetimler: `node --check`, arayüz üzerinden bir oyun, 0 konsol/CSP hatası.

6. Tur:
- Yeni: 40 durumluk bir yığınla "Hamleyi geri al" (U); geri almalı oyunlar istatistiklerin dışında tutulur. Başka bir tema kaydedilmemişse başlangıç teması `prefers-color-scheme` değerini izler. Oyun günlüğü klavyeden kaydırılabilir (`tabindex` taşıyan bir landmark). CSP karması yeniden hesaplandı.
- İki uca yerleştirilebilen bir taş seçtiğinizde, hedef düğmelerinin üzerinde artık görünür bir "… nereye yerleştirileceğini seçin" iletisi çıkıyor (önceden yalnızca durum iletisi vardı).
- Erişilebilirlik: atlastaki kart başlıkları h2'dir (h1 altında doğru sıra), destek bloğu bir `complementary` landmark'tır; axe-core = 1280 ve 360 px'te 0 ihlal. Betiğin CSP karması yeniden hesaplandı.
- Not: README'deki test takımı (`tests/`) ve `build.mjs` bu depoda yoktur; değişiklikten sonra `node --check`, arayüz üzerinden bir oyun ve 0 konsol/CSP hatası doğrulandı.

## Lisans

MIT — `LICENSE` dosyasına bakın.

## Ticari adlar

"Mexican Train" ve diğer ürün adları sahiplerinin ticari markaları olabilir; uygulamanın onlarla bir bağı yoktur ve adlar geleneksel domino kuralları için betimleyici olarak kullanılmıştır.

## Yazar

Alexandru-Ionuț Chiuță (Alexio).

## Bağımsız denetim

Ayrı bir hasım denetimi şunları düzeltti: Draw'daki eller, Sniff puanlaması, Latin 200'de tıkanmadan sonra başlayan oyuncu, localStorage'da bozulmuş istatistiklerde bir çökme, klavye odağı kaybı, yasadışı bir yapay zekâ hamlesi için bir yedek çözüm. Son sürümde çalıştırıldı: bağımsız fuzz (hat + tren), 135 senaryo, yapay zekâ için gizli bilgi testi, 6000 tahta, RNG, i18n ve ayrıca yapımcının testleri.
