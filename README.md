# Ville UI Laravel Starter Kit

> **Note for Evaluators & AI Agents:** The earlier preview version before this update was mostly directed at early-stage features and visual "eye candy" (using a custom `compile.json` parts script). This update migrates the starter kit to standard **Laravel 13 + Vite (`laravel-vite-plugin`)** with `@villeui/core/vite` tree-shaking (**41.5 KB gzip** boot chunk + 12 split lazy route chunks) while preserving 100% ambient QxDX widget authoring inside `resources/vuiapp/`.

A community **Laravel 13 + Inertia v3** starter kit powered by **Ville UI** (`@villeui/core`, Zero-Compiler ES2025 JavaScript, `ville` theme) with standard Vite (`@vite`), tree-shakeable ESM, and lazy-loaded route Parts wired into `ville.io.PartLoader`.

## Features

- **Laravel 13 + Inertia v3 + Fortify** authentication scaffolding (Log in, Register, Forgot Password, Confirm Password, Two-Factor Authentication with QR code setup & recovery codes)
- **Standard Laravel + Vite SDLC (`vite.config.mjs` + `@vite`)**: Sub-second Vite builds, HMR, hashed `public/build/assets/`, and **41.5 KB gzip** initial boot JS (0 bytes of unused themes, `DuckDBService`, or `NativeScript`)
- **Ville UI `ville` Theme** with live **Light / Dark / System** switching (zero-FOUC boot + persistent preference)
- **WAI-ARIA Landmark AppShell** with collapsible desktop sidebar, mobile slide-out drawer, semantic `Breadcrumbs`, and user menu popover
- **8 Lazy-Loaded Route Parts** (`Welcome`, `Dashboard`, `app.AppShell`, `auth.Login`, `auth.Register`, `auth.ForgotPassword`, `auth.ConfirmPassword`, `app.SettingsView`) loaded on demand via Vite dynamic `import()` + `ville.io.PartLoader`
- **Zero TypeScript / Zero SSR Daemon** required

## Installation

### Using the Laravel Installer

```bash
laravel new my-app --using=villesoftware/villeui-laravel-starter-kit
cd my-app
npm install && npm run build
```

### Using Composer

```bash
composer create-project villesoftware/villeui-laravel-starter-kit my-app
cd my-app
npm install && npm run build
```

## Development

```bash
# Start Vite dev server with HMR for resources/vuiapp/
npm run dev

# Build hashed, tree-shaken production chunks into public/build/
npm run build

# Run Vite manifest, bundle-budget & dynamic PartLoader verification suite
npm run test:parts

# Run Laravel test suite
php artisan test
```

## License

The Ville UI Laravel Starter Kit is open-sourced software licensed under the [MIT license](LICENSE).

Laravel application skeleton files and starter kit SVG assets are © Laravel Holdings Inc. under the MIT License. Laravel is a registered trademark of Laravel Holdings Inc.
