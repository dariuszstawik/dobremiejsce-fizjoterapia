# Plan redesignu – Dobre Miejsce

Plan prac na gałęzi `redesign`. **Jeden punkt = jeden commit.** Każdy punkt kończy się: `npm run build` → lista zmienionych plików i podsumowanie → commit (opis po polsku). Zakończony punkt odhaczamy w tym pliku w tym samym commicie; opis commita zaczyna się od numeru punktu (np. „8. Mobilny pasek…”), więc `git log --oneline` pokazuje, który commit zamknął który punkt. Skróty przy punktach 1–7 dopisane wstecznie.

Zasady pracy (Contentful, adresy URL, zależności, treści zgodne z KIF, dostępność) – zob. [`CLAUDE.md`](../CLAUDE.md).

## Stan projektu (przegląd z 24.11.2026)

- **Next.js 16.1.1, App Router**, JavaScript (bez TS), React 19.2, **Tailwind 3.4.19**, Node 24.
- **Contentful** (`lib/contentful/client.js`, `client.getEntries` w plikach `page.js`):
  - `blogPost` → `/blog`, `/blog/[slug]`, strona główna,
  - `news` → `/aktualnosci`, `/aktualnosci/[slug]`, strona główna,
  - 7 typów usług (po 1 wpisie): `osteopatiaDziecica`, `neurologopeda`, `terapiaOrtopedyczna`, `fizjoterapiaSportowa`, `psychologDziecicy`, `trenerPersonalny`, `treningPersonalnyDlaKobietWCiazy`.
- Treść w kodzie: pozostałe usługi, O nas, Cennik (`app/pricelistData.js`), Kontakt, 16 stron zespołu.
- Wspólny szablon podstron: `app/components/page-template` (23 podstrony). Strony zespołu – osobne kopie tego samego układu.
- Skrypty zewnętrzne w layoucie: GTM, CookieYes, Elfsight (opinie Google). `middleware.js` – tryb serwisowy (503).
- Rezerwacja online: Booksy. Dane kontaktowe, menu i grupy usług: `app/data/site.js`.
- Lint: `next lint` nie istnieje w Next 16, brak konfiguracji ESLint – weryfikacja przez `npm run build`.

## Decyzje

- Wpis na blogu: blok „Przeczytaj też” (3 inne wpisy) – zgoda na dodatkowe zapytanie do Contentful o listę `blogPost` (punkt 20).

- Nowe zdjęcia z `assets/nowe-foto/` – na razie pomijamy, używamy zdjęć z makiet.
- Nagłówek i mobilny pasek „Zadzwoń / Umów wizytę” są w `app/layout.js` (stary `Navbar` usunięty z podstron).
- Opis meta strony: „Dobre Miejsce w Katowicach: fizjoterapia niemowląt i dzieci, osteopatia, neurologopedia, integracja sensoryczna. ul. Waltera-Jankego 48/1, tel. 577 611 464.”
- Usługi i grupy wiekowe ze strony głównej – dane w kodzie (`app/data/`); blog i aktualności – z Contentful.

- Statyczne kopie wpisów `/blog/witamy-na-blogu2` i `/blog/zaburzenia-napiecia-miesniowego-u-niemowlakow2` usunięte; przekierowania 301 na wersje z Contentful w `next.config.mjs` (punkt 39). Kolejne przekierowania dopisujemy tam.
- Przegląd dostępności (punkt 64): własne testy w przeglądarce (axe-core z CDN zablokowany) na 18 stronach × 2 szerokości – kontrast WCAG, alt, nazwy linków/przycisków, kolejność nagłówków, duplikaty id, aria-controls, landmarki, lang, link „Przejdź do treści”, cele dotykowe; test klawiatury (Tab, menu mobilne: pułapka fokusu i Escape, FAQ: Enter i aria-expanded); reflow 320 px (WCAG 1.4.10). Poprawione: aria-controls menu mobilnego, H1→H3 w /informacje-dla-pacjenta, cele dotykowe na /kontakt i przy filmie FB, przewijanie poziome przy 320 px (długi e-mail, przycisk Booksy). Poza zakresem testów: widżety zewnętrzne (Elfsight, CookieYes) i kontrast tekstu na zdjęciach/gradientach (sprawdzony wzrokowo).
- Wydajność (punkt 65): pomiar własnym skryptem CDP jak Lighthouse mobile (CPU 4×, wolne 4G, 412×823; Lighthouse nie był zainstalowany) na stronie głównej, O nas, usłudze, liście bloga i wpisie. LCP 1,2–1,8 s, CLS 0, FCP 1,0–1,6 s – dobre. TBT ok. 0,8 s – w ok. 85% od skryptów zewnętrznych (bez nich 127 ms): GTM 515 KB, Elfsight 466 KB, CookieYes 34 KB; nasz JS 144 KB. Zmiana: Elfsight ładowany `lazyOnload` (mediana TBT bez większej zmiany, ale zniknęły skoki do 1,2–1,6 s). GTM i CookieYes bez zmian (zgody i pomiar Google Ads).

## Otwarte kwestie

- [ ] **Skolioza (FITS)** i **Logopeda** (menu „Oferta”) nie mają własnych podstron – tymczasowo prowadzą do „Wad postawy” i „Neurologopedy”. To samo w pigułkach grup wiekowych na stronie głównej: „Terapia skolioz FITS” → wady postawy, „Logopedia” → neurologopeda, a „Fizjoterapia” u Malucha (1–3 lata) → fizjoterapia niemowląt (`app/data/home.js`).
- [ ] Menu „Oferta” wg makiety nie zawiera **treningu dla kobiet w ciąży** ani **psychologa** – podstrony istnieją, ale nie ma do nich linku z menu. Dodać trening do grupy „Ruch i trening”?
- [ ] Ostrzeżenia Next 16: `images.domains` → `images.remotePatterns`, `middleware.js` → `proxy.js` – osobny commit, za zgodą. (Punkt 62: w middleware zmieniony tylko wygląd HTML trybu serwisowego – logika bez zmian, przetestowane: 503 + Retry-After.)
- [ ] `npm audit`: 15 podatności w zależnościach (m.in. `next`, `postcss`) – osobny krok z aktualizacją, najlepiej przed publikacją.
- [ ] CookieYes zgłasza błąd na `localhost` (baner przypisany do domeny produkcyjnej) – sprawdzić na podglądzie Vercel.
- [ ] Strona `/regulamin-podmiotu-leczniczego` nie ma linku nigdzie na stronie (ani w starej stopce, ani w makiecie) – dodać do stopki obok „Informacji dla pacjenta”?
- [ ] Jednorazowo (1 na ~10 wczytań) wystąpił w konsoli błąd hydracji React #418 na stronie głównej – prawdopodobnie wyścig ze skryptami Elfsight/CookieYes; obserwować przy kolejnych testach.
- [ ] Elfsight: podwójny skrypt platformy usunięty (pkt 14). Błąd „Application google-reviews is already registered” zostaje, bo dwa widżety opinii (plakietka i sekcja) używają różnych wersji aplikacji (v3.58.3 / v3.58.4) – do ujednolicenia w panelu Elfsight (np. ponowne zapisanie obu widżetów). Tam też ewentualnie kolory kart (tło `#FFF7EE`).
- [ ] Notki założycielek na stronie głównej (z makiety): „specjalizuje się w terapii wcześniaków / dzieci z MPD” – wg CLAUDE.md tylko przy formalnej specjalizacji; na O nas zmieniono na „w pracy zajmuje się głównie”. Ujednolicić? (`FOUNDERS` w `app/data/home.js`). W punkcie 82 opisy poprawione przez klienta, podtytuły bez zmian.
- [ ] Build co jakiś czas przerywa się na pobieraniu fontu Google (`next/font/google`, 3 razy w tej sesji). Propozycja: font Figtree w projekcie przez `next/font/local` – build bez zależności od sieci.
- [ ] Strona główna nie pokazuje już aktualności (makieta), ale zapytanie o `news` w `app/page.js` zostało (bez zmian w pobieraniu danych bez zgody). Usunąć je?
- [x] Plik `app/pricelistData.js` – usunięty w punkcie 63.
- [ ] Pakiety `lucide-react`, `react-awesome-reveal`, `@next/third-parties` i `reactjs-popup` nie są już używane – w punkcie 63 **zostawione** (decyzja: bez odinstalowania na razie). Poprzednia notatka: pakiet `reactjs-popup` nie jest już używany (usunięty `simple-popup`) – do odinstalowania w punkcie 63, za zgodą.
- [x] Wpis „Kiedy warto zgłosić się z niemowlakiem do osteopaty?” istnieje w Contentful (ze zdjęciem `niemowlak.webp`) – punkt z `ZMIANY-TRESCI.md` załatwiony.
- [x] O nas → „Kompleksowe podejście”: decyzje z 30.11.2026 wprowadzone w punkcie 66; „przyjazna, pełna ciepła atmosfera” i „Wspieramy prawidłowy rozwój postawy ciała” – zostają (decyzja). Opis meta O nas zmieniony na faktograficzny (stary: „najlepszą możliwą opiekę”).
- [ ] Teksty banerów „Umów wizytę” wpisane w kodzie podstron (np. rehabilitacja wcześniaków: „profesjonalną opiekę”, „wieloletnim doświadczeniu”, „najlepszy możliwy sposób”; HINE: „klucz do skutecznej terapii”) – w punktach 31–33 poprawione w kodzie, od 34 propozycje w sekcji „Rekomendacje zmian treści” i do raportu w punkcie 30 (Contentful: `bannerTitle`, `bannerBody`).
- [ ] `public/sitemap.xml` jest statyczny i nieaktualny (brak m.in. aktualności, większości wpisów bloga, części profili i usług: neurologopeda, kobiety w ciąży; zawiera tylko 1 wpis bloga). Propozycja: `app/sitemap.js` generowany z listy stron i wpisów z Contentful (nowe zapytanie – za zgodą).
- [ ] **Wydajność – GTM**: kontener GTM-M5WPTT5M waży 515 KB i jest głównym źródłem blokowania strony na telefonach (TBT). Do przejrzenia w panelu GTM: nieużywane tagi, zduplikowane piksele, tagi uruchamiane na „All Pages” zamiast na konkretnych zdarzeniach. Po publikacji sprawdzić prawdziwym Lighthouse / PageSpeed Insights na domenie produkcyjnej (localhost nie odzwierciedla CDN i kompresji Vercela).
- [ ] Mapy Google na `/kontakt` i `/o-nas` wczytują się od razu (punkty 68 i 74, decyzja) – Google może zapisać cookies przed zgodą. Do sprawdzenia w CookieYes: blokowanie iframe Google Maps do czasu zgody na cookies (komponent „Pokaż mapę” usunięty w punkcie 74 – w razie potrzeby do odtworzenia z historii Gita).
- [ ] Zdjęcie w hero na stronie głównej (`hero-img.webp`) ma tylko 624×636 px (tak samo w makiecie) – na dużych ekranach jest powiększane ok. 1,3× (na ekranach retina więcej) i lekko nieostre. Propozycja: ten sam kadr w 1300 px (`design-ref/assets/baby.jpg`) z kształtem nadanym przez CSS albo nowy eksport wyciętego kształtu w ok. 1600 px.
- [ ] Placeholdery do uzupełnienia przed publikacją – lista w [`ZMIANY-TRESCI.md`](ZMIANY-TRESCI.md).
- [ ] Contentful – drobne poprawki i opisy zdjęć do dokończenia: lista na końcu [`RAPORT-CONTENTFUL.md`](RAPORT-CONTENTFUL.md).

