import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import villeui from "@villeui/core/vite";

export default defineConfig({
  plugins: [
    laravel({
      input: ["resources/vuiapp/app.js"],
      refresh: true
    }),
    villeui({
      theme: "ville",
      classRoots: ["resources/vuiapp/source/class"],
      compatQx7Super: true,
      environment: {
        "qx.nativeScrollBars": true,
        "qx.dyntheme": false,
        "qx.dynlocale": false,
        "qx.Promise.useNativePromise": true,
        "ville.cssLayout": true,
        "ville.cssEngine": "ville",
        "ville.appType": "web",
        "ville.ssg": false,
        "ville.kernel.qxAliases": true,
        "inertia.rootView": "app",
        "vuiapp.pages.app": [["Dashboard", "/dashboard"]],
        "vuiapp.pages.settings": [
          ["settings.Profile", "/settings/profile"],
          ["settings.Password", "/settings/password"],
          ["settings.TwoFactor", "/settings/two-factor"],
          ["settings.Appearance", "/settings/appearance"]
        ]
      },
      // Lazy route pages stay out of the boot chunk and load via dynamic import() in app.js
      excludeClasses: [
        "vuiapp.pages.Welcome",
        "vuiapp.pages.Dashboard",
        "vuiapp.pages.app.AppShell",
        "vuiapp.pages.auth.Login",
        "vuiapp.pages.auth.Register",
        "vuiapp.pages.auth.ForgotPassword",
        "vuiapp.pages.auth.ConfirmPassword",
        "vuiapp.pages.app.SettingsView",
        "vuiapp.pages.settings.Appearance",
        "vuiapp.pages.settings.Password",
        "vuiapp.pages.settings.Profile",
        "vuiapp.pages.settings.TwoFactor"
      ]
    })
  ]
});
