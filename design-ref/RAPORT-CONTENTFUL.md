# Raport: treści w Contentful do poprawy

Stan na 25.11.2026 (punkt 30 planu). Raport obejmuje wszystkie treści, które strona pobiera z Contentful:

- 7 stron usług,
- 20 wpisów bloga,
- 3 aktualności.

Sprawdzone pod kątem zasad z `CLAUDE.md` (Kodeks Etyki Zawodowej Fizjoterapeuty: informować, nie reklamować) i listy z `ZMIANY-TRESCI.md`.

**W kodzie nic nie zostało zmienione.** Poprawki trzeba wprowadzić ręcznie w Contentful. Strona pobierze je przy najbliższym buildzie.

## Jak czytać

- **Wpis**: typ treści w Contentful i tytuł wpisu.
- **Pole**:
  - `lead`: wstęp pod tytułem; w blogu jest też opisem dla Google;
  - `body`: treść główna;
  - `bannerTitle` / `bannerBody`: ramka „Umów wizytę” na dole strony usługi.
- **Priorytet**:
  - **A**: obietnica efektu lub ocena własnej jakości (np. „profesjonalna”, „bogate doświadczenie”, „najlepszy”, „skutecznie”, „w 100%”); do poprawy przed publikacją;
  - **B**: sformułowanie na granicy, do rozważenia.
- **Propozycja**: przykładowe brzmienie zgodne z zasadami. To nie jest gotowy tekst do wklejenia, ostateczna decyzja należy do gabinetu.

Wynik wyszukiwania fraz z `ZMIANY-TRESCI.md`:

| Fraza | Wynik |
|---|---|
| „IGLI” | brak w Contentful |
| „z pasją” / „pasja” | 1 wpis (aktualność o osteopacie) |
| „bez stresu” / „bezstresowy” | 1 wpis (trening dla kobiet w ciąży) |
| „bez płaczu” | brak |
| „gwarant” | 1 wpis (osteopatia) |
| „profesjonaln” | 5 wpisów |
| „bogate doświadczenie” / „bogatym doświadczeniem” | 3 wpisy |
| „skuteczn” | 7 wpisów |
| „specjalizuje się” / „specjalizujący się” / „specjalizujemy się” | 2 wpisy (do weryfikacji formalnej specjalizacji) |
| Wpis „Kiedy warto zgłosić się z niemowlakiem do osteopaty?” | **istnieje** (`kiedy-warto-zglosic-sie-z-niemowlakiem-do-osteopaty`), jest już na stronie głównej |

---

## 1. Strony usług

### 1.1 `osteopatiaDziecica` → `/osteopata-dzieciecy`

**Decyzja 20.12.2026 (punkt 105) – do wklejenia w Contentful (stan treści sprawdzony 19.12.2026, treść wpisu zmieniła się od 25.11):**

1. body, „Bezpieczeństwo przede wszystkim”: „Nasi osteopaci ukończyli wieloletnie kształcenie osteopatyczne.” (zamiast „…profesjonalne… co gwarantuje wysoki poziom wiedzy i umiejętności”).
2. body, Michał Matuszak: „specjalista z wieloletnim doświadczeniem” – **bez zmian** (spójnie z profilem, punkt 100).
3. body, Michał Matuszak: „Pracuje m.in. z dziećmi z refluksem, kolkami, asymetriami i opóźnieniami rozwojowymi, a z dorosłymi – z bólami kręgosłupa i głowy, zaburzeniami TMJ oraz dolegliwościami trawiennymi.” (zamiast „Pomaga m.in. przy…”).
4. body: „Wizyta wkrótce po porodzie pozwala ocenić napięcia w ciele maluszka i w razie potrzeby rozpocząć terapię.”
5. body, nagłówek: „Osteopatia a fizjoterapia” (bez „– idealne połączenie”).
6. body: „Obie metody się uzupełniają:”.
7. body: „Ponieważ nasi specjaliści są jednocześnie osteopatami i fizjoterapeutami, mogą łączyć w terapii techniki osteopatyczne i ćwiczenia fizjoterapeutyczne.”
8. body, nagłówek „Korzyści z osteopatii” → „Cele terapii osteopatycznej” (lista bez zmian).
9. bannerBody: „Jeśli masz pytania dotyczące napięć w ciele dziecka, zapraszamy na konsultację osteopatyczną. W Dobrym Miejscu jesteśmy po to, by wspierać Was na każdym kroku tej drogi.”
10. body, koniec: usunąć dwa puste akapity (jeden ze znakami „__”).

