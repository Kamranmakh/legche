# Телефон

Одна программа для CarPlay и Android Auto в магнитоле: наш вид, русский язык, чёрный фон.

**Основа:** [CarLink 1.1.2](https://github.com/F-e-n-y-x/CarLink/releases/tag/v1.1.2), автор F-e-n-y-x. Внутри него DiPlay и DiAuto (shihabal3amri), xcertplay (shilapi), Open Headunit (André Rinas), headunit (Michael A. Reid).
**Лицензия:** GNU AGPL v3, файл `LICENSE`. Программа изменена 1 января 2027 года для личного использования. Исходный код основы - по ссылке выше, все наши изменения - в этой ветке.

## Что изменено

- имя, иконка, цвета, шрифт с русскими буквами
- все экраны переведены на русский
- убраны выбор марки машины, первая настройка, отчёты автору и его обновления
- сама связь с телефоном не тронута

## Как собрать

1. Скачать программу CarLink 1.1.2 (armeabi-v7a) и [apktool](https://github.com/iBotPeaches/Apktool/releases) 2.11.1.
2. `java -jar apktool.jar d -o d CarLink.apk`
3. Шрифты: пакет npm `inter-ui` 4.1.1, файлы Light, Regular, Medium, SemiBold и InterDisplay-SemiBold перевести в `.ttf`.
4. `python3 sdelat.py d <папка со шрифтами>`
5. `java -jar apktool.jar b d -o out.apk`, затем `zipalign` и `apksigner`.

Служебный ключ CarPlay здесь не хранится: программа берёт его из CarLink, который стоит в магнитоле.

CarPlay - знак Apple Inc. Android Auto - знак Google LLC. Программа с ними не связана.
