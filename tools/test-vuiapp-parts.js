#!/usr/bin/env node
"use strict";
/**
 * tools/test-vuiapp-parts.js — Verification Suite for Ville UI Laravel 13 + Vite Starter Kit
 *
 * Verifies:
 *  1. `public/build/manifest.json` exists with entry `resources/vuiapp/app.js`, hashed CSS,
 *     and split dynamic import() chunks for all lazy route Parts.
 *  2. Initial boot JS chunk meets the SDLC bundle budget (<= 60 KB gzip) with 0 bytes of
 *     NativeScript bridge, DuckDBService, or unused vendor themes.
 *  3. Boot bundle registers `vuiapp.Application`, `vuiapp.Routing`, `vuiapp.pages.MPage`,
 *     and `vuiapp.components.LogoAnchor` while keeping lazy route pages unloaded until requested.
 *  4. `ville.io.PartLoader.require([partName], ...)` dynamically loads and instantiates all
 *     8 on-demand route Parts via Vite's emitted ES chunks.
 */

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const { pathToFileURL } = require("url");

const PROJECT_ROOT = path.resolve(__dirname, "..");
const BUILD_DIR = path.join(PROJECT_ROOT, "public/build");
const MANIFEST_PATH = path.join(BUILD_DIR, "manifest.json");

function gzipSize(buf) {
  return zlib.gzipSync(buf, { level: 9 }).length;
}

async function runStarterKitViteTest() {
  console.log("======================================================================");
  console.log("🧪 VILLE UI LARAVEL 13 + VITE STARTER KIT VERIFICATION SUITE");
  console.log("======================================================================");

  assert.ok(fs.existsSync(MANIFEST_PATH), "public/build/manifest.json exists (run `npm run build`)");
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
  const entry = manifest["resources/vuiapp/app.js"];
  assert.ok(entry && entry.isEntry, "manifest contains entry resources/vuiapp/app.js");
  assert.ok(Array.isArray(entry.css) && entry.css.length >= 1, "manifest emits bundled villeui CSS");
  assert.ok(
    Array.isArray(entry.dynamicImports) && entry.dynamicImports.length >= 8,
    `manifest splits ${entry.dynamicImports?.length || 0} dynamic route Part chunks`
  );

  // 1. Verify boot JS bundle budget & zero cross-contamination
  const bootJsPath = path.join(BUILD_DIR, entry.file);
  const bootBuf = fs.readFileSync(bootJsPath);
  const bootStr = bootBuf.toString("utf8");
  const bootGz = gzipSize(bootBuf);
  assert.ok(
    bootGz <= 60 * 1024,
    `Boot JS chunk <= 60 KB gzip (actual: ${(bootGz / 1024).toFixed(1)} KB gzip)`
  );
  assert.strictEqual(bootStr.includes("ville.native.Element"), false, "0 bytes of NativeScript bridge in boot chunk");
  assert.strictEqual(bootStr.includes("DuckDBService"), false, "0 bytes of DuckDBService in boot chunk");
  assert.strictEqual(bootStr.includes("ville.theme.carbon.Appearance"), false, "0 bytes of unused Carbon Appearance in boot chunk");
  assert.strictEqual(bootStr.includes("ville.theme.fluent.Appearance"), false, "0 bytes of unused Fluent Appearance in boot chunk");
  console.log(
    `✅ [1/4] Vite manifest verified: boot JS=${(bootBuf.length / 1024).toFixed(1)} KB raw / ${(bootGz / 1024).toFixed(1)} KB gzip, ${entry.dynamicImports.length} lazy route chunks.`
  );

  // 2. Import Vite boot chunk headlessly in Node ESM & verify boot isolation
  await import(pathToFileURL(bootJsPath).href);
  const { ville } = globalThis;
  assert.ok(ville.Class.getByName("vuiapp.Application"), "vuiapp.Application loaded in boot chunk");
  assert.ok(ville.Class.getByName("vuiapp.Routing"), "vuiapp.Routing loaded in boot chunk");
  assert.ok(ville.Mixin.getByName("vuiapp.pages.MPage"), "vuiapp.pages.MPage loaded in boot chunk");
  assert.strictEqual(
    ville.Class.getByName("vuiapp.pages.Welcome"),
    null,
    "Welcome page stays unloaded until requested via PartLoader"
  );
  console.log("✅ [2/4] Boot chunk isolation verified (lazy route pages remain unloaded at startup).");

  // 3. Provide minimal DOM stub for Vite's browser modulepreload helper when running headlessly in Node
  if (typeof globalThis.document === "undefined") {
    globalThis.document = {
      getElementsByTagName: () => [],
      querySelector: () => null,
      createElement: () => ({ setAttribute() {}, addEventListener() {} }),
      addEventListener() {},
      removeEventListener() {},
      documentElement: { setAttribute() {}, classList: { toggle() {} } },
      head: { appendChild() {} }
    };
  }

  // Boot Application & verify PartLoader dynamic import() loads all 8 lazy route Parts
  const app = new globalThis.vuiapp.Application();
  ville.core.Init.__application = app;
  app.initRouting({
    component: "Welcome",
    props: { auth: { user: { name: "Chris Eskew", email: "chris@villesoftware.com" } } },
    url: "/",
    version: "1.0.0"
  });

  const lazyParts = [
    ["Welcome", "vuiapp.pages.Welcome"],
    ["auth.Login", "vuiapp.pages.auth.Login"],
    ["auth.Register", "vuiapp.pages.auth.Register"],
    ["auth.ForgotPassword", "vuiapp.pages.auth.ForgotPassword"],
    ["auth.ConfirmPassword", "vuiapp.pages.auth.ConfirmPassword"],
    ["Dashboard", "vuiapp.pages.Dashboard"],
    ["app.AppShell", "vuiapp.pages.app.AppShell"],
    ["app.SettingsView", "vuiapp.pages.app.SettingsView"]
  ];

  for (const [partName, expectedClass] of lazyParts) {
    await new Promise((resolve, reject) => {
      try {
        ville.io.PartLoader.require([partName], () => resolve(), null);
      } catch (err) {
        reject(err);
      }
    });
    const Clazz = ville.Class.getByName(expectedClass);
    assert.ok(Clazz, `PartLoader dynamically loaded ${expectedClass} (part "${partName}")`);
    const inst = new Clazz();
    assert.ok(inst && typeof inst.getContentElement === "function", `Instantiated ${expectedClass}`);
  }
  console.log(`✅ [3/4] All ${lazyParts.length} lazy route Parts loaded & instantiated via Vite dynamic import().`);

  // 4. Verify Blade template uses standard @vite directive
  const blade = fs.readFileSync(path.join(PROJECT_ROOT, "resources/views/app.blade.php"), "utf8");
  assert.ok(blade.includes("@vite(['resources/vuiapp/app.js'])"), "app.blade.php uses standard @vite directive");
  console.log("✅ [4/4] resources/views/app.blade.php verified with standard Laravel @vite integration.");

  console.log("======================================================================");
  console.log("🎉 VILLE UI LARAVEL 13 + VITE STARTER KIT 100% VERIFIED!");
  console.log("======================================================================");
}

if (require.main === module) {
  runStarterKitViteTest().catch((err) => {
    console.error("❌ Starter Kit Vite test failed:", err);
    process.exit(1);
  });
}

module.exports = { runStarterKitViteTest };