Tabela poniżej – stan z 25.11.2026.

| Pole | Fragment | Prio | Propozycja |
|---|---|---|---|
| body | „Nasi osteopaci ukończyli wieloletnie, profesjonalne kształcenie osteopatyczne, co **gwarantuje wysoki poziom wiedzy i umiejętności**.” | A | „Nasi osteopaci ukończyli wieloletnie kształcenie osteopatyczne (Flanders International College of Osteopathy).” |
| body | „Absolwent Flanders International College of Osteopathy, specjalista z **wieloletnim doświadczeniem**.” | B | „Absolwent Flanders International College of Osteopathy, pracuje jako osteopata od [rok].” |
| body | „**Szczególnie polecamy** wizytę profilaktyczną wkrótce po porodzie…” | A | „Wizyta wkrótce po porodzie pozwala ocenić napięcia w ciele dziecka.” |
| body | „…mogą stworzyć kompleksowy plan wsparcia, **łącząc najlepsze z obu światów**.” | A | „…mogą łączyć w terapii techniki osteopatyczne i ćwiczenia fizjoterapeutyczne.” |
| body | „Obie metody **doskonale** się uzupełniają” | B | „Obie metody się uzupełniają” |
| bannerBody | „Każde dziecko zasługuje na **najlepszy start w życie**.” | A | usunąć zdanie |
| bannerBody | „…dać swojemu dziecku szansę na komfortowy rozwój bez napięć i dyskomfortu…” | B | „Jeśli masz pytania dotyczące napięć w ciele dziecka, zapraszamy na konsultację osteopatyczną.” |

### 1.2 `neurologopeda` → `/neurologopeda-katowice`

**Decyzja 20.12.2026 (punkt 106) – do wklejenia w Contentful (stan sprawdzony 19.12.2026; klient wprowadza zmiany):**

1. lead: „Kiedy mowa dziecka niepokoi, gdy karmienie sprawia trudności albo diagnoza rodzi więcej pytań niż odpowiedzi — warto skonsultować się z neurologopedą.”
2. body, Sabina Szober: „…to neurologopedka. Przez lata pracowała na oddziałach…” (bez „z bogatym doświadczeniem klinicznym”).
3. body, Sabina Szober: „Do każdego pacjenta podchodzi indywidualnie — z uwagą i spokojem.” (bez „który pozwala poczuć się w dobrych rękach”).
4. body: „Obie podchodzą do pacjenta całościowo i z uwagą.” (bez „tak, by każdy poczuł się w dobrych rękach”).
5. bannerBody, akapit 1: „…Skontaktuj się z nami, a razem ustalimy dalsze kroki.”
6. bannerBody, akapit 1: „Wczesna interwencja neurologopedyczna ma ogromne znaczenie…” – może zostać (informacja ogólna); ewentualnie bez „ogromne”.
7. bannerBody, akapit 2: „W przypadku pacjenta dorosłego warto zgłosić się do neurologopedy możliwie wcześnie po zachorowaniu.”

Bez zmian (spójnie z profilami): „Nauczyciel akademicki” (Sabina Szober), „licznych placówek” (Kaja Smoleńska-Ożóg).

Tabela poniżej – stan z 25.11.2026.

| Pole | Fragment | Prio | Propozycja |
|---|---|---|---|
| lead | „…potrzebne jest wsparcie kogoś z **prawdziwym doświadczeniem i wiedzą**.” | A | „…warto skonsultować się z neurologopedą.” |
| body | „Sabina Szober to neurologopedka **z bogatym doświadczeniem klinicznym** — przez lata pracowała na oddziałach…” | A | „Sabina Szober to neurologopedka. Pracowała na oddziałach…” (same fakty) |
| body | „…każdy poczuł się **w dobrych rękach**” | A | usunąć lub „…żeby wizyta przebiegała w spokojnej atmosferze” |
| bannerBody | „…razem znajdziemy **najlepszą drogę wsparcia** dla Twojego dziecka.” | A | „…razem ustalimy dalsze kroki.” |
| bannerBody | „…jak najszybsze zgłoszenie się do neurologopedy po zachorowaniu, **pozwoli na uzyskanie lepszych efektów terapeutycznych**.” | A | „…warto zgłosić się do neurologopedy możliwie wcześnie po zachorowaniu.” |
| bannerBody | „Wczesna interwencja neurologopedyczna ma ogromne znaczenie dla dalszego rozwoju.” | B | może zostać (informacja ogólna), ewentualnie „…ma znaczenie dla dalszego rozwoju.” |

