# Domino fără frontiere

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.3 · **Ostatnia aktualizacja:** 22.11.2026

**Stan:** stabilna; przegląd z 27.10.2026 uwzględniony (zob. CHANGELOG.md); ujednolicony lokalny tryb wieloosobowy jest **planowany**, jeszcze nie zaimplementowany · **Offline:** pełny (brak żądań sieciowych)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Atlas domina i gra przeciwko lokalnej sztucznej inteligencji: 10 wariantów do gry (2–4 graczy, drużyny 2 na 2 tam, gdzie wymaga tego reguła) oraz 5 pozycji wyłącznie opisanych. Jeden plik HTML, offline, bez zależności.

Grywalne (10): Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, Latin 2v2 (cel 100), Latin 200, Mexican Train. Tylko w atlasie (5): Chicken Foot, Bergen / Double Bergen, Five Up, All Threes, regionalne warianty łacińskie (Quinientos, Milo, Sudan).

**Działająca aplikacja:** https://chiuta.github.io/Domino-fara-frontiere/

![Zrzut ekranu: łaciński stół domina, wijąca się linia z zaznaczonymi końcami](screenshot.en.png)

## Czym jest

Atlas domina (pochodzenie, zasady, przybliżenia) oraz, dla zaimplementowanych wariantów, stół do gry, przy którym grasz (miejsce 0) przeciwko 1–3 graczom sterowanym przez sztuczną inteligencję. Silnik zasad jest oddzielony od interfejsu w tym samym pliku, tak aby można go było testować w Node. Interfejs i teksty atlasu są dostępne w 8 językach (zob. „Języki”).

## Funkcje

Tylko to, co zostało zweryfikowane w kodzie i w testach:

- 10 wariantów do gry, parametryzowany silnik dla gier „liniowych” (Block, Draw, All Fives, Muggins, Sniff, Fives and Threes, Matador, domino łacińskie) oraz osobny silnik dla Mexican Train.
- Zestawy double-6 (28 kości), double-9 (55; tylko Matador) i double-12 (91; Mexican Train i Matador). Niezmiennik 28/55/91 jest sprawdzany w testach przy każdym ruchu.
- Duże kości SVG z narysowanymi oczkami; każda kość w ręce ma `aria-label` w formie „5–3”. Opcja „Cyfry” zamiast oczek.
- Wijący się stół: linia łamie się na krawędzi kością ułożoną pionowo i zmienia kierunek; zero kości poza ekranem (zweryfikowano na 32 277 zrzutach przy szerokościach 8–26 kolumn, bez nakładania się i bez przekroczenia szerokości); przewijanie i powiększanie (−, dopasuj, +), także przy 390 px.
- Spinner z czterema ramionami (All Fives, Sniff); osobiste pociągi, pociąg meksykański, znaczniki i otwarte dublety (Mexican Train).
- Pierwszy gracz: najwyższy dublet w rękach (lub 6-6 w domino łacińskim); dobieranie z talii tam, gdzie reguła na to pozwala; gra zablokowana (nikt nie może już zagrać): wygrywa ten, komu zostało najmniej punktów, według zasady punktacji każdego wariantu (opisanej na karcie wariantu).
- Sztuczna inteligencja na trzech naprawdę różnych poziomach (zob. „Ograniczenia”): 1 losowy/zachłanny, 2 heurystyki, 3 liczy zagrane kości i z pasów wnioskuje, czego przeciwnik nie ma. Sztuczna inteligencja korzysta tylko z widoku publicznego + własnej ręki.
- **Poziomy sztucznej inteligencji zweryfikowane symulacją** (`tests/niveluri-sim.test.mjs`, 60 gier jeden na jednego dla każdego wariantu, zamiana miejsc, 27.10.2026; warianty łacińskie dla 4 graczy nie są symulowane). Poziom 3 pokonuje poziom 1 we wszystkich wariantach z wyjątkiem Fives and Threes: Block 58–2, Draw 57–3, Matador 48–12, All Fives 47–13, Muggins 45–15, Sniff 51–9, Mexican Train 58–2 (wszystkie z ≥ 3,8); w Fives and Threes 34–26 (z = 1,0, nieistotne — zgodnie z uwagą w atlasie, że poziomy są tam niemal równe). Poziom 2 pokonuje poziom 1 istotnie w Block, Draw, Matador i Mexican Train, ale **nie** w All Fives (36–24), Muggins (34–26), Sniff (33–27) i Fives and Threes (28–32). Poziom 3 pokonuje poziom 2 istotnie w Block, Draw, Matador, All Fives i Sniff; w Muggins (z = 2,1) i Fives and Threes (z = 1,8) różnica jest poniżej progu 2,58.
- Podpowiedź (H), jawny tryb „pokaż ręce sztucznej inteligencji” wyłącznie do nauki, opcjonalny seed do powtarzalnych gier, lokalne statystyki, jasny/ciemny motyw (przy pierwszym otwarciu stosowane jest ustawienie systemowe), 3 rozmiary tekstu, automatyczne wykonanie jedynego ruchu (dobranie/pas).
- „Cofnij ruch” (przycisk lub klawisz U): wraca do stanu sprzed twojego ostatniego ruchu (do 40 kroków, wraz z ruchami sztucznej inteligencji wykonanymi w międzyczasie; stan jest klonowany, a nie przeliczany). Gra, w której użyto cofania, nie liczy się do statystyk.
- Losowość: `crypto.getRandomValues` z rejection sampling; z seedem mulberry32 (to samo próbkowanie). Tasowanie Fisher–Yates.
- Dostępność: pełna gra z klawiatury, `aria-live` na statusie, widoczny fokus, cele dotykowe ≥ 44 px (zmierzone przy 390 px; wyjątek: przyciski w stopce z darowiznami, ~29 px), fokus klawiatury zachowany po każdym ruchu, kontrast ≥ 4,5:1 (zmierzony na parach kolorów obu motywów), `prefers-reduced-motion`, brak przewijania poziomego przy 390 px, `<noscript>`, dynamiczne `lang`.

