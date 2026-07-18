const assert = require("assert");
const fs = require("fs");
const path = require("path");

function listHtmlFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    return entry.isDirectory() ? listHtmlFiles(entryPath) : [entryPath];
  }).filter((file) => file.endsWith(".html"));
}

module.exports = function runI18nTests() {
  const rootDir = path.resolve(__dirname, "../..");
  const translations = JSON.parse(
    fs.readFileSync(path.join(rootDir, "src/i18n/translation.json"), "utf8")
  );
  const missing = new Set();

  listHtmlFiles(path.join(rootDir, "src/html")).forEach((file) => {
    const source = fs.readFileSync(file, "utf8");
    for (const match of source.matchAll(/data-i18n(?:-title)?="([^"]+)"/g)) {
      if (!Object.prototype.hasOwnProperty.call(translations, match[1])) {
        missing.add(match[1]);
      }
    }
  });

  assert.deepStrictEqual(Array.from(missing).sort(), []);
};