Uwaga: kod strony nie zawiera już bloku „rejestracja wyłącznie telefoniczna / Logmed” (był zakomentowany). Kwestia rezerwacji online vs telefon jest w otwartych kwestiach w `PLAN.md`.

### 1.3 `terapiaOrtopedyczna` → `/terapia-ortopedyczna`

**Decyzja 20.12.2026 (punkt 107) – wprowadzone przez klienta w Contentful:**

1. lead: „…W Dobrym Miejscu w Katowicach prowadzimy terapię ortopedyczną dostosowaną do potrzeb dzieci i nastolatków.”
2. body, Sebastian Niemczyk: usunięte tylko słowo „bogatym” („fizjoterapeuta z doświadczeniem w pracy z dziećmi i młodzieżą…”).
3. body: nagłówek „Cele terapii”, „Terapia ortopedyczna ma na celu:” + lista celów (powrót do sprawności, zmniejszenie bólu i zapobieganie nawrotom, poprawa zakresu ruchu, siły i koordynacji, zmniejszenie ryzyka kontuzji, wspieranie rozwoju układu ruchu).
4. body: „…by ćwiczenia były dopasowane do wieku, angażujące i motywujące.”
5. body: „Budujemy relacje, które dają poczucie bezpieczeństwa.”
6. bannerBody: „…zapraszamy na konsultację. Razem ustalimy plan terapii.”

Tabela poniżej – stan z 25.11.2026.

| Pole | Fragment | Prio | Propozycja |
|---|---|---|---|
| lead | „…oferujemy **kompleksową** terapię ortopedyczną… – **z empatią, wiedzą i ogromnym zaangażowaniem**.” | A | „…prowadzimy terapię ortopedyczną dzieci i nastolatków.” |
| body | „Sebastian Niemczyk – fizjoterapeuta **z bogatym doświadczeniem** w pracy z dziećmi…” | A | „Sebastian Niemczyk – fizjoterapeuta, pracuje z dziećmi i młodzieżą w gabinetach prywatnych i na oddziałach szpitalnych.” |
| body | sekcja „Dlaczego warto?”: „**przyspieszyć powrót** do sprawności po urazie lub operacji”, „**zmniejszyć ból**” | A | przeformułować na opis celu terapii: „Terapia ma na celu…” / „W terapii pracujemy nad…” |
| body | „…ćwiczenia były nie tylko **skuteczne**, ale także angażujące…” | A | „…ćwiczenia były dopasowane do wieku i angażujące.” |
| body | „…dzięki temu nasi pacjenci **chętniej i szybciej wracają** do pełnej aktywności.” | A | usunąć |
| bannerBody | „Razem zadbamy o to, by mogło **szybko i bezpiecznie wrócić** do aktywności…” | A | „Zapraszamy na konsultację – ustalimy plan terapii.” |

### 1.4 `fizjoterapiaSportowa` → `/fizjoterapia-sportowa`

**Decyzja 20.12.2026 (punkt 108) – wprowadzone przez klienta w Contentful (sprawdzone w buildzie 20.12.2026):** lead „…prowadzimy fizjoterapię dzieci i młodzieży uprawiających sport.”; body „Jeśli ból się powtarza, warto skonsultować go z fizjoterapeutą.”, „…to element profilaktyki kolejnych kontuzji”; bannerBody „…warto skonsultować się z fizjoterapeutą, gdy coś zaczyna boleć…”. Bez zmian – „W Dobrym Miejscu jesteśmy po to, żeby Twoje dziecko mogło wrócić do ruchu – i czerpać z niego radość.”

Tabela poniżej – stan z 25.11.2026.

| Pole | Fragment | Prio | Propozycja |
|---|---|---|---|
| lead | „W Dobrym Miejscu **pomożemy mu wrócić do pełnej sprawności** i znowu robić to, co kocha.” | A | „W Dobrym Miejscu prowadzimy fizjoterapię dzieci i młodzieży uprawiających sport.” |
| body | „**Im szybciej zareagujesz, tym szybciej** Twoje dziecko wróci na boisko…” | A | „Jeśli ból się powtarza, warto skonsultować go z fizjoterapeutą.” |
| body | „…zrozumienie własnego ciała to **najlepsza profilaktyka** kolejnych kontuzji” | B | „…zrozumienie własnego ciała to element profilaktyki kontuzji” |
| bannerBody | „…każdy młody sportowiec zasługuje na **profesjonalną opiekę**…” | A | „…warto skonsultować się z fizjoterapeutą, gdy coś zaczyna boleć…” |
| bannerBody | „W Dobrym Miejscu jesteśmy po to, żeby Twoje dziecko mogło wrócić do ruchu…” | B | do rozważenia |

