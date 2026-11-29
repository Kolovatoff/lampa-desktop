// modules/utils/flatpak.js
const os = require("os");
const path = require("path");

function getFlatpakExportDirs() {
  const home = process.env.HOME || os.homedir();
  const dataHome =
    process.env.XDG_DATA_HOME || path.join(home, ".local", "share");

  return [
    "/var/lib/flatpak/exports/bin",
    path.join(dataHome, "flatpak", "exports", "bin"),
  ];
}

function getFlatpakPaths(appId) {
  return getFlatpakExportDirs().map((dir) => path.join(dir, appId));
}

const FLATPAK_PLAYER_IDS = [
  "org.videolan.VLC",
  "io.mpv.Mpv",
  "io.github.mpc_qt.mpc-qt",
  "io.github.celluloid_player.Celluloid",
  "org.kde.haruna",
  "info.smplayer.SMPlayer",
  "tv.kodi.Kodi",
];

module.exports = {
  FLATPAK_PLAYER_IDS,
  getFlatpakExportDirs,
  getFlatpakPaths,
};