## Warianty

| Wariant | Grywalny? | ⚠ Przybliżenia (w skrócie; pełny tekst jest na karcie w aplikacji) |
|---|---|---|
| Block (bez dobierania) | tak | – |
| Draw (dobieranie z talii) | tak | Ręce 7/7/6 (2/3/4 graczy), rezerwa 2 kości (Pagat); ⚠ dobrowolne dobieranie nie jest dozwolone (dobiera się tylko wtedy, gdy nie można zagrać) |
| All Fives (ze spinnerem) | tak | ⚠ ramiona 3–4 otwierają się dopiero po zakryciu obu stron spinnera (zwyczaj amerykański); zaokrąglenie do 5 na sumie, a nie kość po kości; przy 3 graczach remis dzieli połowę zaokrągloną w dół |
| Muggins (All Fives bez spinnera) | tak | ⚠ źródło jest niespójne; wybrano „kto skończy, zbiera”; bez drużyn |
| Sniff | tak | wariant amerykański (poprzeczny Sniff = spinner); boczne końce spinnera są liczone, dopóki są wolne (zweryfikowano przykład 8/14/15 z Pagat); ⚠ zaokrąglenie i blokadę źródło pomija; bez drużyn |
| Fives and Threes | tak | ⚠ bez drużyn („chip out” u partnerów); zaczyna się najwyższym dubletem zamiast losowaniem; sztuczna inteligencja: poziomy nie różnią się mierzalnie |
| Matador (suma 7) | tak | ⚠ matadory dla double-9/12 są ekstrapolowane; źródło opisuje tylko 4 graczy (2–3 to rozszerzenie); ręka 7 kości także przy double-9/12; wybrana reguła pasa: „dobiera się, aż można zagrać lub zostaną 2 kości” |
| Domino łacińskie w drużynach 2v2, styl wenezuelski, cel 100 | tak | ⚠ wersja meksykańska (inne zasady blokady/rozpoczęcia) nie jest zaimplementowana; tylko wariant opisany na Pagat; kubańska/dominikańska nie są odtworzone; brak „powtórzenia ręki”, brak bonusów capicúa/chuchazo/dominao |
| Domino łacińskie 200 | tak | ⚠ ani czyste FID, ani czyste „Doscientos” (hybryda); po blokadzie zaczyna gracz z najmniejszą liczbą punktów z drużyny zwycięskiej; otwiera 6-6 (FID wybiera przez losowanie kości); bez „Quinientos” i „Chiva” |
| Mexican Train (double-12, pociągi osobiste) | tak | ⚠ 2–4 graczy (źródło dopuszcza 10); 1, 3 lub 13 rund; puste podwójne za 50 tylko jako opcja; sztuczna inteligencja: poziomy 2 i 3 są równie silne |
| Chicken Foot | tylko atlas | niezaimplementowane (układ drzewiasty) |
| Bergen / Double Bergen | tylko atlas | punktacja Bergen nie jest zaimplementowana |
| Five Up | tylko atlas | pełne zasady nie zostały zweryfikowane |
| All Threes | tylko atlas | nie zaimplementowane osobno |
| Regionalne warianty łacińskie (Quinientos, Milo, Sudan) | tylko atlas | – |