### 1.5 `psychologDziecicy` → `/psycholog-dzieciecy`

**Decyzja 20.12.2026 (punkt 109) – wprowadzone przez klienta w Contentful (sprawdzone w buildzie 20.12.2026):** body „…i nieustannie poszerza swoją wiedzę.” (bez „by móc oferować wsparcie na jak najwyższym poziomie”); bannerBody „…jakie wsparcie będzie odpowiednie…”, „W Dobrym Miejscu każdy znajdzie życzliwe przyjęcie.” **Do dokończenia:** „Twoje / Twojego / Twojej” wielką literą (lead, body – akapit o podejściu interdyscyplinarnym, bannerBody). Psycholog zostaje na stronie (decyzja klienta, punkt 89).

Tabela poniżej – stan z 25.11.2026.

| Pole | Fragment | Prio | Propozycja |
|---|---|---|---|
| body | „…nieustannie poszerza swoją wiedzę, by móc oferować wsparcie **na jak najwyższym poziomie**.” | A | „…uczestniczy w szkoleniach z zakresu [tematy].” |
| bannerBody | „W Dobrym Miejscu każdy znajdzie życzliwe przyjęcie i **profesjonalną pomoc**.” | A | usunąć lub „…zapraszamy na konsultację.” |
| bannerBody | „…jakie wsparcie będzie **najlepsze** dla twojego dziecka…” | B | „…jakie wsparcie będzie odpowiednie…” |

Uwaga: psycholog został usunięty ze strony głównej (`ZMIANY-TRESCI.md`), ale strona `/psycholog-dzieciecy` i wpis bloga „Kiedy warto zgłosić się z dwulatkiem do psychologa dziecięcego?” nadal istnieją. Ten wpis pojawia się też w bloku „Przeczytaj też” pod innymi wpisami. Do decyzji gabinetu, czy psycholog ma zostać na stronie.

### 1.6 `trenerPersonalny` → `/trener-personalny-dla-dzieci`

**Decyzja 20.12.2026 (punkt 110) – wprowadzone przez klienta w Contentful (sprawdzone w buildzie 20.12.2026):** lead „…Jeśli szukasz zajęć ruchowych dopasowanych do wieku dziecka – jesteś w dobrym miejscu.”; nagłówek „Nad czym pracujemy na treningach?”; „Zajęcia z trenerem personalnym obejmują ćwiczenia siły, koordynacji i równowagi dopasowane do wieku dziecka.”; bannerBody „…pomożemy dobrać formę zajęć.” Bez zmian – „dziecko ćwiczy najlepiej wtedy, gdy…”. **Do dokończenia:** „Warto rozważyć zajęcia, jeśli Twoje dziecko:” (wielka litera).

Tabela poniżej – stan z 25.11.2026.

| Pole | Fragment | Prio | Propozycja |
|---|---|---|---|
| lead | „…kogoś, kto pomoże Twojemu dziecku pokochać aktywność fizyczną – i zrobi to **mądrze, bezpiecznie i z uśmiechem**…” | B | „…zajęć ruchowych dopasowanych do wieku dziecka…” |
| body | „To **kompleksowe** wsparcie rozwoju fizycznego, **które przekłada się na codzienne funkcjonowanie** dziecka…” | A | „Zajęcia obejmują ćwiczenia siły, koordynacji i równowagi.” |
| body | sekcja „Co zyskuje dziecko podczas treningów?” (lista efektów) | A | zmienić nagłówek na „Nad czym pracujemy na treningach?” i opisać zakres zajęć zamiast efektów |
| body | „…bo dziecko **ćwiczy najlepiej**, gdy czuje się bezpiecznie…” | B | do rozważenia |
| bannerBody | „…pomożemy dobrać **najlepszą** formę zajęć.” | B | „…pomożemy dobrać formę zajęć.” |

### 1.7 `treningPersonalnyDlaKobietWCiazy` → `/trening-personalny-dla-kobiet-w-ciazy-i-po-porodzie`

**Decyzja 20.12.2026 (punkt 111) – wprowadzone przez klienta w Contentful (sprawdzone w buildzie 20.12.2026):** akapit wstępny („…wiemy, że takie obawy i pytania są naturalne. Ćwiczenia dobieramy do etapu ciąży lub połogu…”); „Dlaczego warto…” – wariant minimalny (bez „skutecznie”, „Wspierać regenerację po porodzie”, „może zmniejszać stres”); oba akapity o trenerce bez ocen i obietnic; „Trening dopasowujemy do etapu ciąży lub połogu:”; literówka „trenerka omówi”; nowy bannerBody.

