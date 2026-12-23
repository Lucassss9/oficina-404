const fs = require("node:fs"),
  path = require("node:path");
const root = path.resolve(__dirname, "..");
const load = (p) => fs.readFileSync(path.join(root, p), "utf8");
const binary = (p) => fs.readFileSync(path.join(root, p)).toString("base64");
const safe = (s) => s.replace(/<\/script/gi, "<\\/script");
const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const styles = ["vendor/codemirror.css", "src/styles.css", "src/workspaces.css", "src/cyber-primer.css"]
  .map(load)
  .join("\n");
const vendor = [
  "vendor/codemirror.js",
  "vendor/sql-wasm.js",
  "vendor/supabase.js",
]
  .map(load)
  .join("\n;\n");
const app =
  load("src/app.js").replace(
    "__RAFA_AVATAR__",
    "data:image/png;base64," + binary("assets/rafa.png"),
  ) +
  '\nconst SQLITE_WASM="' +
  binary("vendor/sql-wasm.wasm") +
  '";\n' +
  [
    "src/workspaces.js",
    "src/curriculum.js",
    "src/review.js",
    "src/cloud-config.js",
    "src/cloud-sync.js",
    "src/dashboard.js",
    "src/cyber-primer.js",
  ]
    .map(load)
    .join("\n;\n") +
  '\nif(typeof document!=="undefined"){bind();initCloud();}';
const licenses = [
  "licenses/CodeMirror.txt",
  "licenses/sql.js.txt",
  "licenses/Supabase.txt",
]
  .map((p) => p + "\n" + load(p))
  .join("\n\n");
const html = load("src/index.template.html")
  .replace("__STYLES__", () => styles)
  .replace("__VENDOR__", () => safe(vendor))
  .replace("__LICENSES__", () => esc(licenses))
  .replace("__APPLICATION__", () => safe(app));
fs.writeFileSync(path.join(root, "index.html"), html, "utf8");
console.log("index.html gerado.");
