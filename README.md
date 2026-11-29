# 🎬 Lampa Desktop

[![GitHub All Releases](https://img.shields.io/endpoint?url=https://lampa.kolovatoff.ru/github/downloads)](https://github.com/Kolovatoff/lampa-desktop/releases)
[![GitHub Release](https://img.shields.io/github/v/release/Kolovatoff/lampa-desktop?style=for-the-badge&logo=github)](https://github.com/Kolovatoff/lampa-desktop/releases)
[![License](https://img.shields.io/github/license/Kolovatoff/lampa-desktop?style=for-the-badge&color=blue)](LICENSE)

![Windows](https://img.shields.io/badge/Windows-0078D6?style=for-the-badge&logo=windows&logoColor=white)
![Linux](https://img.shields.io/badge/Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black)
![macOS](https://img.shields.io/badge/mac%20os-000000?style=for-the-badge&logo=macos&logoColor=F0F0F0)

> **Неофициальный** десктоп-клиент для просмотра фильмов и сериалов  
> Построен на базе **Electron**, использует API сторонних сервисов.

---

## 🔧 Возможности

✅ Поддержка **Windows, Linux, macOS**  
✅ Работает встроенный плеер со звуком на **Windows(x64), Linux(x64), macOS(x64, arm64)**  
✅ Синхронизация таймкодов с внешними плеерами **VLC, KMPlayer, MPC(HC/BE/QT)** (кроме MacOS)  
✅ Динамическая загрузка Lampa с `lampa.mx` или кастомного URL  
✅ Экспорт/импорт конфигурации между устройствами  
✅ Встроенные настройки: смена URL, полноэкранный режим и др.  
✅ Поддержка `window.location.reload()`  
✅ Сохранение позиции окна, размера и монитора  
✅ Кнопка закрытия приложения  
✅ Автоматические обновления  
✅ Встроенная поддержка **TorrServer**  
✅ Автообнаружение плеера при запуске, также окно выбора плеера из найденных  
✅ Горячие клавиши  
✅ Управление с геймпада: Xbox, PlayStation, Switch Pro и другие контроллеры со стандартной раскладкой

## 🔧 Горячие клавиши в приложении

### ⌨️ Клавиатура

| Клавиша                     | Действие                     |
| --------------------------- | ---------------------------- |
| `←` `→` `↑` `↓`             | Навигация                    |
| `Enter`                     | Выбор / OK                   |
| `Backspace` / `Esc`         | Назад                        |
| `Page Up` / `Page Down`     | Прокрутка страницы           |
| `S`                         | Открыть поиск                |
| `T`                         | Открыть/закрыть настройки    |
| `M`                         | Открыть/закрыть боковое меню |
| `F`                         | Полноэкранный режим          |
| `Ctrl + Cmd + F` (macOS)    | Полноэкранный режим          |
| `Alt + F4` (Windows, Linux) | Закрыть приложение           |
| `Cmd + Q` (macOS)           | Закрыть приложение           |

Клавиши `S`, `T`, `M` и `F` работают при любой раскладке и не срабатывают во время ввода текста.

### 🎮 Геймпад

| Кнопка (Xbox / PlayStation)  | Действие                              |
| ---------------------------- | ------------------------------------- |
| Крестовина / левый стик      | Навигация (при удержании — повтор)    |
| `A` / `✕`                    | Выбор / OK                            |
| `B` / `○`                    | Назад (в поле ввода — закрыть ввод)   |
| `X` / `□`                    | Удалить символ на экранной клавиатуре |
| `Y` / `△`                    | Открыть поиск                         |
| `LB` / `L1`                  | Прокрутка страницы вверх              |
| `RB` / `R1`                  | Прокрутка страницы вниз               |
| `R3` (нажатие правого стика) | Открыть/закрыть настройки             |
| `View` / `Share`             | Назад                                 |
| `Menu` / `Options`           | Открыть/закрыть боковое меню          |

Поддерживаются Xbox, PlayStation, Switch Pro, Steam Deck и другие контроллеры со стандартной раскладкой. Геймпад работает, только когда окно приложения в фокусе.

---

## 📦 Установка

Скачайте последнюю версию из [релизов](https://github.com/Kolovatoff/lampa-desktop/releases):

1. Выберите подходящий установщик:
   - `.exe` — для Windows
   - `.AppImage` / `.deb` / `.rpm` — для Linux
   - `.dmg` — для macOS
2. Установите
3. [Настройте](docs/quick-start.md)
4. Приятного просмотра!

---

## 🔄 Экспорт и импорт настроек

Переносите свои настройки между устройствами или резервируйте их:

- [📖 Подробнее: Экспорт/Импорт](docs/export-import.md)

---

## 🆘 Инструкция по настройке и прочее

- [Как настроить / Частые вопросы / Проблемы](docs/quick-start.md)

---

## 🛠 Разработка

Документация по этому проекту от ИИ [![DeepWiki](https://deepwiki.com/badge.svg)](https://deepwiki.com/Kolovatoff/lampa-desktop)

Исходный код самой **Lampa** доступен здесь: 👉 [yumata/lampa-source](https://github.com/yumata/lampa-source)

### ✍️ Внесение изменений

Процесс стандартный:

1. **Форкните репозиторий** — кнопка `Fork` в правом верхнем углу GitHub
2. **Клонируйте свой форк** — `git clone https://github.com/ВАШ_ЛОГИН/lampa-desktop.git`
3. **Создайте ветку** — `git checkout -b feature/название-фичи` или `fix/описание-бага`
4. **Внесите изменения и закоммитьте** — `git commit -m 'Краткое описание того, что сделано'`
5. **Отправьте ветку** — `git push origin feature/название-фичи`
6. **Откройте Pull Request** — перейдите в оригинальный репозиторий и нажмите `Compare & pull request`

---

## 📢 Обратная связь

По вопросам, багам и предложениям — пишите в Telegram:  
👉 [@lampa_desktop](http://t.me/lampa_desktop) (Группа)

---

## 📄 Лицензия

Этот проект распространяется под лицензией **GPL-2.0**.  
Подробнее см. в файле [LICENSE](LICENSE).

---

⭐ Если проект полезен — поставьте звезду

### Поддержать через Robokassa

|                                                                    100₽                                                                     |                                                                    250₽                                                                     |                                                                    500₽                                                                     |
| :-----------------------------------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------------------------------: | :-----------------------------------------------------------------------------------------------------------------------------------------: |
| ![QR 100₽](https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://auth.robokassa.ru/merchant/Invoice/5d762NejHk-hEAtwYmMgAA) | ![QR 250₽](https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://auth.robokassa.ru/merchant/Invoice/MgIfH6xn10qeIz2spPb58A) | ![QR 500₽](https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://auth.robokassa.ru/merchant/Invoice/b4vzffdiNUyeTEy6furqpg) |
|                           [Поддержать на 100₽](https://auth.robokassa.ru/merchant/Invoice/5d762NejHk-hEAtwYmMgAA)                           |                           [Поддержать на 250₽](https://auth.robokassa.ru/merchant/Invoice/MgIfH6xn10qeIz2spPb58A)                           |                           [Поддержать на 500₽](https://auth.robokassa.ru/merchant/Invoice/b4vzffdiNUyeTEy6furqpg)                           |