Tabela poniżej – stan z 25.11.2026.

To wpis z największą liczbą sformułowań do poprawy.

| Pole | Fragment | Prio | Propozycja |
|---|---|---|---|
| body | „…**doskonale rozumiemy** te obawy i pytania.” | B | „Te pytania zadaje sobie wiele kobiet.” |
| body | „…zaopiekujesz się swoim ciałem **w całkowicie bezpieczny i bezstresowy sposób**.” | A | usunąć lub „…ćwiczenia dobierane do etapu ciąży i samopoczucia.” |
| body | „Złagodzić dolegliwości bólowe – **skutecznie odciążają** kręgosłup…” | A | „Ćwiczenia mogą odciążać kręgosłup…” |
| body | „**Przyspieszyć** bezpieczną regenerację…” | A | „Wspierać powrót do sprawności po porodzie…” |
| body | „…poczujesz się **w 100% bezpieczna, zaopiekowana** i zrozumiana…” | A | usunąć |
| body | „Atutem Katarzyny Gruszecki jest jej **bogate doświadczenie**…” | A | „Katarzyna Gruszecki pracowała z dziećmi i młodzieżą, łącząc elementy piłki ręcznej z ćwiczeniami na koordynację…” |
| body | „Nasza trenerka **doskonale wie**, że…” | A | usunąć |
| body | „…zyskujesz więc nie tylko sprawność i **ulgę w bólach**…” | A | usunąć obietnicę efektu |
| body | „…atmosferę, która sprawi, że **z każdych zajęć wyjdziesz z uśmiechem**…” | A | usunąć |
| body | „U nas trening jest **w 100%** dopasowany do Ciebie” | A | „Trening dopasowujemy do etapu ciąży lub połogu:” |
| body | literówka: „nasza **trenerkadokładnie**” | – | „nasza trenerka dokładnie” |
| bannerBody | „Pozwól sobie na **profesjonalne** wsparcie…” | A | „Zapraszamy na konsultację i trening.” |
| bannerBody | „Trening… **pomoże Ci poczuć się pewnie** i komfortowo we własnym ciele.” | A | usunąć |

---

## 2. Blog (`blogPost`)

**Decyzja 20.12.2026 (punkt 112), część 1 – wprowadzone przez klienta w Contentful (sprawdzone w buildzie 20.12.2026):**

- `kolki-niemowlece-czy-pomoze-wizyta-u-osteopaty`: „Reakcja na terapię bywa różna…” zamiast „bardzo pozytywnie / spektakularnie”; usunięte „dyskomfort jest znacznie mniejszy, a rodzina może w końcu odpocząć”, „osteopatia może wiele pomóc” (→ „warto skonsultować się z osteopatą”), „doświadczony”, „zrobi wszystko, co w jego mocy…”. Bez zmian (decyzja) – „Po 2–3 wizytach w naszej praktyce wiele dzieci wykazuje znaczną poprawę…”, „Tego samego wieczoru płacz może być krótszy…”.
- `kiedy-warto-zglosic-sie-z-niemowlakiem-do-osteopaty`: wszystkie trzy zmiany (lead, „Delikatne techniki mają na celu…”, bez „z pełnym przekonaniem”).
- `czy-kazdy-wczesniak-wymaga-rehabilitacji`: „W Dobrym Miejscu zajmujemy się…”, usunięte „wyjątkowe zrozumienie”, „podjąć decyzje”. Bez zmian (decyzja) – „Badania naukowe i nasze doświadczenie w Dobrym Miejscu pokazują…”.
- `czy-zaburzenia-si-da-sie-wyleczyc`: „…można je wspomagać i niwelować ich wpływ…”, „Od czego zależy przebieg terapii?”, „Zanim odpowiemy”.

**Część 2 (punkt 113, build 20.12.2026):** wprowadzone – `dlaczego-moje-dziecko-gryzie…` („zaproponujemy metody wsparcia”), `co-rodzic-powinien-wiedziec…` („…są ważną częścią powrotu dziecka do aktywności”), `kiedy-warto-zglosic-sie-z-dwulatkiem…` („wyraz troski”). Bez zmian – `moje-dziecko-chodzi-na-palcach…` („im szybciej zareagujemy…”), `zaburzenia-napiecia…` („tym lepsze efekty możemy osiągnąć”). **Niewidoczne w buildzie (do potwierdzenia: decyzja czy brak publikacji):** `witamy-na-blogu` („profesjonalnego wsparcia”), `moje-dziecko-jeszcze-nie-chodzi…` („skuteczne rozwiązanie”, „doskonale rozumiemy”), `zaburzenia-napiecia…` („może znacząco pomóc”).

