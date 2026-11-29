const { app } = require("electron");
const path = require("node:path");

// Для Windows и Mac включаем нативную поддержку HEVC встроенными силами ОС
if (process.platform === "win32" || process.platform === "darwin") {
  app.commandLine.appendSwitch(
    "enable-features",
    "PlatformHEVCDecoderSupport,FFmpegAllowLists,PlatformEncryptedDolbyVision",
  );
}
if (process.platform === "linux") {
  // В Game Mode на Steam Deck Steam выставляет GTK_IM_MODULE=Steam для своей
  // экранной клавиатуры. Chromium тогда получает символ с физической
  // клавиатуры дважды: как обычное нажатие и как commit от IM-модуля Steam,
  // из-за чего ввод в текстовых полях удваивается. Убираем переменную до
  // инициализации GTK — для ввода с геймпада у Lampa есть своя клавиатура.
  for (const name of ["GTK_IM_MODULE", "QT_IM_MODULE"]) {
    if (process.env[name]?.toLowerCase() === "steam") {
      console.log(
        `⌨️ Отключаем ${name}=${process.env[name]} (Steam Game Mode)`,
      );
      delete process.env[name];
    }
  }

  app.commandLine.appendSwitch("disable-gpu-sandbox");
  app.commandLine.appendSwitch(
    "enable-features",
    "PlatformHEVCDecoderSupport,FFmpegAllowLists,PlatformEncryptedDolbyVision",
  );
}

const { setupAppLifecycle, gotTheLock } = require("./modules/appLifecycle");
const { createWindow } = require("./modules/windowManager");
const { setupAutoUpdater } = require("./modules/autoUpdater");
const { registerIpcHandlers } = require("./modules/ipcHandlers");
const torrServerManager = require("./modules/torrServerManager");
const autoStartManager = require("./modules/autoStartManager");
const PlayerOptionsInterceptor = require("./modules/playerOptionsInterceptor");
setupAppLifecycle();

// Меняем расположение кеша и т.п. для разработки, чтобы не мешало установленной версии
if (process.argv.includes("--dev") || process.env.NODE_ENV === "development") {
  // Для Windows: C:\Users\%USERNAME%\AppData\Roaming\Lampa-Dev
  // Для macOS: ~/Library/Application Support/Lampa-Dev
  // Для Linux: ~/.config/Lampa-Dev
  const devAppName = `${app.getName()}-Dev`;
  const originalUserData = app.getPath("userData");
  const devUserData = path.join(path.dirname(originalUserData), devAppName);
  app.setPath("userData", devUserData);
  console.log(`🔧 Режим разработки: ${devUserData}`);
}

registerIpcHandlers();

app.whenReady().then(async () => {
  if (!gotTheLock) return;

  PlayerOptionsInterceptor.initialize();

  createWindow();

  setTimeout(async () => {
    try {
      await autoStartManager.initialize();
    } catch (error) {
      console.error("Ошибка при автозапуске TorrServer:", error);
    }
  }, 3000);

  app.on("activate", () => {
    const { BrowserWindow } = require("electron");
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });

  setupAutoUpdater();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

let isQuitting = false;

app.on("will-quit", async (event) => {
  if (isQuitting) {
    event.preventDefault();
    return;
  }

  // Предотвращаем немедленный выход
  event.preventDefault();
  isQuitting = true;

  console.log("🔄 Завершение работы приложения...");

  try {
    console.log("🛑 Остановка TorrServer...");

    const stopResult = await Promise.race([
      torrServerManager.stop(),
      new Promise((_, reject) =>
        setTimeout(
          () => reject(new Error("Timeout stopping TorrServer")),
          5000,
        ),
      ),
    ]);

    console.log("✅ TorrServer остановлен:", stopResult);
  } catch (error) {
    console.error("❌ Ошибка при остановке TorrServer:", error);

    // Принудительное завершение, если процесс все еще существует
    if (torrServerManager.process) {
      try {
        torrServerManager.process.kill("SIGKILL");
        console.log("⚠️ TorrServer принудительно завершен");
      } catch (killError) {
        console.error(
          "❌ Не удалось принудительно завершить TorrServer:",
          killError,
        );
      }
    }
  }

  console.log("👋 Завершение приложения");
  app.exit();
});

// Дополнительный обработчик на случай, если will-quit не сработает
app.on("before-quit", () => {
  if (torrServerManager.process && !isQuitting) {
    console.log("⚠️ Принудительное завершение TorrServer перед выходом");
    try {
      torrServerManager.process.kill("SIGKILL");
    } catch {
      /* empty */
    }
  }
});