## Rekomendacje zmian treści (do decyzji – niewprowadzone)

Od punktu 34 treść przenoszona ze starej strony zostaje **bez zmian** (tylko zmiany techniczne: typografia, HTML, metadane techniczne). Propozycje zmian (zasady KIF, literówki, merytoryka) zbieramy tutaj i wprowadzamy później, po akceptacji – osobnym krokiem. Punkty 31–33 (rehabilitacja noworodków, wcześniaków, HINE) mają już zaakceptowane, wprowadzone poprawki. Treści z Contentful – osobno w [`RAPORT-CONTENTFUL.md`](RAPORT-CONTENTFUL.md).

### `/diagnostyka-metoda-prechtla` (punkt 34)

**Decyzja 19.12.2026 (punkt 84):** wprowadzone – tytuł strony (spacja), baner, „Czym jest”, „Co daje badanie?”, „Kto przeprowadza badanie?”. Bez zmian (decyzja) – opis meta, H1, wstęp, „Przyglądamy się dokładnie”, „Kiedy wykonujemy badanie?” (merytoryka).

| Gdzie | Jest | Propozycja |
|---|---|---|
| Tytuł strony (`title`, og) | „Diagnostyka metodą Prechtla Katowice**\|** Dobre Miejsce” | „…Katowice \| Dobre Miejsce” (brak spacji) |
| Opis meta | „**Specjalistyczna** diagnostyka… **Wczesne wykrywanie** zaburzeń rozwojowych u wcześniaków i noworodków.” | „Diagnostyka metodą Prechtla w Katowicach – ocena ruchów globalnych u wcześniaków i niemowląt do 5. miesiąca życia, omówienie wyników z rodzicami. Dobre Miejsce, tel. 577 611 464.” |
| H1 | „…w Katowicach - wczesne wsparcie…” | półpauza „–” zamiast łącznika |
| Wstęp | „…to **delikatne i precyzyjne narzędzie**, które pomaga nam w tym zadaniu.” | „…to nieinwazyjna ocena jakości spontanicznych ruchów niemowlęcia.” |
| Baner | „**Nie czekaj** – zadbaj o rozwój swojego maluszka już dziś. …zyskaj pewność, że rozwój Twojego dziecka jest **pod najlepszą opieką**.” | „Jeśli masz pytania dotyczące rozwoju ruchowego Twojego niemowlęcia, umów się na badanie metodą Prechtla. Po badaniu omówimy z Tobą wyniki i ewentualne dalsze kroki.” |
| Czym jest | „To **specjalistyczne** badanie… Jest **szczególnie cenne** dla:” | „To badanie, które polega na obserwacji… Wykonuje się je szczególnie u:” |
| Sekcja „Dlaczego warto wykonać badanie?” | „jest **całkowicie bezpieczna** i nieinwazyjna”, „pozwala wcześnie **wykryć**…”, „umożliwia **szybkie** rozpoczęcie odpowiedniej terapii” | nagłówek „Co daje badanie?”; „jest nieinwazyjna – polega na obserwacji dziecka”, „pozwala wcześnie zauważyć…”, „w razie potrzeby pozwala wcześnie rozpocząć terapię” |
| Obserwacja | „Przyglądamy się **dokładnie**…” | „Przyglądamy się…” |
| Ostatnia sekcja | „…: **profesjonalne wsparcie**” – „certyfikowani **specjaliści z wieloletnim doświadczeniem**… Rozumiemy, jak ważna jest wczesna diagnostyka, dlatego…” | „Kto przeprowadza badanie?” – „badanie przeprowadzają certyfikowani fizjoterapeuci, którzy na co dzień pracują z najmłodszymi pacjentami. Dbamy o spokojną atmosferę podczas badania.” |
| **Merytoryka** – „Kiedy wykonujemy badanie?” | „Ruchy globalne pojawiają się… między 9 a 12 tygodniem życia i utrzymują się do około 46-49 tygodnia.” | **do sprawdzenia przez fizjoterapeutkę**: prawdopodobnie pomieszane rachunki wieku – ruchy wiercące (fidgety) pojawiają się ok. 6.–9. tyg. po terminie porodu (= 46.–49. tydz. wieku postmenstruacyjnego) i trwają do ok. 20. tyg. po terminie (zgodne z „do 5 miesiąca życia” wyżej). |

### `/terapia-si-w-katowicach` (punkt 35)

**Decyzja 19.12.2026 (punkt 85):** wprowadzone – opis meta, baner („Po diagnozie omówimy z Tobą wyniki i plan terapii.”), nagłówki, „ćwiczymy”, „odpowiadamy na pytania”, „Kto prowadzi terapię SI?”, opisy Martyny i Jakuba; zakończenie („Wierzymy…” + link „Umów wizytę…”) usunięte w całości. Bez zmian (decyzja) – myślniki. Nazwa „Centrum Intensywnej Terapii Olinek” potwierdzona.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Opis meta | „…Certyfikowani terapeuci SI Martyna Cesarczyk i Jakub Śmistek **pomogą Twojemu dziecku**. Umów wizytę!” | „Diagnoza i terapia integracji sensorycznej w Katowicach. Prowadzą certyfikowani terapeuci SI: Martyna Cesarczyk i Jakub Śmistek. Dobre Miejsce, tel. 577 611 464.” |
| Baner | „Wspólnie **zadbamy o harmonijny rozwój** Twojego dziecka.” | usunąć zdanie albo „Po diagnozie omówimy z Tobą wyniki i plan terapii.” |
| Nagłówek | „**Profesjonalna** diagnoza SI Katowice” | „Diagnoza SI Katowice” |
| Nagłówek | „Terapia SI w Katowicach - jak pomagamy?” | „Terapia SI w Katowicach – jak wygląda?” (półpauza) |
| Terapia, lista | „**poprawiamy** koordynację i planowanie ruchowe” | „ćwiczymy koordynację i planowanie ruchowe” |
| Rodzina | „odpowiadamy na **wszystkie** pytania i wątpliwości” | „odpowiadamy na pytania i wątpliwości” |
| Nagłówek + wstęp | „**Doświadczeni** terapeuci SI” – „…dwoje **doświadczonych specjalistów, którym możesz zaufać**.” | „Kto prowadzi terapię SI?” – „Terapię integracji sensorycznej w Dobrym Miejscu prowadzą:” |
| Martyna Cesarczyk | „fizjoterapeutka dziecięca **z bogatym doświadczeniem** zdobywanym m.in. w…”; „…certyfikat… I i II stopnia – **dzięki czemu każde dziecko jest u niej w najlepszych rękach**.” | „fizjoterapeutka dziecięca, pracowała m.in. w…”; zakończyć na „…certyfikat diagnozy i terapii integracji sensorycznej I i II stopnia.” |
| Martyna Cesarczyk – nazwa | „Centrum Intensywnej Terapii Olinek w Warszawie” | **sprawdzić nazwę** (w makiecie „Centrum Terapii Olinek [sprawdzić nazwę]”, `ZMIANY-TRESCI.md`) |
| Jakub Śmistek | „…by terapia była nie tylko **skuteczna**, ale też ciekawa i motywująca…” | „…by terapia była ciekawa i motywująca…” |
| Zakończenie | „Wierzymy, że za każdym dzieckiem stoi ogromny potencjał – a naszym zadaniem jest pomóc mu go odkryć. Umów wizytę u Martyny lub Jakuba **już dziś!**” | usunąć pierwsze zdanie; link: „Umów wizytę u Martyny lub Jakuba” |
| Myślniki | „przeciwnie - zbyt mocno”, „Martyna Cesarczyk - fizjoterapeutka” | półpauza „–” |

### `/terapia-wad-postawy-u-dzieci` (punkt 36)