„Kolorowe domina” (pojęcie niejednoznaczne) i Sebastopol nie są uwzględnione (nie można było zajrzeć do strony źródłowej; nic o nich nie twierdzimy).

**Wybrany wariant łaciński.** Łacińskie domino partnerskie gra się w kilku regionalnych wersjach. Zaimplementowano wersję wenezuelską/meksykańską opisaną na Pagat (cel 100, na końcu zwycięzca zabiera punkty pozostałych kości przeciwników) oraz wersję 200 (FID/„Doscientos”, wszystkie pozostałe punkty się sumuje, zwycięzca rozdania otwiera następne). Terminy: „pase” = rezygnacja z ruchu; „pase mutual” = tranque, czyli blokada, w której nikt już nie może zagrać (wygrywa drużyna z mniejszą liczbą punktów, remis nie daje punktów); „capot” = zwycięstwo przy zerze przeciwników (definicja przyjęta tutaj, a nie norma federacyjna).

## Instrukcja użytkownika

1. W **Atlasie** wybierz wariant i naciśnij „Graj”. „Zasady” pokazują pochodzenie, zasady i przybliżenia.
2. W oknie ustawień wybierz liczbę graczy, drużyny (przy 4), poziom sztucznej inteligencji, ewentualnie seed; naciśnij „Graj”.
3. Gdy jest twoja kolej, kości, które można zagrać, są podniesione i podświetlone. Naciśnij kość; jeśli ma jedno miejsce docelowe, zostaje zagrana od razu, w przeciwnym razie miejsce docelowe wybierasz przyciskami pod ręką lub naciskając zaznaczony koniec na stole.
4. Jeśli nie masz ruchu: „Dobierz” (D) lub „Pas” (P). Przy włączonym „Auto” jedyny ruch jest wykonywany automatycznie po sekundzie.
5. Mexican Train: twoja pierwsza kolejka może być łańcuchem kości na twoim pociągu, potem „Zakończ kolejkę” (E). Dublet wymaga dodatkowej kości; otwarty dublet musi zostać zaspokojony. Gdy pasujesz, kładziesz swój znacznik na pociągu.
6. Klawiatura: Tab do ręki, strzałki między kośćmi, Enter, aby zagrać; D, P, E, H (podpowiedź), U (cofnij ruch). Esc zamyka okna.
7. Przyciski w rogu: język, motyw, rozmiar tekstu, cyfry, auto, statystyki, informacje. Powiększenie na stole: −, ⤢, +.

## Języki

Elementy interfejsu (przyciski, komunikaty, dziennik, wyniki) są po rumuńsku, angielsku, francusku, włosku, hiszpańsku, portugalsku, niemiecku i węgiersku, z przełącznikiem i automatycznym wykrywaniem. **Długie teksty atlasu (pochodzenie, opis, zasady, przybliżenia wszystkich 15 kart) są przetłumaczone na wszystkie 8 języków, a wyszukiwanie obejmuje nazwę i opis w bieżącym języku. Pozostawione bez zmian: lista źródeł (cytaty/URL; jej druga linia pozostaje po rumuńsku) oraz terminy domina łacińskiego (pase, tranque, capot), zachowane jak w źródle. Tłumaczenia na francuski, włoski, hiszpański, portugalski, niemiecki i węgierski są automatyczne i nie zostały zweryfikowane przez native speakerów.** Zgodność kluczy tłumaczeń jest weryfikowana skryptem (`tests/i18n-check.js`: 180 kluczy × 7 języków, bez luk, te same symbole zastępcze).

## Prywatność i sieć

Bez telemetrii, bez żądań sieciowych, bez `fetch`, bez `eval`. CSP: `default-src 'none'; script-src 'sha256-…'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'` (skrypt jest powiązany hashem; `style-src 'unsafe-inline'` jest potrzebne dla stylu inline i bloku wsparcia). Preferencje i statystyki są przechowywane w `localStorage` (klucz `domino-fara-frontiere.prefs`), dostęp wyłącznie w `try/catch`; bez niego aplikacja działa (testowano z zablokowanym `localStorage`). `innerHTML` jest używane tylko dla SVG generowanego z liczb całkowitych i łańcuchów przepuszczonych przez `esc()`. Jedynymi linkami zewnętrznymi jest Buy Me a Coffee w bloku wsparcia (`rel="noopener"`), skopiowany identycznie z pozostałych repozytoriów.