Pole `lead` wpisu bloga jest też opisem strony dla Google, więc jego poprawka zmienia jednocześnie opis w wynikach wyszukiwania.

| Wpis (slug) | Pole | Fragment | Prio | Propozycja |
|---|---|---|---|---|
| `kolki-niemowlece-czy-pomoze-wizyta-u-osteopaty` | body | „Niektóre reagują **spektakularnie** po pierwszej wizycie…” | A | usunąć „spektakularnie” |
| 〃 | body | „Po 2–3 wizytach w naszej praktyce **wiele dzieci wykazuje znaczną poprawę**…” | A | usunąć (obietnica efektu oparta na własnej praktyce) |
| 〃 | body | „…to sygnał, że **osteopatia może wiele pomóc**.” | A | „…warto skonsultować się z osteopatą.” |
| 〃 | body | „Michał Matuszak, **doświadczony** osteopata dziecięcy… **zrobi wszystko, co w jego mocy**…” | A | „Michał Matuszak, osteopata i fizjoterapeuta, …” |
| 〃 | body | „Tego samego wieczoru płacz może być krótszy…” | B | do rozważenia |
| `czy-kazdy-wczesniak-wymaga-rehabilitacji` | body | „W Dobrym Miejscu **specjalizujemy się** w rehabilitacji wcześniaków i niemowląt.” | A | „W Dobrym Miejscu w pracy zajmujemy się głównie rehabilitacją wcześniaków i niemowląt.” (chyba że jest formalna specjalizacja) |
| 〃 | body | „To doświadczenie przekłada się na **wyjątkowe zrozumienie** potrzeb maluszków…” | A | usunąć |
| 〃 | body | „Badania naukowe **i nasze doświadczenie w Dobrym Miejscu** pokazują…” | A | „Badania naukowe pokazują…” (bez odwołania do własnych wyników) |
| 〃 | body | „…pomogą Ci podjąć **najlepsze** decyzje…” | B | „…pomogą Ci podjąć decyzję…” |
| 〃 | body | Kamila Włodarczyk: „…oraz Szpitalu Miejskim w Rudzie Śląskiej” | – | sprawdzić (to samo jest oznaczone `[sprawdzić]` w notce na stronie głównej) |
| `czy-zaburzenia-si-da-sie-wyleczyc` | body | „…można je **bardzo skutecznie** wspomagać i niwelować ich wpływ…” | A | „…można je wspierać terapią i ograniczać ich wpływ…” |
| 〃 | body | „Jakie czynniki wpływają na **skuteczność** terapii?” | B | „Od czego zależy przebieg terapii?” |
| 〃 | body | literówka: „Zanim **odpemy**” | – | „Zanim odpowiemy” |
| `dlaczego-moje-dziecko-gryzie-innych-co-moge-z-tym-zrobic` | body | „…zaproponujemy **skuteczne** metody wsparcia.” | A | „…zaproponujemy metody wsparcia.” |
| `kiedy-warto-zglosic-sie-z-niemowlakiem-do-osteopaty` (na stronie głównej) | body | „Delikatna terapia pomaga „wyłączyć” system alarmowy… **przynosząc mu upragnione rozluźnienie**.” | A | „Delikatne techniki mają na celu zmniejszenie napięcia.” |
| 〃 | body | „Odpowiadamy **z pełnym przekonaniem**: osteopatia pediatryczna jest bezbolesna…” | B | „Osteopatia pediatryczna jest bezbolesna…” |
| 〃 | lead | „…aby pomóc maluszkowi **odzyskać pełen komfort i spokój**.” | B | „…kiedy warto skonsultować się z osteopatą.” |
| `co-rodzic-powinien-wiedziec-o-opiece-pooperacyjnej-po-zabiegu-ortopedycznym` | body | „Dobrze prowadzona rehabilitacja… **przyspieszą powrót** dziecka do aktywności **i pomogą uniknąć powikłań**.” | A | „Rehabilitacja i monitorowanie stanu zdrowia są ważną częścią powrotu do aktywności.” |
| `witamy-na-blogu` | body | „…praktycznych wskazówek i **profesjonalnego** wsparcia…” | A | „…praktycznych wskazówek…” |
| `moje-dziecko-jeszcze-nie-chodzi-czy-powinnismy-sie-martwic` | body | „Wcześnie zauważone trudności to większa szansa na ich **skuteczne** rozwiązanie.” | B | „Wcześnie zauważone trudności można wcześniej skonsultować.” |
| 〃 | body | „Ale **doskonale** rozumiemy…” | B | „Rozumiemy…” |
| `zaburzenia-napiecia-miesniowego-u-niemowlakow` | body | „…wczesna interwencja… może **znacząco** pomóc w normalizacji napięcia…” | B | „…wczesna interwencja… może wspierać…” |
| 〃 | body | „Im wcześniej… tym **lepsze efekty** możemy osiągnąć.” | B | do rozważenia |
| `moje-dziecko-chodzi-na-palcach-czy-to-normalne` | body | „…im szybciej zareagujemy, tym łatwiej przywrócić prawidłowy wzorzec chodu…” | B | do rozważenia (informacja ogólna) |
| `kiedy-warto-zglosic-sie-z-dwulatkiem-do-psychologa-dzieciecego` | body | „…wyraz **najwyższej** troski…” | B | „…wyraz troski…” (patrz też uwaga o psychologu w 1.5) |