**Decyzja 19.12.2026 (punkt 86):** wprowadzone – opis meta, wstęp, baner, nagłówki, „Program terapii dostosowujemy…”, podoskop i testy bez „specjalistyczny”, „wkładek ortopedycznych” bez marki (adres linku bez zmian). Bez zmian (decyzja) – oba zdania w „Profilaktyce”, myślnik „siedzącej - przed”.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Opis meta | „**Profesjonalna** terapia wad postawy u dzieci w Katowicach – ćwiczenia korekcyjne, wkładki ortopedyczne” | „Terapia wad postawy u dzieci w Katowicach – ocena postawy i stóp, ćwiczenia korekcyjne, wkładki ortopedyczne. Dobre Miejsce, tel. 577 611 464.” |
| Wstęp | „…wady postawy, które – wcześnie wykryte i leczone – **można skutecznie skorygować**.” | „…wady postawy. Warto je skonsultować z fizjoterapeutą możliwie wcześnie.” |
| Baner | „**Nie czekaj, aż wady postawy się pogłębią.** … W Dobrym Miejscu **łączymy profesjonalizm** z przyjazną atmosferą, **dzięki czemu dzieci chętnie uczestniczą** w zajęciach.” | „Umów się na wizytę diagnostyczną, podczas której ocenimy postawę Twojego dziecka i zaproponujemy plan terapii. Ćwiczenia prowadzimy w formie dopasowanej do wieku dziecka.” |
| Nagłówek | „**Kompleksowa** diagnostyka wad postawy” | „Diagnostyka wad postawy” |
| Nagłówek | „Rehabilitacja wad postawy Katowice - jak pomagamy?” | „Rehabilitacja wad postawy Katowice – jak wygląda terapia?” |
| Program | „Nasz program terapeutyczny jest **zawsze** dostosowany…” | „Program terapii dostosowujemy do potrzeb dziecka; może obejmować:” |
| Diagnostyka | „ocenę stóp przy użyciu **specjalistycznego** podoskopu”, „**specjalistyczne** testy funkcjonalne” | „ocenę stóp na podoskopie”, „testy funkcjonalne” |
| Stopy – **marka i literówka** | „dobór indywidualnie dopasowanych **wkładk** ortopedycznych **IGLI Junior**,” (przecinek na końcu listy) | „dobór indywidualnie dopasowanych wkładek ortopedycznych” (bez marki, zgodnie z `CLAUDE.md`; adres linku bez zmian) |
| Profilaktyka | „Wczesne wykrycie problemów z postawą pozwala na **szybką interwencję i lepsze efekty terapii**.” | „Wczesne wykrycie problemów z postawą pozwala wcześniej rozpocząć ćwiczenia.” |
| Profilaktyka | „**Zachęcamy do regularnych wizyt kontrolnych**, nawet jeśli nie zauważasz niepokojących objawów.” | do rozważenia (zachęta do korzystania z usług) – np. „Wizyta kontrolna jest możliwa także wtedy, gdy nie zauważasz niepokojących objawów.” |
| Myślniki | „siedzącej - przed”, „które - wcześnie wykryte i leczone -” | półpauza „–” |

### `/terapia-oddechowa` (punkt 37)

**Decyzja 19.12.2026 (punkt 87):** wprowadzone – opis meta (krótszy), wstęp, baner, opis Kamili Włodarczyk, AFE jako lista celów, nagłówek „Kto prowadzi terapię i jakie metody stosuje?”, „Terapię dostosowujemy…”, „tłumaczymy”, „odpowiadamy na pytania”. Bez zmian (decyzja) – lista „Wczesna interwencja” w sekcji „Dlaczego warto rozpocząć terapię jak najwcześniej?”.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Opis meta i wstęp (ten sam tekst) | „…W Dobrym Miejscu w Katowicach **pomagamy najmłodszym pacjentom oddychać swobodniej i rozwijać się harmonijnie**.” | „…W Dobrym Miejscu w Katowicach prowadzimy terapię oddechową noworodków, niemowląt i małych dzieci.” Opis meta skrócić do ok. 160 znaków, np. „Terapia oddechowa noworodków, niemowląt i małych dzieci w Katowicach – ocena oddychania, techniki manualne, metoda AFE. Dobre Miejsce, tel. 577 611 464.” |
| Baner | „**Nie czekaj, aż problem się pogłębi** — umów się na konsultację oddechową i **zadbaj o spokojny, swobodny oddech** swojego dziecka.” | „Jeśli masz pytania dotyczące oddychania Twojego dziecka, umów się na konsultację oddechową.” |
| Kamila Włodarczyk | „fizjoterapeutka pediatryczna **z wieloletnim doświadczeniem** w pracy z noworodkami…” | „fizjoterapeutka pediatryczna, pracuje z noworodkami i niemowlętami, również w warunkach szpitalnych – m.in. w GCZD.” |
| Metoda AFE | „…– **nowoczesne i skuteczne** podejście, które:” + lista efektów („poprawia wentylację płuc”, „reguluje rytm oddechowy”, „zwiększa komfort dziecka i wspomaga jego rozwój psychoruchowy”) | „…– technikę, której celem jest:” + lista celów („wspomaganie oczyszczania dróg oddechowych z wydzieliny”, „poprawa wentylacji płuc”, „regulacja rytmu oddechowego”, „wspieranie prawidłowego toru oddechowego”) |
| Nagłówek | „Jak pomagamy?” | „Kto prowadzi terapię i jakie metody stosuje?” |
| Wczesna terapia | „Wczesna interwencja: **poprawia** jakość oddechu i snu, **zapobiega częstym infekcjom** dróg oddechowych, wspiera rozwój…, **zmniejsza ryzyko powikłań i hospitalizacji**.” | obietnice efektów leczenia – **do weryfikacji przez fizjoterapeutkę**; propozycja: „Układ oddechowy najmłodszych dzieci jest bardzo wrażliwy. Wczesna konsultacja pozwala ocenić sposób oddychania dziecka i w razie potrzeby rozpocząć terapię.” (lista do usunięcia) |
| Terapia | „Terapia **zawsze** jest dostosowana…” | „Terapię dostosowujemy do potrzeb dziecka…” |
| Rodzice | „**dokładnie** tłumaczymy”, „na **wszystkie** pytania” | „tłumaczymy przebieg terapii”, „odpowiadamy na pytania i wątpliwości” |

### `/wkladki-ortopedyczne-igli-junior` (punkt 38)

**Decyzja 19.12.2026 (punkt 88):** wszystkie propozycje wprowadzone; sekcje „Co wyróżnia wkładki…” i „Wybierz najlepsze…” usunięte. Z listy „Wkładki stosujemy razem z:” pominięty punkt „noszeniem wkładek ortopedycznych” (powtórzenie). Adres URL i nazwa pliku zdjęcia bez zmian.

Cała strona jest opisem produktu konkretnej marki – wg `CLAUDE.md` bez nazw marek („wkładki ortopedyczne”). Adres URL zostaje (SEO/Google Ads); zmienić można tytuł, H1, treść i nazwę obrazu w opisie. Strona w obecnej formie ma charakter reklamy produktu – do decyzji, czy ją przepisać na opis usługi „dobór wkładek ortopedycznych”.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Tytuł strony / H1 | „Wkładki ortopedyczne **IGLI Junior** Katowice” | „Wkładki ortopedyczne dla dzieci – Katowice” |
| Opis meta i wstęp | „Wkładki ortopedyczne IGLI Junior to **innowacyjne rozwiązanie**, które wspiera naturalne kształtowanie się stóp i **pomaga korygować ich wady**.” | „Dobór wkładek ortopedycznych dla dzieci w Katowicach – ocena stóp, analiza chodu, badanie na podoskopie. Dobre Miejsce, tel. 577 611 464.” (meta); wstęp: „Wkładki ortopedyczne dobieramy po ocenie budowy stóp i chodu dziecka.” |
| Baner, alt zdjęcia | „wkładki **IGLI Junior**” | „wkładki ortopedyczne” |
| Sekcja „Co wyróżnia wkładki IGLI Junior?” | „Wykonane z **wysokiej jakości** włókna węglowego… **zaawansowane technologicznie** rozwiązanie”, „**niezwykle** lekkie i wytrzymałe”, „zapewnia **optymalny** komfort” | usunąć sekcję albo „Z czego są wykonane wkładki?” – „Wkładki są wykonane z włókna węglowego: są lekkie i cienkie.” |
| Nagłówek | „Kiedy warto rozważyć wkładki IGLI Junior?” | „Kiedy warto rozważyć wkładki ortopedyczne?” |
| Dobór | „…przeprowadzamy **dokładną** diagnostykę…”, „pomiary niezbędne do **idealnego** dopasowania” | „…przeprowadzamy diagnostykę…”, „pomiary potrzebne do dopasowania wkładek” |
| Sekcja „Korzyści stosowania wkładek IGLI Junior” | „Prawidłowo dobrane wkładki **zapewniają**: … **optymalne** prowadzenie pięty, **lepszą** kontrolę postawy…” | „Do czego służą wkładki?” – „Zadaniem wkładek jest: stabilizacja stopy w bucie, prowadzenie pięty, wsparcie kontroli postawy ciała.” |
| Nagłówek + wstęp | „**Skuteczna terapia** to proces” – „**Najlepsze efekty** osiągniemy łącząc: noszenie wkładek **IGLI Junior**…” | „Wkładki to element terapii” – „Wkładki stosujemy razem z: …noszeniem wkładek ortopedycznych…” |
| Nagłówek + lista | „**Profesjonalne** wsparcie” – „Przeprowadzi **dokładną** diagnostykę” (wielkie litery na początku punktów) | „Jak wygląda współpraca?” – „przeprowadzi diagnostykę”, małe litery jak w innych listach |
| Zakończenie | „**Wybierz najlepsze** dla swojego dziecka” – „Wkładki IGLI Junior to **inwestycja w zdrowy rozwój**… **najnowszej technologii**… możemy **skutecznie** wspierać…” | usunąć sekcję |

### `/zespol` (punkt 40)

