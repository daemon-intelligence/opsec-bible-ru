# The OPSEC Bible — русский перевод

Неофициальный перевод на русский язык **The OPSEC Bible** — руководства о том, как добиться
приватности, анонимности и правдоподобного отрицания в интернете и офлайн.
Перевод выполнило агентство **[DAEMON Intelligence](https://daemon-intelligence.com/ru/)**.

> Это неофициальный перевод. Авторы оригинала к нему отношения не имеют.
> При расхождениях верна английская версия. Материалы служат образовательным целям —
> вы сами несёте ответственность за свои действия.

## Оригинал и авторство

| | |
|---|---|
| Оригинал | **The OPSEC Bible** — автор **nihilist** и участники проекта |
| Сайт оригинала (Tor) | `http://opbible7nans45sg33cbyeiwqmlp5fu7lklu6jd6f3mivrjeqadco5yd.onion/` |
| Исходники оригинала (Forgejo, Tor) | `http://gdatura24gtdy23lxd7ht3xzx6mi7mdlkabpvuefhrjn4t5jduviw5ad.onion/Nowhere/the-opsec-bible` |
| Клирнет-адрес, указанный в оригинале | `bible.beginnerprivacy.com` — на ноябрь 2026 года по HTTPS не открывается |
| Обновление перевода | вслед за изменениями оригинала; дата последнего обновления — в подвале сайта и в [Releases](https://github.com/daemon-intelligence/opsec-bible-ru/releases/latest) |
| Лицензия оригинала | [CC0 1.0 — No Rights Reserved](https://creativecommons.org/publicdomain/zero/1.0/) |

Авторство указано и на самом сайте: на главной странице и в подвале каждой страницы. Внизу каждой
переведённой страницы есть ссылка на эту же статью на onion-сайте оригинала.

Если вы нашли ошибку в оригинале или хотите предложить новую статью, обращайтесь к авторам оригинала
(раздел «Contribute» на их сайте). Ошибки перевода — сюда, в Issues этого репозитория.

## Перевод

- Перевод на русский язык — агентство **DAEMON Intelligence**: <https://daemon-intelligence.com/ru/>.
- Переведены все разделы OPSEC (уровни 1–3: приватность, анонимность, отрицаемость; ошибки OPSEC;
  разное) и раздел Productivity — 276 страниц, меню, поиск и интерфейс.
- Структура адресов совпадает с onion-сайтом оригинала. Старые адреса страниц ведут на новые
  через страницы переадресации.
- Переведены авторские схемы и пометки на картинках (русский текст наложен поверх оригинала в SVG).
- Раздел Hacking (разборы машин HackTheBox и эксплуатации бинарников) переведён целиком:
  переведён прозаический текст, а команды и вывод терминала оставлены как есть.
- **Не воспроизводятся** две статьи раздела OPSEC — вместо них уведомление со ссылкой на оригинал
  в Tor: `opsec/genesis-market-fed/` (конкретный план скрытной поездки ради вступления
  в террористическую организацию) и `opsec/black-hat-hacking-sensitive-vm/` (пошаговое руководство
  по несанкционированному взлому чужих систем с уходом от криминалистики).
  Скриншоты программ, фотографии и логотипы оставлены как есть.
- Код, команды и вывод терминала не переводятся. К читателю обращаемся на «вы».

## Как читать и скачать

### Онлайн

- GitHub Pages: <https://daemon-intelligence.github.io/opsec-bible-ru/>

Файлы на странице репозитория показываются как исходный HTML — читать удобно по ссылке выше.
Оригинал на английском — в отдельном репозитории-зеркале
[daemon-intelligence/opsec-bible-en](https://github.com/daemon-intelligence/opsec-bible-en)
(сайт: <https://daemon-intelligence.github.io/opsec-bible-en/>).

### Офлайн — вся книга на вашем устройстве

Офлайн-версия работает без интернета, включая поиск по сайту.

1. Скачайте архив `site-ru.zip` (около 330 МБ):
   [страница последнего релиза](https://github.com/daemon-intelligence/opsec-bible-ru/releases/latest) или
   [прямая ссылка на архив](https://github.com/daemon-intelligence/opsec-bible-ru/releases/latest/download/site-ru.zip).
2. Сверьте контрольную сумму SHA-256 с указанной в описании релиза (необязательно, но полезно):
   `sha256sum site-ru.zip` в Linux/macOS или `Get-FileHash site-ru.zip` в PowerShell.
3. Распакуйте архив — получится папка `site-ru`.
4. Откройте `site-ru/index.html` в браузере.

| Устройство | Офлайн-версия |
|---|---|
| Windows, macOS, Linux | работает полностью в любом браузере, включая Tor Browser |
| Android | распакуйте архив файловым менеджером и откройте `index.html` в браузере |
| iPhone / iPad | листать локальный HTML-сайт неудобно — лучше читать онлайн |

## Ошибки и предложения

Ошибки перевода — в Issues этого репозитория: укажите адрес страницы и неточный фрагмент.
Перевод должен быть точным: без смягчений и без собственных добавлений.

## Лицензия

Перевод и картинки с русскими подписями распространяются, как и оригинал,
на условиях [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) — см. [LICENSE](LICENSE).

---

## English

Unofficial Russian translation of **The OPSEC Bible**, made by
**[DAEMON Intelligence](https://daemon-intelligence.com/)**.
The original is by **nihilist** and contributors
(original site in Tor: `http://opbible7nans45sg33cbyeiwqmlp5fu7lklu6jd6f3mivrjeqadco5yd.onion/`,
released under CC0 1.0). The translation follows changes to the original; the date of the last
update is shown in the site footer and in Releases. The URL structure mirrors the onion site.
Not affiliated with the original authors; in case of discrepancies the English version prevails.
Open `site-ru/index.html` to read it offline. The Hacking section is fully translated (prose only;
commands and terminal output are left as-is). Two OPSEC articles are not reproduced (a notice links to the original in Tor).
An unofficial English mirror lives in a separate repository:
[daemon-intelligence/opsec-bible-en](https://github.com/daemon-intelligence/opsec-bible-en).