Pozostałe wpisy (`bol-kolan…`, `dlaczego-dziecko-utyka…`, `dlaczego-moje-dziecko-obraca-sie…`, `dziecko-odgina-glowke…`, `kiedy-zglosic-sie-z-dzieckiem-do-logopedy…`, `moje-dziecko-bije-sie-po-glowce…`, `moje-dziecko-nie-raczkuje…`) mają charakter informacyjny i nie znalazłem w nich sformułowań do poprawy. Słowa takie jak „specjalista” czy „pomaga” występują tam w znaczeniu ogólnym (np. „skonsultuj się ze specjalistą”).

Wpisy `witamy-na-blogu2` i `zaburzenia-napiecia-miesniowego-u-niemowlakow2` nie pochodzą z Contentful (treść w kodzie, punkt 39 planu).

---

## 3. Aktualności (`news`)

**Decyzja 20.12.2026 (punkt 114) – wprowadzone przez klienta w Contentful (build 20.12.2026):** `nowy-fizjoterapeuta` – „który w pracy zajmuje się głównie ortopedią…”, bez „skutecznie wspierać”, bez „specjalistycznej”; **do poprawy: powtórzone „dołącza dołącza”**. `osteopata-w-dobrym-miejscu` – usunięte „prowadzonych przez najlepszych specjalistów…”; bez zmian (decyzja) – „praca jest jednocześnie pasją”, „na najwyższym poziomie”. `zmiana-cennika-od-wrzesnia-2026` – „W ostatnim czasie przenieśliśmy się do nowego, większego gabinetu… rosnących kosztów prowadzenia gabinetu.”

| Wpis (slug) | Pole | Fragment | Prio | Propozycja |
|---|---|---|---|---|
| `nowy-fizjoterapeuta` | body | „…nowy fizjoterapeuta **specjalizujący się** w ortopedii dzieci i młodzieży…” | A | „…fizjoterapeuta, który w pracy zajmuje się głównie ortopedią dzieci i młodzieży…” (chyba że ma formalną specjalizację) |
| 〃 | body | „…co pozwala mu **skutecznie** wspierać pacjentów w powrocie do sprawności.” | A | „…wspiera pacjentów w powrocie do sprawności.” |
| 〃 | body | „…pacjentów potrzebujących **specjalistycznej** fizjoterapii.” | B | „…pacjentów potrzebujących fizjoterapii.” |
| `osteopata-w-dobrym-miejscu` | body | „…którego praca jest jednocześnie **pasją**.” | A | usunąć |
| 〃 | body | „Moim celem jest leczenie i pomaganie **na najwyższym poziomie**… prowadzonych przez **najlepszych specjalistów** z tej dziedziny na świecie.” | A | „Regularnie uczestniczę w szkoleniach z osteopatii i fizjoterapii.” |
| 〃 | pole wysokości zdjęcia | duża wysokość ustawiona dla zdjęcia portretowego, zdjęcie zajmuje bardzo dużo miejsca | – | zmniejszyć wartość lub podmienić zdjęcie na poziome |
| `zmiana-cennika-od-wrzesnia-2026` | body | „…utrzymać **najwyższą jakość usług**, którą tak cenicie.” | A | „Aktualizacja cennika wynika z rosnących kosztów prowadzenia gabinetu.” (lub inny rzeczowy powód) |
| 〃 | body | „…żeby oferować Wam coraz **lepszą** opiekę – nowy, większy gabinet, poszerzony zespół…, **nowoczesny** sprzęt…” | B | wymienić same fakty: „nowy gabinet, poszerzony zespół, nowy sprzęt” |