**Decyzja 19.12.2026 (punkt 89):** wprowadzone – opis meta, wstęp, „Osteopata D.O., fizjoterapeuta”. Bez zmian (decyzja) – role „Fizjoterapeuta dziecięcy”, „Neurologopeda”, „Logopeda”. Potwierdzone przez klienta: nazwisko „Katarzyna Gruszecki” aktualne; psycholog (Kamila Tomaszkiewicz) zostaje na liście zespołu.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Opis meta | brak (strona dziedziczy ogólny opis z layoutu); dodany tylko tytuł „Nasz zespół \| Dobre Miejsce” | „Zespół Dobrego Miejsca w Katowicach: fizjoterapeutki i fizjoterapeuci dziecięcy, osteopaci, neurologopedki, logopedka, terapeuta SI, psycholog i trenerka personalna.” |
| Wstęp | „…zespół specjalistów, którzy łączą wiedzę, doświadczenie i **ogromne serce** do pracy z najmłodszymi. Każdy z nas ma swoją **specjalizację**, ale wspólnie dążymy do jednego celu: wspierać rozwój dziecka w bezpiecznej, **pełnej ciepła** atmosferze, w której **ruch staje się źródłem zdrowia i radości**.” | „W Dobrym Miejscu pracują fizjoterapeuci dziecięcy, osteopaci, neurologopedki, logopedka, terapeuta integracji sensorycznej, psycholog i trenerka personalna. Każda osoba zajmuje się innym obszarem pracy z dziećmi, a w razie potrzeby konsultujemy się ze sobą.” („specjalizacja” – tylko przy formalnej) |
| Role | „Fizjoterapeuta dziecięcy” przy kobietach (8 osób) | „Fizjoterapeutka dziecięca” |
| Role | „D.O. **Dyplomowany** osteopata, fizjoterapeuta” | „Osteopata D.O., fizjoterapeuta” (wielka litera w środku zbędna) |
| Katarzyna Gruszecki | nazwisko na liście vs adres `/katarzyna-loranc` i plik zdjęcia `katarzyna-loranc-sm.webp` | potwierdzić nazwisko (zob. punkt 52) |
| Psycholog | Kamila Tomaszkiewicz na liście | strona główna wg makiety nie wspomina psychologa – do decyzji, czy zostaje (zob. `RAPORT-CONTENTFUL.md`, 1.5) |

### `/kamila-wlodarczyk` (punkt 41)

**Decyzja 19.12.2026 (punkt 90):** wprowadzone – „w pracy zajmuję się głównie…” zamiast „specjalizuję się…”, literówki („wg”, półpauzy, „rodzinom”, „świata”). Bez zmian (decyzja) – rola i tytuł strony, akapit „Pasja zawodowa…”. Szpital Miejski w Rudzie Śląskiej potwierdzony (punkt 82).

| Gdzie | Jest | Propozycja |
|---|---|---|
| Rola (H1), tytuł strony | „Fizjoterapeuta dziecięcy Katowice”, „…fizjoterapeuta dzieci w Katowicach” | „Fizjoterapeutka dziecięca – Katowice” |
| Wstęp | „…natomiast **specjalizuję się** w diagnozie rozwojowej oraz terapii noworodków…” | jeśli to nie formalna specjalizacja: „…natomiast w pracy zajmuję się głównie diagnozą rozwojową oraz terapią noworodków…” |
| Akapit 3 | „**Pasja zawodowa** zaprowadziła mnie do **wyjątkowego porozumienia** z najmniejszymi pacjentami-jedną z moich misji jest pomoc noworodkom i ich Rodzinom w adaptacji do nowego Świata- również…” | „Jedną z moich misji jest pomoc noworodkom i ich rodzinom w adaptacji do nowego świata – również po wyjściu z Oddziału Intensywnej Terapii.” |
| Literówki | „wg. metody”, „pacjentami-jedną”, „Świata- również”, „Rodzinom”, „Świata” | „wg metody”, półpauzy ze spacjami, małe litery |
| Fakt do potwierdzenia | „…jako konsultant w Oddziale Neonatologii Szpitala Miejskiego w Rudzie Śląskiej” | potwierdza `[sprawdzić]` z notki na stronie głównej – jeśli aktualne, usunąć placeholder w `app/data/home.js` |

### `/martyna-cesarczyk` (punkt 42)

**Decyzja 19.12.2026 (punkt 91):** wprowadzone – literówki w kwalifikacjach („słabowzroczności”, „Guzzetta”, „Hammersmith Infant Neurological Examination”, półpauzy w „GTS – Stopa Dziecka – …”). Bez zmian (decyzja) – rola i tytuł, „pasjonuje mnie”, kurs „Igli MEDI” (nazwa kwalifikacji). Nazwa „Centrum Intensywnej Terapii Olinek” potwierdzona.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Rola (H1), tytuł strony | „Fizjoterapeuta dziecięcy Katowice”, „…fizjoterapeuta dzieci w Katowicach” | „Fizjoterapeutka dziecięca – Katowice” |
| Akapit 3 | „…najbardziej **pasjonuje mnie** praca z dziećmi z MPD…” | „…w pracy zajmuję się głównie dziećmi z mózgowym porażeniem dziecięcym…” |
| Kwalifikacje – **marka** | „Dobór indywidualnych wkładek **Igli MEDI** 2023” | nazwa kursu to fakt (kwalifikacja) – do decyzji; ewentualnie „Dobór indywidualnych wkładek ortopedycznych 2023” |
| Nazwa placówki | „Centrum Intensywnej Terapii Olinek w Warszawie” | sprawdzić nazwę (jak w punkcie 35) |
| Literówki | „słabo wzroczności”, „Guzetta”, „HINE (HAMMERSMITH INFANT NEUROLOGICAL EXAMINATION)”, „GTS - Stopa” | „słabowzroczności”, „Guzzetta”, „HINE (Hammersmith Infant Neurological Examination)”, półpauza |

### `/aleksandra-deninger` (punkt 43) – nieaktualne, profil usunięty w punkcie 67

| Gdzie | Jest | Propozycja |
|---|---|---|
| Rola (H1), tytuł strony | „Fizjoterapeuta dziecięcy Katowice” | „Fizjoterapeutka dziecięca – Katowice” |
| Akapit 2 | „Dzięki temu mam **szerokie doświadczenie** w pracy…” | „Pracowałam zarówno z niemowlętami, jak i starszymi dziećmi z…” |
| Akapit 5 | „Moim kolejnym kierunkiem rozwoju… **W planach zawodowych mam** rozszerzenie warsztatu o fizjoterapię kobiet w ciąży…” | plany, a nie oferowana usługa – do rozważenia usunięcie albo przeniesienie, gdy usługa będzie dostępna |
| Akapit 6 | „…**rzetelna wiedza koi troski** i pozwala skupić się na radości z rodzicielstwa.” | do rozważenia (styl reklamowy); „Chętnie odpowiadam na pytania rodziców.” |
| Kwalifikacje | brak listy kwalifikacji (inne profile ją mają); „Ukończyłam **liczne** szkolenia…” | dodać listę kursów z latami, zamiast ogólnika |
| Myślnik | „całość - jego sposób” | półpauza |

### `/aleksandra-fraczek` (punkt 44)

**Decyzja 19.12.2026 (punkt 92):** wprowadzone – „Uniwersytecie Jagiellońskim”, bez „rzetelne”, nowy akapit 2 (bez „profesjonalizm”, „skutecznie”; „pacjenta” małą literą). Bez zmian (decyzja) – rola „Logopeda Katowice”. Zdjęcie `logopeda-sm.webp` potwierdzone przez klienta.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Rola (H1), tytuł strony | „Logopeda Katowice” | „Logopedka – Katowice” (do decyzji – forma zawodu) |
| Wstęp | „…na Uniwersytecie **Jagielloński** w Krakowie, gdzie zdobyłam **rzetelne** przygotowanie…” | „…na Uniwersytecie Jagiellońskim w Krakowie, gdzie zdobyłam przygotowanie…” (literówka + ocena) |
| Akapit 2 | „W swojej pracy **łączę profesjonalizm z empatią**… Tworzę bezpieczną, wspierającą przestrzeń, w której **terapia przebiega skutecznie** i w przyjaznej atmosferze.” | „W pracy zwracam uwagę na potrzeby pacjenta i staram się, by terapia przebiegała w przyjaznej atmosferze.” |
| Akapit 2 | „Pacjenta” (wielka litera) | „pacjenta” |
| Zdjęcie | plik `logopeda-sm.webp` (ogólna nazwa) | sprawdzić, czy to zdjęcie Aleksandry Frączek (na liście zespołu to samo) |

### `/anna-plaszczyk` (punkt 45)

**Decyzja 19.12.2026 (punkt 93):** wprowadzone – wstęp „w pracy zajmuję się głównie…”, akapit 2 bez ocen, „Metody: …”, „staram się, by ćwiczenia sprawiały dziecku radość”, interpunkcja. Bez zmian (decyzja) – rola i tytuł, zakończenie „Mój cel to…”.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Rola (H1), tytuł strony | „Fizjoterapeuta dziecięcy Katowice” | „Fizjoterapeutka dziecięca – Katowice” |
| Wstęp | „Jestem fizjoterapeutką **specjalizującą się** w terapii wad postawy, skolioz…” | jeśli to nie formalna specjalizacja: „Jestem fizjoterapeutką, w pracy zajmuję się głównie terapią wad postawy i skolioz…” |
| Akapit 2 | „…**bezpieczne i naukowo sprawdzone** metody – łączę **nowoczesną** kinezyterapię…” | „W pracy łączę kinezyterapię z wiedzą z zakresu neurologii oraz ortopedii dziecięcej.” |
| Lista | „Stosuję **skuteczne i uznane** metody: …” | „Metody: W terapii skolioz i wad postawy pracuję metodą FITS…” |
| Zakończenie | „Mój cel to… **uśmiechnięte dziecko, które jest sprawne** i ma pewność siebie w ruchu.” | do rozważenia (obietnica efektu) |
| Interpunkcja | „metody - łączę”, „całe ciało - od stóp”, wielka litera po dwukropku („globalnie: Szukam”) | półpauzy, mała litera po dwukropku |

### `/ewelina-roszkowska` (punkt 46)

**Decyzja 19.12.2026:** wszystkie propozycje bez zmian (decyzja klienta).

| Gdzie | Jest | Propozycja |
|---|---|---|
| Rola (H1), tytuł strony | „Fizjoterapeuta dziecięcy Katowice” | „Fizjoterapeutka dziecięca – Katowice” |
| Wstęp | „…a moją **zawodową pasją** jest wspieranie prawidłowego rozwoju ruchowego najmłodszych.” | „…W pracy zajmuję się wspieraniem rozwoju ruchowego dzieci.” |
| Literówka | „terapii wad postawy- pomagam” | „terapii wad postawy – pracuję z dziećmi i młodzieżą ze skoliozami…” |

### `/jakub-smistek` (punkt 47)

