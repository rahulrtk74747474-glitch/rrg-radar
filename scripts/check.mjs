import { readFileSync } from "node:fs";

const requiredFiles = [
  "index.html",
  "styles.css",
  "app.js",
  "manifest.webmanifest",
  "service-worker.js",
  "app-icon.svg"
];

for (const file of requiredFiles) {
  const content = readFileSync(file, "utf8");
  if (!content.trim()) {
    throw new Error(`${file} is empty`);
  }
}

const app = readFileSync("app.js", "utf8");
for (const token of ["NIFTY_50", "BANK_NIFTY", "MIDCAP_150", "daily", "5-minute", "renderChart", "customSymbols"]) {
  if (!app.includes(token)) {
    throw new Error(`Missing expected token: ${token}`);
  }
}

console.log("RRG Radar static checks passed.");
