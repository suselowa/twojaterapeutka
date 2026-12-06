# Strona psychoterapeutki — instrukcja

## Struktura folderu

moja-strona/
├── index.html
├── 404.html
├── polityka-prywatnosci.html
├── css/style.css
└── images/
    ├── hero.jpg
    └── o-mnie.jpg

## Zdjęcia

W folderze images umieść dwa własne zdjęcia:

1. hero.jpg — spokojne zdjęcie wnętrza, roślin, fotela albo biurka.
2. o-mnie.jpg — profesjonalne zdjęcie portretowe.

Zdjęcia powinny mieć format JPG, szerokość około 1600 px i rozmiar do ok. 300 KB.
Nie używaj zdjęć pobranych z Google bez licencji.

## Co podmienić w index.html

- „Twoje Imię”
- „[Imię]”
- „[kierunek, uczelnia]”
- „[nurt / szkoła]”
- „250 zł”
- „kontakt@twojadomena.pl”
- „https://calendly.com/twoj-login/konsultacja” — dwa miejsca: przycisk i iframe

## Uruchomienie lokalnie

Otwórz plik index.html dwuklikiem w przeglądarce.

## Wgranie do Amazon S3

1. Wejdź do S3 i otwórz bucket o nazwie swojej domeny.
2. Kliknij Upload.
3. Przeciągnij całą zawartość folderu moja-strona.
4. Po wgraniu włącz Static website hosting:
   - Index document: index.html
   - Error document: 404.html
5. W Permissions dodaj Bucket policy pozwalającą na publiczny odczyt plików.

## Ważne

Nie wrzucaj do S3 danych pacjentów ani plików z dokumentacją.
Formularz i kalendarz prowadź przez Calendly.
