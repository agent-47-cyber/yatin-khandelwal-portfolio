const fs = require("fs");
const path = require("path");
const JavaScriptObfuscator = require("javascript-obfuscator");

const root = path.resolve(__dirname, "..");
const esbuild = require(path.resolve(root, "..", "yatin-portfolio", "node_modules", "esbuild"));

function bundle(entry, outfile, drop = []) {
  esbuild.buildSync({
    entryPoints: [entry],
    outfile,
    bundle: true,
    minify: true,
    format: "iife",
    legalComments: "none",
    drop,
    nodePaths: [
      path.join(root, "node_modules"),
      path.resolve(root, "..", "yatin-portfolio", "node_modules"),
    ],
  });
}

// 1. Bundle & aggressively obfuscate tsushima-shield.js (BotD + anti-debug + domain lock)
const shieldRawPath = path.join(root, "public", ".shield.raw.js");
const shieldOutPath = path.join(root, "public", "tsushima-shield.js");
bundle(path.join(root, "fx", "tsushima-shield.mjs"), shieldRawPath, ["console"]);

const shieldRaw = fs.readFileSync(shieldRawPath, "utf8");
const shieldObf = JavaScriptObfuscator.obfuscate(shieldRaw, {
  compact: true,
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.75,
  deadCodeInjection: true,
  deadCodeInjectionThreshold: 0.35,
  debugProtection: true,
  debugProtectionInterval: 2500,
  disableConsoleOutput: true,
  identifierNamesGenerator: "hexadecimal",
  renameGlobals: false,
  rotateStringArray: true,
  selfDefending: true,
  shuffleStringArray: true,
  splitStrings: true,
  splitStringsChunkLength: 8,
  stringArray: true,
  stringArrayCallsTransform: true,
  stringArrayEncoding: ["rc4"],
  stringArrayIndexShift: true,
  stringArrayThreshold: 0.85,
  transformObjectKeys: true,
  unicodeEscapeSequence: false,
});
fs.writeFileSync(shieldOutPath, shieldObf.getObfuscatedCode(), "utf8");
fs.unlinkSync(shieldRawPath);
console.log(`Obfuscated public/tsushima-shield.js (${(fs.statSync(shieldOutPath).size / 1024).toFixed(1)} KB)`);

// 2. Bundle & harden tsushima-fx.js (keeps 60 FPS smooth while self-defending + encrypting strings)
const fxOutPath = path.join(root, "public", "tsushima-fx.js");
bundle(path.join(root, "fx", "tsushima-fx.mjs"), fxOutPath, ["console", "debugger"]);
const fxRaw = fs.readFileSync(fxOutPath, "utf8");
const fxObf = JavaScriptObfuscator.obfuscate(fxRaw, {
  compact: true,
  controlFlowFlattening: false,
  deadCodeInjection: false,
  debugProtection: false,
  disableConsoleOutput: false,
  identifierNamesGenerator: "hexadecimal",
  renameGlobals: false,
  selfDefending: true,
  stringArray: true,
  stringArrayEncoding: ["base64"],
  stringArrayRotate: true,
  stringArrayShuffle: true,
  stringArrayThreshold: 0.55,
  unicodeEscapeSequence: false,
});
fs.writeFileSync(fxOutPath, fxObf.getObfuscatedCode(), "utf8");
console.log(`Hardened public/tsushima-fx.js (${(fs.statSync(fxOutPath).size / 1024).toFixed(1)} KB)`);