**Decyzja 19.12.2026 (punkt 94):** wprowadzone – 1. osoba („pracuję”, „przygotowuję”), wstęp bez „jak najlepsze efekty” / „skuteczny”, literówki. Bez zmian (decyzja) – akapit „Dla mnie fizjoterapia to…”.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Wstęp – osoba | „Na co dzień **pracuje**… Każdy plan terapii **przygotowuje**…” (3. osoba obok „łączę”) | „pracuję”, „przygotowuję” |
| Wstęp – efekt | „…aby uzyskać **jak najlepsze efekty** terapeutyczne… nie tylko **skuteczny**, ale też ciekawy…” | „W pracy łączę różne metody fizjoterapeutyczne. Każdy plan terapii przygotowuję indywidualnie, tak aby był ciekawy i motywujący.” |
| Literówki | „aspergerem”, „zespółem Downa”, „lubie”, „podróżę górskie”, „fantazy”, „kierunek - Fizjoterapia” | „zespołem Aspergera”, „zespołem Downa”, „lubię”, „podróże górskie”, „fantasy”, „kierunek: fizjoterapia” |

### `/julianna-gwozdz` (punkt 48)

**Decyzja 19.12.2026 (punkt 95):** wprowadzone – „10-letnie”, „tapingu” małą literą. Bez zmian (decyzja) – rola i tytuł, „najnowsze standardy”.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Rola (H1), tytuł strony | „Fizjoterapeuta dziecięcy Katowice” | „Fizjoterapeutka dziecięca – Katowice” |
| Wstęp | „Posiadam **10 letnie** doświadczenie…” | „10-letnie” |
| Akapit 2 | „…każdą terapię planuję w oparciu o **najnowsze standardy** wiedzy medycznej…” | do rozważenia: „…w oparciu o aktualne standardy wiedzy medycznej…” |

### `/kaja-smolenska-ozog` (punkt 49)

**Decyzja 19.12.2026 (punkt 96):** wprowadzone – „Górnośląskim Centrum Zdrowia Dziecka” (pełna nazwa potwierdzona przez klienta). Bez zmian (decyzja) – rola, „licznych”, formy zawodu we wstępie.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Rola (H1) | „Neurologopeda Katowice” | „Neurologopedka – Katowice” (do decyzji – forma zawodu) |
| Wstęp | „…w Poradni Logopedycznej w **Górnośląskim Centrum Zdrowia**, poradniach rehabilitacyjnych oraz **licznych** placówkach…” | sprawdzić pełną nazwę (Górnośląskie Centrum Zdrowia Dziecka?); „…oraz w placówkach szkolno-przedszkolnych.” |
| Wstęp | „Jestem logopedą, neurologopedą oraz pedagogiem.” | „Jestem logopedką, neurologopedką i pedagożką.” (do decyzji) |

### `/kamila-tomaszkiewicz` (punkt 50)

**Decyzja 19.12.2026 (punkt 97):** profil zostaje (potwierdzone przez klienta). Wprowadzone – „nieskupianie się”, bez emotikony.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Cała strona | profil psychologa | strona główna wg makiety nie wspomina psychologa – do decyzji, czy profil zostaje (zob. `RAPORT-CONTENTFUL.md`, 1.5) |
| Akapit 2 | „…**nie skupianie** się tylko na trudnościach… dbać o jakość życia swoją i swoich bliskich **:)**” | „nieskupianie się”, bez emotikony |

### `/katarzyna-gaweda` (punkt 51)

**Decyzja 19.12.2026 (punkt 98):** wprowadzone – literówki we wstępie i w kursie Babywork, „W pracy zajmuję się głównie niemowlętami”, przecinki, bez „jak najlepiej”. Bez zmian (decyzja) – rola i tytuł.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Rola (H1), tytuł strony | „Fizjoterapeuta dziecięcy Katowice” | „Fizjoterapeutka dziecięca – Katowice” |
| Wstęp – literówki | „…w Katowicach**,** oraz studiów podyplomowych na kierunku **pedagigika**.” | „…w Katowicach oraz studiów podyplomowych na kierunku pedagogika.” |
| Akapit 3 | „**Specjalizuję się** w pracy z niemowlętami. …sama jestem mamą wiem…” | jeśli to nie formalna specjalizacja: „W pracy zajmuję się głównie niemowlętami.”; przecinek: „mamą, wiem” |
| Akapit 4 | „…aby móc **jak najlepiej** otoczyć indywidualną opieką…”, „dziećmi autystycznymi**,** i z zaburzeniami” | „…aby otoczyć indywidualną opieką…”, bez przecinka przed „i” |

### `/katarzyna-loranc` (punkt 52)

**Decyzja 19.12.2026:** bez zmian – nazwisko „Katarzyna Gruszecki” potwierdzone (na stronie już poprawne), adres `/katarzyna-loranc` zostaje, wstęp bez zmian.

| Gdzie | Jest | Propozycja |
|---|---|---|
| **Nazwisko** | na stronie „Katarzyna Gruszecki”, a adres `/katarzyna-loranc`, plik zdjęcia `katarzyna-loranc-sm.webp`, tytuł strony z „Loranc”? | potwierdzić aktualne nazwisko. Jeśli „Gruszecki”: tytuł i opis meta z nowym nazwiskiem; adres może zostać (SEO) albo nowy `/katarzyna-gruszecki` z przekierowaniem 301 ze starego (decyzja) |
| Wstęp | „…skupiam się na **bezpiecznym** wprowadzaniu ruchu…” | może zostać (opis podejścia) |

### `/michal-handzlik` (punkt 53)

**Decyzja 19.12.2026 (punkt 99):** wprowadzone – wstęp: „pracuję z dorosłymi, dziećmi i niemowlętami. Celem terapii jest zmniejszenie dolegliwości bólowych i poprawa funkcjonowania ciała w codziennym życiu.” (wariant opisujący cel terapii, nie obietnicę); kwalifikacje – mianownik („Mobilizacja”, „Masaż głęboki”, „Terapia”), bez zbędnego cudzysłowu. Bez zmian (decyzja) – rola, „holistycznym”, nazwisko „Wilieme”, myślniki.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Wstęp | „…**pomagam** osobom dorosłym, dzieciom oraz niemowlętom **w łagodzeniu bólu, poprawie funkcjonowania ciała i odzyskaniu komfortu**…” | „…pracuję z dorosłymi, dziećmi i niemowlętami.” (bez obietnicy efektu) |
| Rola | „Dyplomowany osteopata, fizjoterapeuta” | „Osteopata D.O., fizjoterapeuta” |
| Akapit 3 | „…kieruję się **holistycznym** spojrzeniem na organizm…” | może zostać (opis podejścia) |
| Kwalifikacje – literówki | „Integracja strukturalna… mięśniowo-powięziowe**”** – Kurs”, „Mobilizacji / Masażu / Terapii…” (dopełniacz bez „Kurs”), „Wilieme” | usunąć cudzysłów, „Mobilizacja… / Masaż… / Terapia…”, sprawdzić pisownię nazwiska prowadzącej |

### `/michal-matuszak` (punkt 54)

**Decyzja 19.12.2026 (punkt 100):** wprowadzona tylko literówka „Osteopathy”. Bez zmian (decyzja) – „specjalista z wieloletnim doświadczeniem”, „kompleksową”, „leczę”.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Wstęp | „Absolwent Flanders International College of **Osteophaty**, **specjalista z wieloletnim doświadczeniem**.” | „Absolwent Flanders International College of Osteopathy.” (literówka + ocena) |
| Zakończenie | „Zapraszam na **kompleksową** diagnostykę osteopatyczną…” | „Zapraszam na diagnostykę osteopatyczną…” |

### `/sabina-szober` (punkt 55)

**Decyzja 19.12.2026:** bez zmian (decyzja klienta). Literówki „spectrum”, „Alzhaimer” i doklejony fragment listy usunięte wcześniej przez klienta (commit `94f5bc1`). Logo Logmed z zewnętrznego serwera i osobna rejestracja – zostają.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Wstęp | „Neurologopeda **z wieloletnim doświadczeniem** w zakresie prowadzenia terapii…” | „Neurologopedka. Prowadziła terapię neurologopedyczną w oddziale klinicznym neurologii, laryngologii…” |
| Akapit 2 | „**Nauczyciel** akademicki…” | „Nauczycielka akademicka…” |
| Lista – literówki | „**spectrum** autyzmu”, „**Alzhaimer**” | „spektrum autyzmu”, „Alzheimer” |
| Lista – powtórzenie | ostatni punkt laryngologiczny zawiera doklejony fragment z wcześniejszego punktu: „…porażeń więzadeł głosowych) **neurologicznych (udary, urazy mózgowe, powikłania pooperacyjne OUN) u dzieci i dorosłych – afazje, dyzartrie**” | usunąć doklejony fragment |
| Rejestracja | logo Logmed ładowane z serwera logmedporadnie.pl; osobny telefon i Booksy | logo skopiować do `public/` (gdyby zmienili adres, zniknie); ustalić, czy rejestracja do neurologopedów ma być spójna (zob. otwarte kwestie) |

### `/sebastian-niemczyk` (punkt 56)

**Decyzja 19.12.2026 (punkt 101):** wprowadzone – „fizjoterapię” małą literą, bez „jak najlepiej”, spacje wokół półpauzy w kwalifikacjach. Bez zmian (decyzja) – wstęp („prawdziwa pasja”, „stawiając ich z powrotem na nogi” – opis pracy w szpitalu, nie usługi gabinetu), „efektywna”.

| Gdzie | Jest | Propozycja |
|---|---|---|
| Rola (H1) | „Fizjoterapeuta dziecięcy Katowice” | może zostać |
| Wstęp | „…moja **prawdziwa pasja** to Oddział Chirurgii Urazowo-Ortopedycznej – miejsce, w którym mogę **pomagać pacjentom wracać do pełnej sprawności, czasem dosłownie stawiając ich z powrotem na nogi**.” | „…najbardziej interesuje mnie praca na Oddziale Chirurgii Urazowo-Ortopedycznej, z pacjentami po urazach i operacjach.” |
| Akapit 2 | „…terapia… była bezpieczna, mniej stresująca i **efektywna**.” | „…była bezpieczna i mniej stresująca.” |
| Akapit 3 | „Studiowałem **Fizjoterapię**…”, „…mogę **jak najlepiej** wspierać swoich pacjentów” | „fizjoterapię”, „…mogę wspierać swoich pacjentów” |
| Kwalifikacje | „nadzoru–od tlenoterapii” | „nadzoru – od tlenoterapii” |