## Ograniczenia i ostrzeżenia

- **Sztuczna inteligencja**: nie ma dostępu do cudzych rąk. Poziom 1: losowy (lub zachłanny na punkty w grach punktowanych na końcach). Poziom 2: heurystyki (punkty, elastyczność, dublety, zachowanie matadorów). Poziom 3: dodatkowo liczy zagrane kości, z pasów wnioskuje, czego przeciwnik nie ma, i szacuje prawdopodobieństwo, że przeciwnicy spasują. Zmierzona siła (300 gier, zamiana miejsc): poziom 3 pokonuje poziom 1 w 54–98% gier (zależnie od wariantu), a poziom 2 w 52–76%; poziom 2 pokonuje poziom 1 w 48–98%. **Wyjątki**: w Fives and Threes poziomy są praktycznie równe (~50%), a w Mexican Train poziomy 2 i 3 są równie silne (44% dla poziomu 3 przeciw 2), oba wyraźnie pokonują poziom 1 (80–85%). Tryb „pokaż ręce sztucznej inteligencji” jest jawny i wyłącznie do nauki; sztuczna inteligencja i tak nie patrzy na twoją rękę.
- Zasady niektórych gier różnią się w zależności od regionu; dokonane wybory są w kolumnie ⚠ i na kartach w aplikacji.
- To nie jest narzędzie do zakładów i nie ma oficjalnej wartości dla federacji.
- Interfejs sprawdzono wizualnie w Chromium (1280×800 i 390×844); nie testowano go w Safari, Firefoksie ani z prawdziwymi czytnikami ekranu.
- Tryb wieloosobowy w sieci nie został zaimplementowany (i nie będzie: aplikacja nie ma sieci).

## Testy

Wszystko poniższe uruchomiono na finalnym `index.html` (skrypty są przechowywane poza pakietem):

- **Gry sztuczna inteligencja kontra sztuczna inteligencja**, 500 gier na konfigurację, walidowane krok po kroku przez niezależny walidator legalności (zaimplementowany ponownie na podstawie zasad, bez kodu z silnika): Block 2/3/4, Draw 2/3/4, Matador double-6/9/12 przy 2/3/4, All Fives 2/3/4 + drużyny, Muggins 2/3/4, Sniff 2/3/4, Fives and Threes 2/3/4, Latin 100 i Latin 200; Mexican Train 2/3/4 × 500 gier × 13 rund (19 500 rund). Wynik: **0 niepowodzeń** (brak zakleszczeń silnika, brak nielegalnych ruchów, niezmiennik 28/55/91 przy każdym ruchu, ręce i talia identyczne z walidatorem, punkty końcowe równe niezależnie obliczonym, zwycięstwo na końcu rozdania identyczne).
- **Scenariusze pisane ręcznie**: 227 sprawdzeń, 0 niepowodzeń (punktacja na końcach w All Fives / Muggins / Fives and Threes, w tym dublet na końcu, spinner i brak spinnera; Mexican Train: otwarte dublety na własnym pociągu, na cudzym oznaczonym/nieoznaczonym i na meksykańskim, pierwsza kolejka, znaczniki, blokada, puste podwójne za 50, 13 rund; sztuczna inteligencja bez dostępu do rąk).
- **Układ stołu**: 32 277 zrzutów, 12,7 miliona sprawdzeń (bez nakładania się, bez przekroczenia szerokości, prawidłowa liczba kości), szerokości od 8 do 26 kolumn.
- **UI** (Playwright + Chromium): jedna pełna gra rozegrana przez interfejs dla każdego wariantu przy 1280 px i 390 px, 0 błędów konsoli, 0 naruszeń CSP, 0 żądań zewnętrznych, brak przewijania poziomego; gra z klawiatury; zablokowany `localStorage`; automatyczne wykrywanie języka; cele dotykowe ≥ 44 px (z wyjątkiem stopki).

## Źródła

- Pagat.com: Muggins, Block, All Fives, Sniff, Fives and Threes, Matador, Bergen, Latin Partnership Dominoes, Mexican Train, Chicken Foot oraz strony rodzin (rodzina fives, rodzina train, dopasowanie matadorów, punktacja Bergen). Zasady przeczytano i zaimplementowano na podstawie tekstu; tam, gdzie źródło jest niespójne lub milczy, wybór jest oznaczony ⚠.
- Dla wersji kubańskiej, dominikańskiej i sebastopolskiej nie można było zajrzeć do żadnego źródła; nie twierdzi się, że są odtworzone.

## Uruchamianie lokalne

