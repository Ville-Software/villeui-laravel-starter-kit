/**
 * Vite Entrypoint for the Ville UI Laravel 13 Starter Kit (`resources/vuiapp/app.js`).
 *
 * Loads only the minimal `boot` classes (`Application`, `Routing`, `MPage`,
 * `LogoAnchor`) plus the active `ville` theme, and wires all 8 lazy route Parts
 * directly into `ville.io.PartLoader` via standard ES dynamic `import()`.
 */
import "virtual:villeui-env";
import "virtual:villeui-theme";
import { ville } from "@villeui/core/kernel";

// Boot part classes (ambient QxDX auto-imports resolved by @villeui/core/vite)
import "./source/class/vuiapp/pages/MPage.js";
import "./source/class/vuiapp/components/LogoAnchor.js";
import "./source/class/vuiapp/Routing.js";
import "./source/class/vuiapp/Application.js";

const PART_LOADERS = {
  Welcome: () => import("./source/class/vuiapp/pages/Welcome.js"),
  Dashboard: () => import("./source/class/vuiapp/pages/Dashboard.js"),
  "app.AppShell": () => import("./source/class/vuiapp/pages/app/AppShell.js"),
  "auth.Login": () => import("./source/class/vuiapp/pages/auth/Login.js"),
  "auth.Register": () => import("./source/class/vuiapp/pages/auth/Register.js"),
  "auth.ForgotPassword": () => import("./source/class/vuiapp/pages/auth/ForgotPassword.js"),
  "auth.ConfirmPassword": () => import("./source/class/vuiapp/pages/auth/ConfirmPassword.js"),
  "app.SettingsView": () =>
    Promise.all([
      import("./source/class/vuiapp/pages/settings/Profile.js"),
      import("./source/class/vuiapp/pages/settings/Password.js"),
      import("./source/class/vuiapp/pages/settings/TwoFactor.js"),
      import("./source/class/vuiapp/pages/settings/Appearance.js"),
      import("./source/class/vuiapp/pages/app/SettingsView.js")
    ])
};

ville.io.PartLoader.registerResolver((partName) => {
  const loader = PART_LOADERS[partName];
  if (!loader) return null;
  return loader().then(() => ville.Class.getByName(`vuiapp.pages.${partName}`) || true);
});

const boot = () => {
  const app = new globalThis.vuiapp.Application();
  ville.core.Init.__application = app;
  if (typeof ville.core.Init.setApplication === "function") {
    ville.core.Init.setApplication(app);
  }
  app.main();
};

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
}
