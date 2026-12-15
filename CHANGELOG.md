# Changelog

All notable changes to this project will be documented in this file. See [commit-and-tag-version](https://github.com/absolute-version/commit-and-tag-version) for commit guidelines.

## [1.9.0](https://github.com/Kolovatoff/lampa-desktop/compare/v1.8.0...v1.9.0) (2026-12-15)

### ✨ Новые возможности

- **hotkeys:** открытие настроек по клавише T на клавиатуре или R3 на геймпаде при помощи @valentin-kudin [#24](https://github.com/Kolovatoff/lampa-desktop/pull/24) ([668ba9c](https://github.com/Kolovatoff/lampa-desktop/commit/668ba9c006d43088f52a3e37082ad00d4c454715))

### ♻️ Рефакторинг

-  поиск и запуск Flatpak-плееров на Linux при помощи @valentin-kudin [#21](https://github.com/Kolovatoff/lampa-desktop/pull/21) ([a77311e](https://github.com/Kolovatoff/lampa-desktop/commit/a77311e23015f19d11befafd57a8a8f34d0b9032))
- **window:** переключение в полноэкранный режим с помощью F/Esc во всём приложении при помощи @IvanyukStas [#26](https://github.com/Kolovatoff/lampa-desktop/pull/26) ([f955aaa](https://github.com/Kolovatoff/lampa-desktop/commit/f955aaabfefa38336722b4b1a7b876852f334f3b))

### 🐛 Исправления

- **linux:** отключен IM-модуль Steam, удваивающий ввод символов при помощи @valentin-kudin [#23](https://github.com/Kolovatoff/lampa-desktop/pull/23) ([d92d848](https://github.com/Kolovatoff/lampa-desktop/commit/d92d84843551e0aecedc91f2bc5daa513acc3641))

### Новые участники

- @valentin-kudin внёс свой первый вклад в [#21](https://github.com/Kolovatoff/lampa-desktop/pull/21)
- @IvanyukStas внёс свой первый вклад в [#26](https://github.com/Kolovatoff/lampa-desktop/pull/26)

## [1.8.0](https://github.com/Kolovatoff/lampa-desktop/compare/v1.7.0...v1.8.0) (2026-11-19)

### ✨ Новые возможности

- добавлен кастомный electron с коддержкой расширенных кодеков ([3cd6f27](https://github.com/Kolovatoff/lampa-desktop/commit/3cd6f27b9ce2ebb3cdf0982f34905c552531b7fe))

### ♻️ Рефакторинг

- добавлен поиск MPV плеера и новые пути поиска MPC-HC ([6a38eeb](https://github.com/Kolovatoff/lampa-desktop/commit/6a38eebc4223455fceca4e8216e46e08f9927411))
- изменена проверка TorrServer на GitHub, скачивается TS, а не Silo ([480fca9](https://github.com/Kolovatoff/lampa-desktop/commit/480fca937c46ac7d8dbddaf00735a3491bf5daeb))
- убран принудительный выбор внешнего плеера ([883b887](https://github.com/Kolovatoff/lampa-desktop/commit/883b88726d81d15b55848ab88635cd851ee983c0))
- фон по-умолчанию как у Lampa и не останавливать загрузки пока приложение свернуто ([f8a9b7e](https://github.com/Kolovatoff/lampa-desktop/commit/f8a9b7e7fbdea81d6c4ad513d4ad7f74801f9e39))

## [1.7.0](https://github.com/Kolovatoff/lampa-desktop/compare/v1.6.1...v1.7.0) (2026-10-29)

### ✨ Новые возможности

- **macOS:** добавлена горячая клавиша полноэкранного режима для macOS при помощи @pavelpikta [#17](https://github.com/Kolovatoff/lampa-desktop/pull/17) ([341f11f](https://github.com/Kolovatoff/lampa-desktop/commit/341f11f5da01f1cb0732144fa274cbfc757ff17b))
- **macOS:** автовоспроизведение следующего эпизода IINA через Lampa playlist_next при помощи @rvetlyakov [#16](https://github.com/Kolovatoff/lampa-desktop/pull/16) ([07d8eae](https://github.com/Kolovatoff/lampa-desktop/commit/07d8eaea8e18d684281e05dd8f373cd564945270))

### 🐛 Исправления

- **macOS:** исправлен полноэкранный режим для macOS при помощи @pavelpikta [#17](https://github.com/Kolovatoff/lampa-desktop/pull/17) ([38e6a33](https://github.com/Kolovatoff/lampa-desktop/commit/38e6a33e7dd05830ac12c7ca8c6620fb1dad1ffd))

### Новые участники

- @rvetlyakov внёс свой первый вклад в [#16](https://github.com/Kolovatoff/lampa-desktop/pull/16)

## [1.6.1](https://github.com/Kolovatoff/lampa-desktop/compare/v1.6.0...v1.6.1) (2026-10-07)

### ✨ Новые возможности

- добавить поддержку плеера senplayer ([c6520bd](https://github.com/Kolovatoff/lampa-desktop/commit/c6520bd2db08da3f96a925a3511438f2a5b97ecf))

### 🐛 Исправления

- исправить закругления для Linux и Windows ([dca9d13](https://github.com/Kolovatoff/lampa-desktop/commit/dca9d134c7948be179f811e3b8e6fb7c78b7055a))

### ♻️ Рефакторинг

- изменить блок с информацией о TorrServer ([116e4fa](https://github.com/Kolovatoff/lampa-desktop/commit/116e4fa35816765cce6988fcdda171c0536ca047))
- изменить условия определения работы GST ([9e0aa7f](https://github.com/Kolovatoff/lampa-desktop/commit/9e0aa7faad9719c166ff359fe9aebc93a44f0c7b))
- сделать управление геймпадом, если только окно в фокусе ([653cb7b](https://github.com/Kolovatoff/lampa-desktop/commit/653cb7b4f006ce78196da7b6aa11f959d36fad78))

## [1.6.0](https://github.com/Kolovatoff/lampa-desktop/compare/v1.5.1...v1.6.0) (2026-08-30)

### ✨ Новые возможности

- добавлена поддержка TorrServer GST ([f4a9a99](https://github.com/Kolovatoff/lampa-desktop/commit/f4a9a99c9af5cd416061217423a6db6fd30c8397))
- добавлен скрипт генерирования иконок приложения ([6c74f0f](https://github.com/Kolovatoff/lampa-desktop/commit/6c74f0fde03295dd2259f5e5196cc8a364bfb754))
- добавлено управление с геймпада при помощи @EugeneK32 ([a0802ab](https://github.com/Kolovatoff/lampa-desktop/commit/a0802ab1889e8dca4163279996dac90e65ba08bc)) [#8](https://github.com/Kolovatoff/lampa-desktop/commit/8)
- обновить иконки приложения и скрипт генерации при помощи @pavelpikta ([fcf2c52](https://github.com/Kolovatoff/lampa-desktop/commit/fcf2c5266d06e2b65f449e5fca40065d0a61a60b)) [#11](https://github.com/Kolovatoff/lampa-desktop/commit/11)

### Новые участники

- @EugeneK32 внёс свой первый вклад в [#8](https://github.com/Kolovatoff/lampa-desktop/pull/8)
- @pavelpikta внёс свой первый вклад в [#11](https://github.com/Kolovatoff/lampa-desktop/pull/11)

## [1.5.1](https://github.com/Kolovatoff/lampa-desktop/compare/v1.5.0...v1.5.1) (2026-06-06)

### 🐛 Исправления

- исправлен поиск плеера на MacOS ([825b266](https://github.com/Kolovatoff/lampa-desktop/commit/825b2666b518a3e42790cc7a1dd8b6f1b5df7b85))

### 📚 Документация

- добавлена документация о быстром старте и т.п.([2fb2462](https://github.com/Kolovatoff/lampa-desktop/commit/2fb24623259d71d67fcfd6732880f55fe0214250))([0059e9d](https://github.com/Kolovatoff/lampa-desktop/commit/0059e9d0801a0f5cd95a02ba416fe28c8f69161d))([1a8a474](https://github.com/Kolovatoff/lampa-desktop/commit/1a8a474a201b881f165fe07b1ede12713540647d))

### ♻️ Рефакторинг

- поддержка плеера MPC-QT ([0fd2ca5](https://github.com/Kolovatoff/lampa-desktop/commit/0fd2ca552b13cf741b7cc1f28810949f40912eb7))
- поддержка плеера KMPlayer ([6ba23bf](https://github.com/Kolovatoff/lampa-desktop/commit/6ba23bf0e3471abddfe5de5b552ba95a82030f16))
- изменен принцип работы полного экрана ([c430223](https://github.com/Kolovatoff/lampa-desktop/commit/c430223242b0a1404342d411019d418bf5873bb6))

### 📦 Сборка

- изменена версия yarn на 4.9.4 ([2e1c55f](https://github.com/Kolovatoff/lampa-desktop/commit/2e1c55f6e1c41a575d59a77b43ea6ce1e2bdede8))

### 🔧 CI/CD

- исправлена проблема отсутствия ссылок на файлы для скачивания в релизе ([2e412f2](https://github.com/Kolovatoff/lampa-desktop/commit/2e412f2b7739da7deeca4e077425ac6d8660b69f))([561546a](https://github.com/Kolovatoff/lampa-desktop/commit/561546ac4a8d6af754e34e280a701c2f49646702))

## [1.5.0](https://github.com/Kolovatoff/lampa-desktop/compare/v1.4.0...v1.5.0) (2026-05-05)

### ✨ Новые возможности

- добавлена поддержка mpc-hc и mpc-be плееров и поиск/выбор плеера в настройках([3f3a83a](https://github.com/Kolovatoff/lampa-desktop/commit/3f3a83a9f51717c8fa2e002e9b65a56e20a35bb9))

### ♻️ Рефакторинг

- убрано упоминание vlc в OptionsInterceptor ([8472ba1](https://github.com/Kolovatoff/lampa-desktop/commit/8472ba138ee813dd82ddd5af236ffb4d8b6b8171))
- **export-import:** добавлен перевод на несколько языков ([e66d1c0](https://github.com/Kolovatoff/lampa-desktop/commit/e66d1c0b514e74daf65e280bad2f7ce8cdb52478))
- **plugin:** удален removeMic после [#318](https://github.com/Kolovatoff/lampa-desktop/issues/318) в yumata/lampa-source ([c86e8f4](https://github.com/Kolovatoff/lampa-desktop/commit/c86e8f466126626c5f1f24dc171b89b05a4788c0))

## [1.4.0](https://github.com/Kolovatoff/lampa-desktop/compare/v1.3.1...v1.4.0) (2026-04-10)

### ✨ Новые возможности

- добавлена возможность включать и отключать CORS (актуально для балансеров) ([0428008](https://github.com/Kolovatoff/lampa-desktop/commit/0428008d455443fc5940d40b2cce84ff83c581b9))

### 🐛 Исправления

- поиск теперь не открывается по кнопке S, если открыто модальное окно ([e38fa37](https://github.com/Kolovatoff/lampa-desktop/commit/e38fa37b31aaf319272c5f7b29563112249febe4))

### ♻️ Рефакторинг

- удален http-proxy для vlc и заменен подменой OPTIONS ответа ([4fef3c3](https://github.com/Kolovatoff/lampa-desktop/commit/4fef3c38577717f6a0ec6f3031e691aa167362b3))

## [1.3.1](https://github.com/Kolovatoff/lampa-desktop/compare/v1.3.0...v1.3.1) (2026-03-23)

### 🐛 Исправления

- исправить параметр webSecurity ([737f0a7](https://github.com/Kolovatoff/lampa-desktop/commit/737f0a7ae1139c1f92697ad9d6bd28f3d93912b1))
- **Handlers:** вернуть потерянный get-app-version ([c17c98c](https://github.com/Kolovatoff/lampa-desktop/commit/c17c98c6fdbc0024ddfd0eb13de640b3f5a61293))

### 📚 Документация

- **README:** исправление ссылки на документацию ([07b069a](https://github.com/Kolovatoff/lampa-desktop/commit/07b069a08d11c465fd2532dc7419794bf400af15))

### ♻️ Рефакторинг

- горячая клавиша M открывает/закрывает меню ([14c0741](https://github.com/Kolovatoff/lampa-desktop/commit/14c0741a217a83173552201abeb3fd6b9c4ec1d2))
- добавить кнопку "Список изменений на GitHub" ([0fa07fb](https://github.com/Kolovatoff/lampa-desktop/commit/0fa07fb6f6acbc761163793fe469e39f2bdaa9e1))
- добавить поиск плеера кнопкой в настройках ([ee7782d](https://github.com/Kolovatoff/lampa-desktop/commit/ee7782d949d00b049377dd9f5c5f315af2431295))
- изменить переопределение кнопки fullscreen ([e813f38](https://github.com/Kolovatoff/lampa-desktop/commit/e813f38d2453c0ab6ec42a04a3e45d9bbc816f7a))
- отменить поиск плеера если выбран внутренний плеер ([2b7b924](https://github.com/Kolovatoff/lampa-desktop/commit/2b7b924f4760243683885731dab593424daf9a63))
- переименовать Настройки приложения в Приложение ([683e7f5](https://github.com/Kolovatoff/lampa-desktop/commit/683e7f598fbd526d35ae199ed3b12b5c0881a79f))

## [1.3.0](https://github.com/Kolovatoff/lampa-desktop/compare/v1.2.1...v1.3.0) (2026-03-09)

### ✨ Новые возможности

- добавлен inputManager для управления горячими клавишами и курсором ([3aa6b16](https://github.com/Kolovatoff/lampa-desktop/commit/3aa6b16902e2934b3187df63a2f9017c16b8c872))
- удаление микрофона на формах ввода ([6baf960](https://github.com/Kolovatoff/lampa-desktop/commit/6baf96007c8e1632057cdf6b617edb7b945c3eff))

### 🐛 Исправления

- исправления под MacOS ([a3a29a1](https://github.com/Kolovatoff/lampa-desktop/commit/a3a29a1e10309e84e153073a59280e1f2031d8ba))
- отключение горячей клавиши полноэкранного режима при вводе ([dd0790a](https://github.com/Kolovatoff/lampa-desktop/commit/dd0790a2d4a8f94fcf51431b2958d45e94fd430f))

### 📚 Документация

- добавлена ссылка на документацию от ИИ ([bcbeb8a](https://github.com/Kolovatoff/lampa-desktop/commit/bcbeb8aa9e9203cc79c596a615400d29fd50c6f6))
- обновление бейджа скачиваний, без учета файлов обновлений ([e6eb174](https://github.com/Kolovatoff/lampa-desktop/commit/e6eb174122fa19ce2586f8b0a3e7fa820f4d7d52))
- обновление README.md ([0020d48](https://github.com/Kolovatoff/lampa-desktop/commit/0020d48ffb9102de0e572c3ed9a8a7514e819ef3))

### ♻️ Рефакторинг

- базовая защита spawn ([370ee48](https://github.com/Kolovatoff/lampa-desktop/commit/370ee481cb5f028527a9ea83382467f921050bbb))
- добавлена кнопка открытия веб-интерфейса torrserver ([3e99de0](https://github.com/Kolovatoff/lampa-desktop/commit/3e99de0b1e438dd3fb25c4980db054912f651906))
- частичный перевод приложения ([f821927](https://github.com/Kolovatoff/lampa-desktop/commit/f821927b5898451345c6300ce7229bdfae26ac92))

### 📦 Сборка

- добавление rpm для linux ([651407b](https://github.com/Kolovatoff/lampa-desktop/commit/651407ba13765acb9412e472ce352ba8f27688ea))
- добавление rpm пакетов ([f11bad6](https://github.com/Kolovatoff/lampa-desktop/commit/f11bad6196855e0877595d78a6fb2eb4ee26b7b5))

## [1.2.1](https://github.com/Kolovatoff/lampa-desktop/compare/v1.2.0...v1.2.1) (2026-02-19)

### 🐛 Исправления

- при изменении параметров ts, меню убегало вверх ([8aae410](https://github.com/Kolovatoff/lampa-desktop/commit/8aae410db69486558e869ce200d4c4d34509a1a4))

### 📚 Документация

- обновление README.md ([efac48b](https://github.com/Kolovatoff/lampa-desktop/commit/efac48b53a8d3a39c5e0ceee4ddf98144e488b2b))

### ♻️ Рефакторинг

- убрано указание localhost у TS. Т.к. ts не запускается на ipv6 при указании localhost ([2ea2e59](https://github.com/Kolovatoff/lampa-desktop/commit/2ea2e59f4a9cafb14bbb5333cf12b3c6070f462a))

## [1.2.0](https://github.com/Kolovatoff/lampa-desktop/compare/v1.1.1...v1.2.0) (2026-02-18)

### ✨ Новые возможности

- встроенный torrserver ([47c73bf](https://github.com/Kolovatoff/lampa-desktop/commit/47c73bfd116dcffa7399755a525db28330f13c2f))
- модуль инициализации хранилища лампы ([95bfd45](https://github.com/Kolovatoff/lampa-desktop/commit/95bfd45e98e50f3ae7eba6e0b374f46bb4e20f8e))
- модуль поиска установленного VLC ([57bb036](https://github.com/Kolovatoff/lampa-desktop/commit/57bb0365c69f4c1c33e1ab20b3dbf54a848dd145))
- модуль работы с папками и открытие TS папки ([f6e1c3e](https://github.com/Kolovatoff/lampa-desktop/commit/f6e1c3e6c2b0708e6f3241487c5810f03ba43f1d))

### 📚 Документация

- изменена инструкция export-import.md ([23fd66b](https://github.com/Kolovatoff/lampa-desktop/commit/23fd66bc16ffd82e500cbad6310c86f4cf808f02))
- обновление документации по экспорту/импорту ([dd72ee8](https://github.com/Kolovatoff/lampa-desktop/commit/dd72ee8123065a6d55f3faf3a6745d2f42739617))
- обновление README.md ([081d5d8](https://github.com/Kolovatoff/lampa-desktop/commit/081d5d8e8f5856bb7c7cd62fe34b5e26f581a106))

### ♻️ Рефакторинг

- добавление ссылки на ts по-умолчанию localhost ([d858ba7](https://github.com/Kolovatoff/lampa-desktop/commit/d858ba7221e3da2698b46b717c78fb3f6c4e16b9))
- изменение структуры приложения ([6e3cc84](https://github.com/Kolovatoff/lampa-desktop/commit/6e3cc8466f0be381f6fe42fb2c8330b69dede0a4))
- обновление плагина экспорт/импорт ([75410a0](https://github.com/Kolovatoff/lampa-desktop/commit/75410a050100cf2b9e274139ec8e081516748941))

## [1.1.1](https://github.com/Kolovatoff/lampa-desktop/compare/v1.1.0...v1.1.1) (2026-02-11)

### 🐛 Исправления

- исправление отображения иконки на linux ([d7e8c1c](https://github.com/Kolovatoff/lampa-desktop/commit/d7e8c1c2c300d51eaf25069ac7eebeb1a9d5742b))
- исправление ошибки создания окна при изменении DisplayID ([190211e](https://github.com/Kolovatoff/lampa-desktop/commit/190211e24cdd4a41d621f8ee20265c7798499aed))

### ♻️ Рефакторинг

- изменены иконки ([a4154c6](https://github.com/Kolovatoff/lampa-desktop/commit/a4154c6cadd5ee394b263dbd7e9209fb78ca8875))
- убраны icon из createWindow ([f2dce8e](https://github.com/Kolovatoff/lampa-desktop/commit/f2dce8e262bd7b747528ddf05d3d1743e58c30e3))
- улучшенная проверка на запуск одного экземпляра приложения и доп проверки остановки веб для vlc ([4f58b13](https://github.com/Kolovatoff/lampa-desktop/commit/4f58b13eb25832767248c75e687b961d0785604b))

### 🔧 CI/CD

- исправление скрипта получения changelog ([e0a0c03](https://github.com/Kolovatoff/lampa-desktop/commit/e0a0c033c5676991c1658a5c76abadb1af2158b4))

## [1.1.0](https://github.com/Kolovatoff/lampa-desktop/compare/v1.0.0...v1.1.0) (2026-02-04)

### ✨ Новые возможности

- автообновления ([422eea7](https://github.com/Kolovatoff/lampa-desktop/commit/422eea7dfc3b9d4369a8b740448b05ddd44681e9))
- возможность экспорта и импорта настроек ([947fe7f](https://github.com/Kolovatoff/lampa-desktop/commit/947fe7f58ef9ec018b1aa9e88590bc79216770bd))
- добавлен плагин для экспорта настроек из другого приложения лампы на electron или nw ([5846792](https://github.com/Kolovatoff/lampa-desktop/commit/5846792958aeea11fd1f475d30660305e523b604))
- добавлены настройки приложения ([723fc3b](https://github.com/Kolovatoff/lampa-desktop/commit/723fc3b08571f10a1bf5ef9bf83c95c519148b31))
- обработка ошибочного ввода URL лампы ([0cc8a6c](https://github.com/Kolovatoff/lampa-desktop/commit/0cc8a6c46770a8ce08164dd1cd447f4e6cfe9097))
- сохранение позиции окна и дисплея ([62e54ec](https://github.com/Kolovatoff/lampa-desktop/commit/62e54ec3b6a784c83b4558043a1068f804eab02e))

### 🐛 Исправления

- исправлено получение версии в "О приложении" ([d32c4d4](https://github.com/Kolovatoff/lampa-desktop/commit/d32c4d4b624c7a191bc2d0307f6f5ea77a9cf264))
- решение проблемы с нерабочим window.location.reload ([6433b03](https://github.com/Kolovatoff/lampa-desktop/commit/6433b03d5507c46232750b725280ca9bc51941b3))
- **plugins:** фикс шаблона настроек ([dea8951](https://github.com/Kolovatoff/lampa-desktop/commit/dea895118399727678c06a4a927b0d8dbe47b5b2))

### 📚 Документация

- добавлена документация по переносу настроек ([c09e312](https://github.com/Kolovatoff/lampa-desktop/commit/c09e312af7416e8442e7404b1628c11018bb4087))
- изменение ссылок в содержании ([468d02e](https://github.com/Kolovatoff/lampa-desktop/commit/468d02ed8558e199a01889958460587d3a1fba2b))

### 📦 Сборка

- добавлено в сборку deb для linux ([ccf8776](https://github.com/Kolovatoff/lampa-desktop/commit/ccf8776697a4ae2f14f8f29d2a084fcece2efd63))

### 🔧 CI/CD

- добавлено deb для linux ([fe581f4](https://github.com/Kolovatoff/lampa-desktop/commit/fe581f42980e5374fedadd0abff7178ee59621b9))

## 1.0.0 (2026-01-27)

### 🐛 Исправления

- изменены иконки для приложений ([fc7d3d3](https://github.com/Kolovatoff/lampa-desktop/commit/fc7d3d3cc42ef145abbb3fc81bc2d1337677b5ce))
- исправление forge.config.js ([7038db3](https://github.com/Kolovatoff/lampa-desktop/commit/7038db305ec479774e383c470a5b2417daf89552))

### 📦 Сборка

- изменен способ сборки приложения ([0c8e861](https://github.com/Kolovatoff/lampa-desktop/commit/0c8e86131f5567ee69243bb2abce7f139029e698))
- изменение версии приложения ([cc45885](https://github.com/Kolovatoff/lampa-desktop/commit/cc45885f92f3125147aeec1c18f187c3800d1bc0))
- изменение workflows на запуск по тегу, а не пушу в main ([8915ab4](https://github.com/Kolovatoff/lampa-desktop/commit/8915ab48b679872525d1717381091fff4cf0ea90))

### 🔧 CI/CD

- изменен npm на yarn ([744b0e5](https://github.com/Kolovatoff/lampa-desktop/commit/744b0e52ebefb000dfee841423df6ae8f2923e6e))