Otwórz `index.html` w przeglądarce (serwer nie jest potrzebny). Aby zbudować ponownie z roboczych źródeł: `node build.mjs`; testy: `node tests/fuzz.js <index.html> 500`, `node tests/scenarios.js <index.html>`, `node tests/layout.js <index.html>`, `node tests/i18n-check.js` (skrypty znajdują się w katalogu roboczym, poza opublikowanym pakietem).

## Historia / Changelog

### 1.2.7 — 2026-10-23
- Klucze magazynu mają teraz prefiks aplikacji (`domino-fara-frontiere.prefs`); istniejące dane (preferencje, motyw i statystyki) są migrowane automatycznie przy starcie, a stare kopie `.fff.json` nadal można zaimportować.
- fff-kit 1.2.0: naprawiono magazyn bez prefiksu

### 1.2.5 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu.

### 1.2.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

- 1.2.3 — 2026-10-22: dopracowanie wersji mobilnej i dostępności: tekst co najmniej 12 px i cele dotykowe co najmniej 24 px. widoczny fokus klawiatury na każdej kontrolce.
- 1.2.2 — 2026-10-22: **poprawka**: sekcja źródeł jest teraz przetłumaczona na każdy język.
- 1.2.1 — 2026-10-19: wszystkie 15 kart atlasu (nazwa, pochodzenie, opis, zasady, przybliżenia; około 21 000 znaków) przetłumaczono na fr, it, es, pt, de, hu; uwaga „tekst po angielsku” już się nie pojawia; wyszukiwanie obejmuje nazwę i opis w bieżącym języku.
- 1.1.0 — 2026-10-14: Kopia zapasowa i oznaczanie danych (fff-kit).

- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (pierwsza numerowana wersja; w oknie „O aplikacji”).

Runda 7:
- Rozpoczęta gra (po pierwszym ruchu), która nie jest zakończona, prosi teraz o potwierdzenie przeglądarki przy ponownym wczytaniu lub zamknięciu strony (`beforeunload`), aby nie stracić gry przypadkowo; po „końcu gry” i przed pierwszym ruchem pytanie się nie pojawia. Gra nie jest zapisywana między wizytami. Hash CSP przeliczony; axe-core = 0 naruszeń przy 1280 i 360 px.
- Zestaw `tests/` i `build.mjs` z sekcji „Uruchamianie lokalne” pozostają poza opublikowanym repozytorium (zaznaczono to także tam); sprawdzenia: `node --check`, jedna gra przez interfejs, 0 błędów konsoli/CSP.

Runda 6:
- Nowe: „Cofnij ruch” (U) ze stosem 40 stanów; gry z cofnięciem są wykluczone ze statystyk. Początkowy motyw podąża za `prefers-color-scheme`, jeśli nie zapisano innego. Dziennik gry można przewijać z klawiatury (landmark z `tabindex`). Hash CSP przeliczony.
- Gdy wybrano kość, którą można położyć na dwóch końcach, nad przyciskami miejsca docelowego pojawia się teraz widoczny komunikat „Wybierz, gdzie położyć …” (wcześniej był tylko komunikat statusu).
- Dostępność: tytuły kart w atlasie to h2 (prawidłowa kolejność pod h1), blok wsparcia jest landmarkiem `complementary`; axe-core = 0 naruszeń przy 1280 i 360 px. Hash CSP skryptu został przeliczony.
- Uwaga: zestaw testów z README (`tests/`) i `build.mjs` nie ma w tym repozytorium; po zmianie sprawdzono `node --check`, jedną grę przez interfejs i 0 błędów konsoli/CSP.

## Licencja

MIT — zob. plik `LICENSE`.

## Nazwy handlowe

„Mexican Train” i inne nazwy produktów mogą być znakami towarowymi ich właścicieli; aplikacja nie jest z nimi powiązana, a nazwy są używane opisowo dla tradycyjnych zasad domina.

## Autor

Alexandru-Ionuț Chiuță (Alexio).

## Niezależny audyt

Osobny audyt kontradyktoryjny poprawił: ręce w Draw, punktację Sniff, gracza zaczynającego po blokadzie w Latin 200, awarię na statystykach uszkodzonych w localStorage, utratę fokusu klawiatury, rozwiązanie awaryjne dla nielegalnego ruchu sztucznej inteligencji. Uruchomiono na wersji finalnej: niezależny fuzz (linia + pociąg), 135 scenariuszy, test ukrytej informacji dla sztucznej inteligencji, 6000 plansz, RNG, i18n oraz testy autora buildu.
