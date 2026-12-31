# CappyQuietTimer – cicha praca z kapibarą

🌐 **Opis, zrzuty ekranu i wskazówki dla nauczycieli:** [CappyQuietTimer na CappySoft.pl](https://cappysoft.pl/2026/12/25/cappyquiettimer/)

**Aplikacja: https://app.cappysoft.pl/CappyQuietTimer/**

Minutnik pracy w skupieniu na rzutnik. Dopóki w klasie jest spokojnie, kapibara buduje tamę z patyków. Po około dwóch sekundach hałasu jeden patyk odpływa, a w ciszy wraca. Tama zawsze powstaje do końca, a kapibary wskakują do stawu.

Otwórz `index.html` w przeglądarce. Nie trzeba niczego instalować ani zakładać konta. Aplikacja działa po polsku i po angielsku.

## Co jest w środku

- Czas od 3 do 45 minut i trzy tryby: cicha praca, szeptem w parach, praca w grupach.
- Niebo zmienia się od poranka do zachodu, więc upływ czasu widać bez czytania zegara.
- **Prezent na koniec** z listy nagród ustalonej przez nauczyciela.
- **Staw klasy** – każda tama dokłada jedną z dwunastu rzeczy. Każda klasa ma swój staw, który można zapisać jako obraz.
- **Dziennik ciszy** – wykres głośności każdej lekcji, podsumowanie tygodnia, minuta, w której najczęściej robi się głośno, i plik CSV.
- Małe okno na wierzchu innych programów (Chrome i Edge), szum strumienia, który cichnie przy hałasie, ubieranie kapibary.
- Tryb bez mikrofonu: patyk zabiera nauczyciel przyciskiem albo spacją.

Klawisze: Enter – start, P – przerwa, + – minuta więcej, spacja – zabierz patyk, Esc – wyjście.

## Zasady

Ekran nie pokazuje, kto hałasuje, ani żadnych liczb głośności. Krótkie stuknięcia się nie liczą. Tamy nie da się zniszczyć, a naraz odpływają najwyżej trzy patyki.

## Prywatność

Mikrofon tylko mierzy głośność. Dźwięk nie jest nagrywany ani wysyłany. W przeglądarce zostają ustawienia, nazwy klas i wykresy głośności.

Głośność mierzy moduł [CappyVoiceLab](https://github.com/thecappiestsoft/CappyVoiceLab) (`js/kapivoicelab.js`). Korzysta z profilu sali zapisanego w CappyVoiceLab, jeśli obie aplikacje działają pod tym samym adresem. Progi sprawdzano na sztucznym hałasie, więc w prawdziwej klasie mogą wymagać zmiany czułości.

## Testy

    node tools/test.js
    node tools/przegladarka.js

Drugi wymaga Chrome. `node tools/ogladanie.js` zapisuje zrzuty ekranów w `tools/out`.

Licencja MIT. © 2026 [CappySoft.pl](https://cappysoft.pl/)

## Program na Windows, macOS i Linux

Gotowe wersje, które działają bez internetu i przeglądarki, są w [wydaniach](https://github.com/thecappiestsoft/CappyQuietTimer/releases/latest). Nie mają płatnego podpisu, więc przy pierwszym uruchomieniu system pokaże ostrzeżenie.

Buduje je GitHub Actions z folderu [`desktop/`](desktop): podnieś wersję w `desktop/package.json`, scal zmianę i dodaj tag z tym samym numerem, np. `v1.0.1`. Paczki trafią do szkicu wydania.
