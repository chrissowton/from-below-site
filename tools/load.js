/* From Below — shared loader for the tools.
   Reads tools/scripts.txt (the order the site loads its scripts) and runs every data/ file,
   so the tools see exactly the data the site sees. */
"use strict";
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..");
function scriptList() {
  return fs.readFileSync(path.join(__dirname, "scripts.txt"), "utf8").split(/\r?\n/).map(s => s.trim()).filter(s => s && !s.startsWith("#"));
}
function dataFiles() { return scriptList().filter(f => f.startsWith("data/")); }
function loadData() {
  global.window = { EVENTS: [], MEDIA: {}, EXTRAS: {}, MOMENTS: [], THREADS: [], PATHWAYS: [], SITE: {} };
  dataFiles().forEach(f => (0, eval)(fs.readFileSync(path.join(ROOT, f), "utf8")));
  return global.window;
}
module.exports = { ROOT, scriptList, dataFiles, loadData };