### `/cennik` (punkt 57)

**Decyzja 19.12.2026 (punkt 102):** wprowadzone – pełne nazwiska osteopatów w pozycjach („Terapia osteopatyczna – Michał Matuszak / Michał Handzlik”). Bez zmian (decyzja) – „IGLI”, nazwy kategorii, „Trening personalny dla dzieci i dorosłych”, zapis i literówki, data cennika. Kategorie z pełnymi nazwiskami fizjoterapeutek i „Osteopatia dzieci i dorosłych” – zmienione wcześniej przez klienta (commit `45f060f`). Psycholog w cenniku zostaje.

| Gdzie | Jest | Propozycja |
|---|---|---|
| **Marka** | „Wykonanie wkładek korekcyjnych **IGLI**” | „Wykonanie wkładek korekcyjnych” (zasada z `CLAUDE.md`; wyszukiwanie „wkładki” dalej zadziała) |
| Nazwy kategorii | „Fizjoterapia dzieci małe Kamila i Martyna”, „…dzieci mniejsze”, „…dzieci większe”, „Terapia Osteopatyczna Michał M.” / „Michał H.” | np. „Fizjoterapia niemowląt – Kamila Włodarczyk, Martyna Cesarczyk”, „Fizjoterapia niemowląt i małych dzieci”, „Fizjoterapia dzieci starszych”; pełne nazwiska osteopatów |
| Kategoria | „Trening personalny dla dzieci i dorosłych” (pozycje: kobiety w ciąży, po porodzie, dzieci) | „Trening personalny” |
| Psycholog | kategoria „Psycholog dziecięcy” | decyzja jak w punktach 27 i 50 |
| Literówki / zapis | „I wizyta pilna( 0 - 3 m.ż.)”, „( 0 - 1 r.ż. )”, „od  1 roku” (podwójna spacja), „45min”, „Zoga”, „(dzieci od 0-1r.ż.)”, „Diagnoza logopedyczna/ pierwsza wizyta (Dzieci…”, „tel. 607230876” | „I wizyta pilna (0–3 m.ż.)”, „(0–1 r.ż.)”, „od 1 roku”, „45 min”, „ZOGA”, „(dzieci 0–1 r.ż.)”, „Diagnoza logopedyczna / pierwsza wizyta (dzieci…”, „tel. 607 230 876” |
| Dokumentacja | „Wystawienie specjalistycznej opinii” bez czasu trwania | ok – ewentualnie dopisać, czego dotyczy opinia |
| Nagłówek | etykieta „Dobre Miejsce – fizjoterapia dzieci” nad „Cennik usług*” | ok; ewentualnie data aktualizacji cennika („Ceny od 1 września 2026 r.”) |

### `/informacje-dla-pacjenta` (punkt 58)

**Decyzja 19.12.2026:** na razie bez zmian (decyzja klienta). Standardy Ochrony Małoletnich i link do pełnego regulaminu – nadal otwarte.

| Gdzie | Jest | Propozycja |
|---|---|---|
| **Standardy Ochrony Małoletnich** | pozycja była zakomentowana w kodzie (bez pliku) | **ważne:** podmioty pracujące z dziećmi mają obowiązek mieć i opublikować standardy ochrony małoletnich (tzw. ustawa Kamilka, od 15.02.2024, wdrożenie do 15.08.2024) – w wersji pełnej i skróconej dla dzieci. Do sprawdzenia przez gabinet; gdy będzie plik PDF – dodać pozycję do listy |
| Lista dokumentów | brak linku do strony `/regulamin-podmiotu-leczniczego` (pełny regulamin) | dodać pozycję „Regulamin podmiotu leczniczego” z linkiem do tej strony (zob. otwarte kwestie) |
| Opis meta | „Dokumenty i regulaminy” | „Dokumenty dla pacjentów Dobrego Miejsca w Katowicach: wyciąg z regulaminu organizacyjnego, informacja o prawach pacjenta.” |
| Tytuł pozycji | „ Informacja o prawach pacjenta” (spacja na początku) | bez spacji |
| Przyciski | „pobierz” | ewentualnie „pobierz PDF” (czytnik ekranu dostaje już pełną nazwę pliku) |

### `/kontakt` (punkt 59)

**Decyzja 19.12.2026 (punkt 103):** wprowadzone – etykieta „Dobre Miejsce – fizjoterapia dzieci”. Bez zmian (decyzja) – zapis adresu, informacja o zmianie adresu, adresy e-mail. Alt zdjęcia zmieniony już w punkcie 68.

| Gdzie | Jest | Propozycja |
|---|---|---|
| **Opis meta – błędny adres** | „…Umów wizytę - **ul. Ceglana 66**, tel. 577 611 464.” (og: „tel. **lub** 577 611 464”) | ✅ **wprowadzone (zgoda 25.11.2026)** – stary adres był w wynikach Google: „Kontakt z gabinetem fizjoterapii dziecięcej Dobre Miejsce w Katowicach: ul. Waltera-Jankego 48/1, tel. 577 611 464, rezerwacja online w Booksy.” |
| Adres | „40-612 Katowice ul. Gen. Zygmunta Waltera Jankego 48/1” | „ul. Gen. Zygmunta Waltera-Jankego 48/1, 40-612 Katowice” (kolejność i łącznik w nazwisku jak w stopce i na O nas) |
| Zmiana adresu | brak informacji | jak na O nas: „Zmieniliśmy adres. Gabinet działa teraz pod nowym adresem w Katowicach.” |
| Godziny otwarcia | brak | nie dodajemy – godziny usunięte też z O nas (punkt 81) |
| Etykieta nad H1 | „Dobre Miejsce fizjoterapia dzieci” | „Dobre Miejsce – fizjoterapia dzieci” (jak na innych stronach) |
| Alt zdjęcia | „Dobre Miejsce” | „Gabinet Dobre Miejsce: fotel w poczekalni i fizjoterapeutka z niemowlęciem” |
| E-maile | prywatne adresy Gmail założycielek | do decyzji – ewentualnie jeden adres gabinetu |

### `/polityka-prywatnosci` (punkt 60)

**Decyzja 19.12.2026:** bez zmian (decyzja klienta). Luki w dokumencie (usługi zewnętrzne: GTM, CookieYes, Elfsight, mapa Google; podstawa prawna, kontakt w sprawie danych, prawa) – do przekazania gabinetowi.

Treść prawna – zmiany powinien zatwierdzić gabinet (ewentualnie prawnik / IOD).

| Gdzie | Jest | Propozycja |
|---|---|---|
| **Zakres – usługi zewnętrzne** | opisane tylko Google Analytics i baner cookies | strona ładuje też: **Google Tag Manager**, **CookieYes** (baner zgód), **Elfsight** (widżet opinii Google – na każdej stronie), po kliknięciu **film z Facebooka** i **mapę Google** (O nas, Kontakt), linki do **Booksy** (rezerwacja – dane podaje się już w Booksy). Uzupełnić listę odbiorców danych i cookies |
| Podstawa prawna i okres przechowywania | brak | dodać podstawę (art. 6 ust. 1 lit. a RODO – zgoda na cookies analityczne) i okres przechowywania danych w GA |
| Kontakt w sprawie danych | brak adresu do realizacji praw | dodać e-mail / telefon do kontaktu w sprawie danych osobowych |
| Prawa | brak prawa do usunięcia danych i cofnięcia zgody | dopisać „prawo do usunięcia danych”, „prawo do cofnięcia zgody w dowolnym momencie” |
| Opis meta | „Dbamy o Twoją prywatność…” | „Polityka prywatności strony Dobre Miejsce – fizjoterapia dzieci: administrator danych, pliki cookies, Google Analytics, Twoje prawa.” |
| Adres administratora | „ul. Gen. Zygmunta Waltera Jankego 48/1” | „Waltera-Jankego” (z łącznikiem) |

### `/regulamin-podmiotu-leczniczego` (punkt 61)

**Decyzja 19.12.2026:** bez zmian (decyzja klienta). Pełna treść §8–§15, ceny w załączniku, godziny i link do regulaminu – do ustalenia z gabinetem.

Treść prawna – zmiany zatwierdza kierownik podmiotu leczniczego.

| Gdzie | Jest | Propozycja |
|---|---|---|
| **Kompletność** | „§8–§15. Zasady, odwołania, jakość, dokumentacja, monitoring – Kolejne paragrafy regulują m.in. …” (streszczenie zamiast treści paragrafów) | wkleić pełną treść §8–§15 z obowiązującego regulaminu (regulamin organizacyjny musi być udostępniony w całości) |
| **Załącznik nr 1 – cennik** | dwie pozycje z ceną „—” | wpisać aktualne ceny albo odesłać do `/cennik` („Aktualny cennik: dobremiejsce-fizjoterapia.pl/cennik”) |
| Godziny | §7: „poniedziałek–sobota, 8:00–20:00” | godziny nie są pokazywane na O nas ani na Kontakcie (punkt 81) – w regulaminie do aktualizacji, jeśli się zmieniły |
| Dostępność strony | brak linku do regulaminu na stronie | link w stopce lub na `/informacje-dla-pacjenta` (otwarte kwestie) |
| Opis meta | brak (dodany tylko tytuł „Regulamin organizacyjny | Dobre Miejsce”) | „Regulamin organizacyjny podmiotu leczniczego Dobre Miejsce Fizjoterapia Dzieci sp. z o.o. w Katowicach.” |

### `/maintenance` i tryb serwisowy w `middleware.js` (punkt 62)

**Decyzja 19.12.2026 (punkt 104):** wszystkie propozycje wprowadzone – „Przerwa techniczna” / „Strona wróci za chwilę.”, telefon „577 611 464”, przycisk „Umów wizytę online” (Booksy) na `/maintenance` i w HTML trybu serwisowego. Logika middleware bez zmian (sprawdzone: 503 + Retry-After).

| Gdzie | Jest | Propozycja |
|---|---|---|
| Telefon | strona `/maintenance`: „Tel. 577611464”, middleware: „Tel. 577 611 464” | ujednolicić: „Tel. 577 611 464” |
| Tekst | „Strona w budowie” | przy krótkiej przerwie technicznej trafniej: „Przerwa techniczna – strona wróci za chwilę.” (do decyzji) |
| Rezerwacja | brak linku | dodać link do Booksy, żeby w czasie przerwy dało się umówić wizytę |

## Punkty planu

### A. Fundamenty

- [x] 1. Przeniesienie `app/.claude/settings.json` → `.claude/settings.json` – `5d843c3`
- [x] 2. Instalacja `@tabler/icons-react` – `06f1808`
- [x] 3. Tokeny Tailwinda, font Figtree, style globalne (focus, skip-link, `prefers-reduced-motion`, typografia `article`) – `3161333`
- [x] 4. Komponenty bazowe UI w `app/components/ui/` (Container, Section, SectionHeading, ButtonLink, Pill, IconTile, Card) – `bee9677`
- [x] 5. Drobne poprawki: opis meta, GTM `<noscript>`, `console.log` – `2512828`

### B. Elementy wspólne

- [x] 6. Nagłówek desktop (sticky, zmniejszanie, mega menu „Oferta”) w layoucie + usunięcie `Navbar` z podstron – `7e143bb`
- [x] 7. Menu mobilne (dialog, rozwijana Oferta, pułapka fokusu, Escape) – `fc57e62`
- [x] 8. Mobilny pasek „Zadzwoń / Umów wizytę” (< 1100px) + pasek ogłoszeń (domyślnie wyłączony; włączanie: `ANNOUNCEMENT` w `app/data/site.js`)
- [x] 9. Stopka

### C. Strona główna (`/`) wg `strona-glowna-v6`

- [x] 10. Hero
- [x] 11. „W czym możemy pomóc?” – grupy wiekowe
- [x] 12. „Specjaliści w jednym miejscu” – karty usług
- [x] 13. „Jak pracujemy” + „Poznaj nasz zespół”
- [x] 14. „Opinie klientów” (widżet Elfsight – decyzja) + „Jak umówić pierwszą wizytę?”
- [x] 15. FAQ + wpisy bloga + Kontakt; usunięcie nieużywanych starych komponentów strony głównej

### D. O nas (`/o-nas`) wg `o-nas-v2`

- [x] 16. Sekcje 1–5 (intro, historia z fasadą filmu FB, kompleksowe podejście, opieka od pierwszych dni, jak pracujemy)
- [x] 17. Sekcje 6–9 (grupy dzieci, zespół, rejestracja, „Jak do nas trafić” z fasadą mapy)

### E. Szablony i strony z Contentful

- [x] 18. Nowy wygląd `page-template`
- [x] 19. `/blog`
- [x] 20. `/blog/[slug]` (+ „Przeczytaj też” – nowe zapytanie o listę `blogPost`, za zgodą)
- [x] 21. `/aktualnosci`
- [x] 22. `/aktualnosci/[slug]` (bez bloku „Inne aktualności” – decyzja)
- [x] 23. `/osteopata-dzieciecy`
- [x] 24. `/neurologopeda-katowice`
- [x] 25. `/terapia-ortopedyczna`
- [x] 26. `/fizjoterapia-sportowa`
- [x] 27. `/psycholog-dzieciecy`
- [x] 28. `/trener-personalny-dla-dzieci`
- [x] 29. `/trening-personalny-dla-kobiet-w-ciazy-i-po-porodzie`
- [x] 30. Raport: wpisy i pola w Contentful do poprawy → [`RAPORT-CONTENTFUL.md`](RAPORT-CONTENTFUL.md) (bez zmian w kodzie)

### F. Usługi z treścią w kodzie

- [x] 31. `/rehabilitacja-noworodkow`
- [x] 32. `/rehabilitacja-wczesniakow`
- [x] 33. `/diagnostyka-hine`
- [x] 34. `/diagnostyka-metoda-prechtla`
- [x] 35. `/terapia-si-w-katowicach`
- [x] 36. `/terapia-wad-postawy-u-dzieci`
- [x] 37. `/terapia-oddechowa`
- [x] 38. `/wkladki-ortopedyczne-igli-junior` (URL bez zmian, w treści „wkładki ortopedyczne”)
- [x] 39. `/blog/witamy-na-blogu2` i `/blog/zaburzenia-napiecia-miesniowego-u-niemowlakow2` – usunięte (kopie 1:1 wpisów z Contentful), przekierowania 301 w `next.config.mjs`

### G. Zespół

- [x] 40. `/zespol`
- [x] 41. Wspólny komponent profilu specjalisty + `/kamila-wlodarczyk`
- [x] 42. `/martyna-cesarczyk`
- [x] 43. `/aleksandra-deninger`
- [x] 44. `/aleksandra-fraczek`
- [x] 45. `/anna-plaszczyk`
- [x] 46. `/ewelina-roszkowska`
- [x] 47. `/jakub-smistek`
- [x] 48. `/julianna-gwozdz`
- [x] 49. `/kaja-smolenska-ozog`
- [x] 50. `/kamila-tomaszkiewicz`
- [x] 51. `/katarzyna-gaweda`
- [x] 52. `/katarzyna-loranc`
- [x] 53. `/michal-handzlik`
- [x] 54. `/michal-matuszak`
- [x] 55. `/sabina-szober`
- [x] 56. `/sebastian-niemczyk`

### H. Pozostałe strony

- [x] 57. `/cennik` (wyszukiwarka i dane z `pricelistData.js` bez zmian logiki)
- [x] 58. `/informacje-dla-pacjenta`
- [x] 59. `/kontakt`
- [x] 60. `/polityka-prywatnosci`
- [x] 61. `/regulamin-podmiotu-leczniczego`
- [x] 62. `/maintenance`
- [x] 63. Sprzątanie: nieużywane komponenty, obrazy i klasy starego wyglądu (lista do akceptacji przed usunięciem)

### I. Kontrola

- [x] 64. Dostępność (klawiatura, kontrast, aria) i widok mobilny – poprawki
- [x] 65. Lighthouse (strona główna, O nas, przykładowa usługa, blog) – poprawki

### J. Poprawki treści (po akceptacji)

- [x] 66. O nas – treść wg zasad KIF: nagłówek „Czym się zajmujemy” (zamiast „Kompleksowe podejście”), „prowadzimy terapię” (zamiast „oferujemy kompleksową opiekę terapeutyczną”), „dla starszych dzieci i nastolatków prowadzimy fizjoterapię…”, nowy wstęp „Jak pracujemy” (bez „mały pacjent ma ostatnie zdanie”), wstęp „Nasz zespół” bez „dbają o rozwój Twojego dziecka” (tylko O nas – strona główna do decyzji, `ZMIANY-TRESCI.md`). Bez zmian (decyzja): „Wspieramy prawidłowy rozwój postawy ciała…”, „przyjazna, pełna ciepła atmosfera”.
- [x] 67. Zespół: usunięta Aleksandra Deninger (lista w `app/data/team.js`, podstrona `/aleksandra-deninger`, zdjęcie) – przekierowanie 301 na `/zespol` w `next.config.mjs`. Liczba specjalistów 16 → 15 (`TEAM_SIZE`, tekst w `Hero.js`; „+13 kolejnych” liczy się samo).

### K. Nowe zdjęcia gabinetu (`design-ref/assets/nowe-foto/`, decyzja 01.12.2026)

Stare zdjęcia wnętrz pokazywały poprzedni lokal. Nowe zdjęcia skonwertowane do WebP 1600 px (`public/`). Do potwierdzenia przez gabinet: pisemne zgody rodziców na publikację wizerunku dzieci (_DSC6472, _DSC6515, _DSC6451) i imiona osób na zdjęciach (do opisów alt).

- [x] 68. `/kontakt`: zdjęcie wejścia do budynku (_DSC6543) zamiast kolażu ze starego gabinetu; „Jak nas znaleźć” – mapa Google wyświetlana od razu (iframe) zamiast przycisku „Pokaż mapę”
- [x] 69. `/o-nas`: intro – _DSC6472; „Jak zmieniło się Dobre Miejsce” – zdjęcie _DSC6557 zamiast filmu z Facebooka (film ma charakter reklamowy); „Opieka od pierwszych dni życia” – _DSC6427 (1/3) i _DSC6453 (3/3); „Rejestracja” – _DSC6577 (poczekalnia)
- [x] 70. Strona główna: karta „Niemowlę” – _DSC6515 (zamiast powtórzonego zdjęcia z hero), karta „Przedszkolak i uczeń” – _DSC6451
- [x] 71. `/terapia-si-w-katowicach`: zdjęcie _DSC6451 zamiast zbliżenia dłoni; usunięcie zastąpionych starych plików z `public/`
- [x] 72. Ostrość zdjęć: atrybut `sizes` uwzględnia przycięcie poziomych zdjęć 3:2 w ramkach kwadratowych/pionowych (wcześniej przeglądarka pobierała za mały plik i powiększała go do 1,9× – „Jak zmieniło się Dobre Miejsce”, „Rejestracja”, „Opieka”, Kontakt, karty grup wiekowych). Sprawdzone: każdy obraz pobierany w rozmiarze ≥ wyświetlanego.
- [x] 73. O nas – intro: przywrócone poprzednie zdjęcie (`team-child.jpg`, założycielki z dzieckiem) zamiast _DSC6472 – decyzja: robiło lepsze wrażenie. Usunięty nieużywany `zajecia-z-dziecmi.webp`.
- [x] 74. O nas: „Obejmujemy opieką dzieci” – wycinek z _DSC6451 (810×900, terapeuta z dzieckiem na równoważni) zamiast `therapy-older.jpg`; „Jak do nas trafić” – mapa Google wyświetlana od razu (iframe) zamiast przycisku „Pokaż mapę”. Usunięte nieużywane `MapFacade.js` i `therapy-older.jpg`.
- [x] 75. Strony usług (Oferta, `page-template`): szerszy tytuł (do 1000 px zamiast 24 znaków) i wstęp (do 960 px, czcionka do 21 px) – jak na starej stronie. Wpisy bloga i aktualności bez zmian.
- [x] 76. `/kontakt`: dane kontaktowe w jednej kolumnie (adres e-mail nie łamie się w środku słowa), etykiety jak na O nas (małe, szare), wartości i linki bez pogrubienia (linki z delikatnym podkreśleniem). Długi e-mail łamie się tylko, gdy nie mieści się w ekranie.
- [x] 80. Wpisy bloga i aktualności: szeroki tytuł i wstęp jak w usługach (punkt 75) – w `page-template` wąska kolumna już tylko dla `/zespol`. Szeroki tytuł z `text-pretty` zamiast `text-balance` (pełna pierwsza linia jak na starej stronie, bez sieroty) – dotyczy też usług.
- [x] 81. O nas – „Jak do nas trafić”: usunięta pozycja „Godziny otwarcia” (placeholder) wraz ze stałą `OPENING_HOURS` – decyzja.
- [x] 82. Strona główna – notki założycielek (Kamila Włodarczyk, Martyna Cesarczyk): treść poprawiona przez klienta, usunięte placeholdery `[sprawdzić]` / `[uzupełnić]`. Podtytuły („specjalizuje się w…”) bez zmian.
- [x] 83. Liczba specjalistów 15 (`TEAM_SIZE`) potwierdzona przez klienta – zaktualizowany komentarz w `app/data/home.js` i lista w `ZMIANY-TRESCI.md`.
- [x] 84. `/diagnostyka-metoda-prechtla` – zmiany treści wg zasad KIF zaakceptowane przez klienta (zob. „Rekomendacje zmian treści”): baner, „Czym jest”, „Co daje badanie?”, „Kto przeprowadza badanie?”, spacja w tytule strony.
- [x] 85. `/terapia-si-w-katowicach` – zmiany treści wg zasad KIF zaakceptowane przez klienta: opis meta, baner, nagłówki, opisy terapeutów, usunięte zakończenie z linkiem do rezerwacji.
- [x] 86. `/terapia-wad-postawy-u-dzieci` – zmiany treści wg zasad KIF zaakceptowane przez klienta: opis meta, wstęp, baner, nagłówki, program terapii, diagnostyka, wkładki bez nazwy marki.
- [x] 87. `/terapia-oddechowa` – zmiany treści wg zasad KIF zaakceptowane przez klienta: opis meta, wstęp, baner, opis terapeutki, metoda AFE, nagłówek, sekcje o terapii i rodzicach.
- [x] 88. `/wkladki-ortopedyczne-igli-junior` – treść bez nazwy marki i ocen (zasady KIF, zgoda klienta): tytuł, H1, opis meta, wstęp, baner, alt, nagłówki; usunięte sekcje reklamowe. Adres URL bez zmian.
- [x] 89. `/zespol` – opis meta, nowy wstęp bez ocen (zasady KIF), rola osteopatów „Osteopata D.O., fizjoterapeuta” (zgoda klienta).
- [x] 90. `/kamila-wlodarczyk` – „w pracy zajmuję się głównie…” zamiast „specjalizuję się…” i poprawione literówki (zgoda klienta).
- [x] 91. `/martyna-cesarczyk` – poprawione literówki w kwalifikacjach (zgoda klienta).
- [x] 92. `/aleksandra-fraczek` – literówka w nazwie uczelni, wstęp i akapit 2 bez ocen (zasady KIF, zgoda klienta).
- [x] 93. `/anna-plaszczyk` – wstęp, akapit o metodach i lista „Jak wygląda praca ze mną?” bez ocen i obietnic (zasady KIF), interpunkcja (zgoda klienta).
- [x] 94. `/jakub-smistek` – wstęp w 1. osobie i bez obietnic efektu (zasady KIF), literówki (zgoda klienta). Przy okazji zapisana decyzja dla `/ewelina-roszkowska`: bez zmian.
- [x] 95. `/julianna-gwozdz` – literówki („10-letnie”, „tapingu”), zgoda klienta.
- [x] 96. `/kaja-smolenska-ozog` – pełna nazwa „Górnośląskie Centrum Zdrowia Dziecka” we wstępie (zgoda klienta).
- [x] 97. `/kamila-tomaszkiewicz` – „nieskupianie się”, usunięta emotikona; profil psychologa zostaje (zgoda klienta).
- [x] 98. `/katarzyna-gaweda` – literówki, „w pracy zajmuję się głównie…” zamiast „specjalizuję się…”, bez „jak najlepiej” (zgoda klienta).
- [x] 99. `/michal-handzlik` – wstęp z celem terapii zamiast obietnicy efektu (zasady KIF), literówki w kwalifikacjach (zgoda klienta). Przy okazji zapisana decyzja dla `/katarzyna-loranc`: bez zmian.
- [x] 100. `/michal-matuszak` – literówka „Flanders International College of Osteopathy” (zgoda klienta).
- [x] 101. `/sebastian-niemczyk` – literówki i bez „jak najlepiej” (zgoda klienta). Przy okazji zapisana decyzja dla `/sabina-szober`: bez zmian.
- [x] 102. `/cennik` – pełne nazwiska osteopatów w pozycjach cennika (zgoda klienta).
- [x] 103. `/kontakt` – etykieta nad H1 „Dobre Miejsce – fizjoterapia dzieci” jak na innych stronach (zgoda klienta). Przy okazji zapisana decyzja dla `/informacje-dla-pacjenta`: na razie bez zmian.
- [x] 104. Tryb serwisowy (`/maintenance`, HTML w `middleware.js`): „Przerwa techniczna”, ujednolicony telefon, link do Booksy (zgoda klienta). Przy okazji zapisane decyzje dla `/polityka-prywatnosci` i `/regulamin-podmiotu-leczniczego`: bez zmian.
- [x] 105. Contentful – `/osteopata-dzieciecy`: decyzje klienta i teksty do wklejenia zapisane w `RAPORT-CONTENTFUL.md` (w kodzie bez zmian).
- [x] 106. Contentful – `/neurologopeda-katowice`: decyzje klienta i teksty do wklejenia zapisane w `RAPORT-CONTENTFUL.md` (w kodzie bez zmian).
- [x] 107. Contentful – `/terapia-ortopedyczna`: decyzje klienta zapisane w `RAPORT-CONTENTFUL.md`, zmiany wprowadzone przez klienta w Contentful.
- [x] 108. Contentful – `/fizjoterapia-sportowa`: decyzje zapisane w `RAPORT-CONTENTFUL.md`; kontrola zmian wprowadzonych przez klienta w czterech wpisach usług (build 20.12.2026) – 3 drobne poprawki do dokończenia.
- [x] 109. Contentful – `/psycholog-dzieciecy`: decyzje zapisane w `RAPORT-CONTENTFUL.md`, kontrola zmian w buildzie.
- [x] 110. Contentful – `/trener-personalny-dla-dzieci`: decyzje zapisane w `RAPORT-CONTENTFUL.md`, kontrola zmian w buildzie.
- [x] 111. Contentful – `/trening-personalny-dla-kobiet-w-ciazy-i-po-porodzie`: decyzje zapisane w `RAPORT-CONTENTFUL.md`, wszystkie zmiany widoczne w buildzie.
- [x] 112. Contentful – blog, część 1 (4 wpisy: kolki, osteopata dla niemowlaka, wcześniaki, SI): decyzje zapisane w `RAPORT-CONTENTFUL.md`, sprawdzone w buildzie.
- [x] 113. Contentful – blog, część 2 (7 wpisów): decyzje i stan w buildzie zapisane w `RAPORT-CONTENTFUL.md`.
- [x] 114. Contentful – aktualności (3 wpisy): decyzje i stan w buildzie zapisane w `RAPORT-CONTENTFUL.md`; zamknięte kwestie nazwiska trenerki i psychologa.
- [x] 115. Contentful – przegląd zakończony; lista rzeczy do dokończenia (w tym odłożone opisy zdjęć) na końcu `RAPORT-CONTENTFUL.md`.
- [x] 116. Strona główna – „Przyjmujemy też dorosłych”: linki do osteopatii, neurologopedy i treningu dla kobiet w ciąży i po porodzie (podkreślone, WCAG 1.4.1).
- [x] 117. Strona główna – grupy wiekowe: „Osteopatia” w „Przedszkolak i uczeń”; w „Nastolatek” osobne pigułki „Fizjoterapia sportowa” i „Fizjoterapia ortopedyczna” (`/terapia-ortopedyczna`).

### L. Galeria (prośba klientek, decyzja 01.12.2026)

Nowa podstrona `/galeria` ze zdjęciami z sesji w nowym gabinecie. Bez nowej pozycji w głównym menu na desktopie (8 pozycji – ciasno przy 1100–1280 px); linki z O nas, stopki, menu mobilnego i Kontaktu. Do potwierdzenia przez gabinet: zgody na wizerunek dzieci (zdjęcia w grupie „Zespół przy pracy”) i imiona osób do opisów alt.

- [x] 77. `/galeria`: 14 zdjęć w 5 grupach (Wejście, Sale terapii, Sala integracji sensorycznej, Poczekalnia, Zespół przy pracy), WebP 1600 px w `public/galeria/`, dane w `app/data/gallery.js`. Podgląd na pełnym ekranie (natywny `<dialog>`): strzałki ←/→, pułapka fokusu, Escape i kliknięcie w tło zamykają, fokus wraca na miniaturę, blokada przewijania.
- [x] 78. O nas: sekcja „Zobacz nasz gabinet” (kremowa, 4 zdjęcia spoza O nas + „Zobacz galerię”) między „Jak pracujemy” a „Obejmujemy opieką dzieci” – przywraca naprzemienność białych i kremowych sekcji (wcześniej dwie białe obok siebie)
- [x] 79. Linki do galerii: stopka (pierwsza pozycja), menu mobilne (pod „O nas”; w `MAIN_NAV` z flagą `mobileOnly`, pomijane w pasku na desktopie), Kontakt (link pod zdjęciem wejścia), `public/sitemap.xml`

## Weryfikacja

Po każdym punkcie `npm run build`. Dla stron: przegląd w przeglądarce (desktop, < 1100px, < 760px) w porównaniu z makietą; sprawdzenie, że URL i metadane się nie zmieniły. Na koniec test klawiaturą i Lighthouse.
