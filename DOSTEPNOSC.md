# Dostępność – CappyQuietTimer

Cel: WCAG 2.2, poziom AA. Wzorzec: cappy-a11y v1.
Ostatni przegląd: 2026-12-26 (axe-core w Chrome, obsługa klawiaturą sprawdzona skryptem, szerokość 320 px czyli powiększenie 400%, zwiększone odstępy tekstu, czytanie kodu).
Czytnik ekranu (NVDA) i test ręczny: jeszcze nie wykonane.

Błędy WCAG w axe przed i po poprawkach: 32 → 0. Liczone łącznie na wszystkich ekranach, po polsku i angielsku, przy 1280 i 320 px. Test automatyczny wykrywa tylko część problemów.

## Spełnione

- [x] Język strony zmienia się razem z przełącznikiem PL/EN (3.1.1)
- [x] Tytuł z nazwą aplikacji i bieżącego ekranu (2.4.2)
- [x] Jeden nagłówek główny na każdym ekranie, `<main>`, link „Przejdź do treści” (1.3.1, 2.4.1)
- [x] Fokus zostaje na miejscu po przerysowaniu ekranu, a po zmianie ekranu przechodzi na treść (2.4.3)
- [x] Widoczny fokus: kolor z palety cappy-a11y, także na scenie lekcji (2.4.7, 1.4.11)
- [x] Obsługa klawiaturą; w czasie lekcji Tab nie wchodzi na stronę ukrytą pod sceną (2.1.1, 2.1.2, 2.4.3)
- [x] Skróty P, + i 1–3 można wyłączyć w Ustawieniach (2.1.4)
- [x] Kontrast tekstu co najmniej 4,5 : 1 (1.4.3)
- [x] Scena lekcji ma opis: tryb, liczba patyków, pozostałe minuty (1.1.1)
- [x] Początek, przerwa, odpływający patyk i koniec ogłaszane; zegar nie jest czytany co sekundę (4.1.3)
- [x] „Mniej ruchu” w Ustawieniach zatrzymuje także wodę i kapibary w czasie lekcji (2.2.2)
- [x] Szum strumienia jest domyślnie wyłączony, a „Przerwa” go wycisza (1.4.2)
- [x] Powiększenie 400% (320 px) bez przewijania strony w poziomie (1.4.10)
- [x] Zwiększone odstępy tekstu nie psują układu (1.4.12)
- [x] Cele kliknięcia co najmniej 24 px (2.5.8)

## Do zrobienia

- [ ] Obraz stawu klasy i wykresy głośności nie mają pełnego opisu tekstowego (1.1.1). Tekstem podana jest liczba tam, następna rzecz i spokojne minuty.
- [ ] Ikona mikrofonu na scenie jest przyciskiem, który nic nie robi (4.1.2). Powinna być zwykłą ikoną z opisem.
- [ ] Test z NVDA i test ręczny klawiaturą.

## Znane ograniczenia

- Małe okno na wierzchu (Chrome, Edge) pokazuje sam obraz, bez tekstu dla czytnika.
- Animacja lekcji jest opisywana wydarzeniami, a nie krok po kroku.

## Zgłaszanie problemów

Problemy z dostępnością: zakładka Issues w tym repozytorium albo kontakt przez cappysoft.pl.