Aktualność o osteopacie to cytat z wypowiedzi samego specjalisty. Zasady dotyczą jednak całej treści publikowanej przez gabinet, więc też wymaga poprawy.

---

## 4. Inne rzeczy do sprawdzenia w Contentful

1. ✅ **Nazwisko trenerki** – „Katarzyna Gruszecki” potwierdzone przez klienta (19.12.2026), adres `/katarzyna-loranc` zostaje.<br>Poprzednia notatka: We wpisach `trenerPersonalny` i `treningPersonalnyDlaKobietWCiazy` występuje „Katarzyna Gruszecki”, a link prowadzi do `/katarzyna-loranc`. Trzeba potwierdzić aktualne nazwisko. Adres URL zostaje bez zmian. Treść strony profilu zostanie sprawdzona w punkcie 52.
2. ⏳ **Opisy zdjęć** – odłożone przez klienta (20.12.2026). Stan w buildzie 20.12.2026: brak opisu – zdjęcia we wpisach `dziecko-odgina-glowke-do-tylu…` i `kolki-niemowlece…`; do poprawy (ogólniki / słowa kluczowe) – `terapia-ortopedyczna` („terapia-ortopedyczna”), `neurologopeda-katowice`, `trener-personalny-dla-dzieci`, blog: osteopata dla niemowlaka („niemowlak”), SI, opieka pooperacyjna.<br>Poprzednia notatka: Strona używa pola *Description* zasobu (Media) jako tekstu alternatywnego zdjęcia. Warto uzupełnić je we wszystkich zdjęciach wpisów i usług. Wystarczy krótko opisać, co jest na zdjęciu, bez słów kluczowych.
3. ✅ **Psycholog** – zostaje na stronie (decyzja klienta, 19.12.2026).

## Kontrola wprowadzonych zmian (build 20.12.2026)

- `/osteopata-dzieciecy` – zmiany 1–9 widoczne; **na końcu treści nadal jest akapit „__”** (punkt 10).
- `/neurologopeda-katowice` – zmiany 1 i 3–7 widoczne; **nadal jest „neurologopedka z bogatym doświadczeniem klinicznym”** (punkt 2).
- `/terapia-ortopedyczna` – zmiany widoczne; **nagłówek „Cele terapii?” ma zbędny znak zapytania**.
- `/fizjoterapia-sportowa` – zmiany widoczne.
- `/psycholog-dzieciecy` – zmiany 1–3 widoczne; **„twoje / twojego / twojej” nadal małą literą** w trzech miejscach.
- Ponowna kontrola (kolejne buildy 20.12.2026): trzy poprawki z osteopatii, neurologopedy i terapii ortopedycznej oraz wielkie litery u psychologa – jeszcze niewidoczne (sprawdzić, czy wpisy są opublikowane).
- `/trener-personalny-dla-dzieci` – zmiany widoczne; **„twoje dziecko” nadal małą literą**.
- `/trening-personalny-dla-kobiet-w-ciazy-i-po-porodzie` – wszystkie zmiany widoczne.

## Do dokończenia w Contentful (stan na 20.12.2026)

- [ ] `osteopatiaDziecica` – usunąć pusty akapit „__” na końcu `body`.
- [ ] `neurologopeda` – „neurologopedka z bogatym doświadczeniem klinicznym” → „neurologopedka. Przez lata pracowała…”.
- [ ] `terapiaOrtopedyczna` – nagłówek „Cele terapii?” → „Cele terapii”.
- [ ] `psychologDziecicy` – „Twoje / Twojego / Twojej” wielką literą (3 miejsca).
- [ ] `trenerPersonalny` – „jeśli Twoje dziecko:” wielką literą.
- [ ] `news` „Nowy fizjoterapeuta” – powtórzone „dołącza dołącza”.
- [ ] Blog – do potwierdzenia, czy bez zmian: `witamy-na-blogu` („profesjonalnego wsparcia”), `moje-dziecko-jeszcze-nie-chodzi…` („skuteczne rozwiązanie”, „doskonale rozumiemy”), `zaburzenia-napiecia…` („może znacząco pomóc”).
- [ ] Opisy zdjęć (pole *Description*) – odłożone.

Po wprowadzeniu: build kontrolny wszystkich wpisów.
