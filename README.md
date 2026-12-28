# QR code generator

[![npm](https://img.shields.io/npm/v/@openlibsdev/qr-code-generator?label=npm&color=0d6efd)](https://www.npmjs.com/package/@openlibsdev/qr-code-generator) [![CI](https://github.com/OpenLibsDev/qr-code-generator/actions/workflows/ci.yml/badge.svg)](https://github.com/OpenLibsDev/qr-code-generator/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-198754)](https://github.com/OpenLibsDev/qr-code-generator/blob/main/LICENSE) [![Texts in 29 languages](https://img.shields.io/badge/texts-29_languages-6f42c1)](https://openlibs.dev/en/lib/qr-code-generator/)

**Styled QR codes: dot and corner shapes, colors and gradients, a logo in the middle, frames with a caption. Export to PNG, JPEG, WebP and SVG. Built on qr-code-styling.**

[Live app](https://openlibs.dev/en/app/qr-code-generator/) · [Documentation](https://openlibs.dev/en/lib/qr-code-generator/) · [Demo page](demo/index.html) · [npm](https://www.npmjs.com/package/@openlibsdev/qr-code-generator) · [All OpenLibs libraries](https://openlibs.dev/en/lib/)

<a href="https://openlibs.dev/en/app/qr-code-generator/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/OpenLibsDev/qr-code-generator/main/.github/screenshots/dark.png">
    <img src="https://raw.githubusercontent.com/OpenLibsDev/qr-code-generator/main/.github/screenshots/light.png" alt="QR code generator: the app" width="880">
  </picture>
</a>

`@openlibsdev/qr-code-generator` is the code of the free [QR code generator](https://openlibs.dev/en/app/qr-code-generator/) app on OpenLibs, in two parts:

- **the library** — `import QrCodeGenerator from "@openlibsdev/qr-code-generator"`: an ES module with no interface and no texts, for your own UI;
- **the app** — `import { init } from "@openlibsdev/qr-code-generator/ui"`: the same app as on openlibs.dev, with its HTML template, styles, texts in 29 languages and a light and a dark theme, built on [App-Kit](https://github.com/OpenLibsDev/app-kit).

It runs in the browser: files are processed on the device and are not uploaded anywhere. Free, no sign-up.

**Documentation in 29 languages:** [العربية](https://openlibs.dev/ar/lib/qr-code-generator/) · [བོད་ཡིག](https://openlibs.dev/bo/lib/qr-code-generator/) · [Català](https://openlibs.dev/ca/lib/qr-code-generator/) · [Čeština](https://openlibs.dev/cs/lib/qr-code-generator/) · [Deutsch](https://openlibs.dev/de/lib/qr-code-generator/) · [English](https://openlibs.dev/en/lib/qr-code-generator/) · [Español](https://openlibs.dev/es/lib/qr-code-generator/) · [Euskara](https://openlibs.dev/eu/lib/qr-code-generator/) · [فارسی](https://openlibs.dev/fa/lib/qr-code-generator/) · [Français](https://openlibs.dev/fr/lib/qr-code-generator/) · [עברית](https://openlibs.dev/he/lib/qr-code-generator/) · [हिन्दी](https://openlibs.dev/hi/lib/qr-code-generator/) · [Hrvatski](https://openlibs.dev/hr/lib/qr-code-generator/) · [Magyar](https://openlibs.dev/hu/lib/qr-code-generator/) · [Bahasa Indonesia](https://openlibs.dev/id/lib/qr-code-generator/) · [Íslenska](https://openlibs.dev/is/lib/qr-code-generator/) · [Italiano](https://openlibs.dev/it/lib/qr-code-generator/) · [日本語](https://openlibs.dev/ja/lib/qr-code-generator/) · [한국어](https://openlibs.dev/ko/lib/qr-code-generator/) · [Polski](https://openlibs.dev/pl/lib/qr-code-generator/) · [Português](https://openlibs.dev/pt/lib/qr-code-generator/) · [Português (Brasil)](https://openlibs.dev/pt-BR/lib/qr-code-generator/) · [Română](https://openlibs.dev/ro/lib/qr-code-generator/) · [Русский](https://openlibs.dev/ru/lib/qr-code-generator/) · [Shqip](https://openlibs.dev/sq/lib/qr-code-generator/) · [Türkçe](https://openlibs.dev/tr/lib/qr-code-generator/) · [Українська](https://openlibs.dev/uk/lib/qr-code-generator/) · [简体中文](https://openlibs.dev/zh-Hans/lib/qr-code-generator/) · [繁體中文](https://openlibs.dev/zh-Hant/lib/qr-code-generator/)

## Install

```sh
npm install @openlibsdev/qr-code-generator
```

The app also needs `@openlibsdev/app-kit` and `bootstrap`:

```sh
npm install @openlibsdev/app-kit bootstrap
```

Or install nothing: the import maps below load everything from jsDelivr.

## The library

```js
import QrCodeGenerator from "@openlibsdev/qr-code-generator";

const state = QrCodeGenerator.normalize({ data: "https://openlibs.dev", dotsColor: "#0d6efd" });
const qr = QrCodeGenerator.create(state);        // a QRCodeStyling instance
qr.append(document.body);
const blob = await QrCodeGenerator.toBlob(state, "svg");
```

Without a build step:

```html
<script type="module">
  import QrCodeGenerator from "https://cdn.jsdelivr.net/npm/@openlibsdev/qr-code-generator@1.1.0/+esm";
</script>
```

### Files loaded at run time

Some files are loaded only when they are needed (`@imagemagick/magick-wasm`, `@imagemagick/magick-wasm/magick.wasm`, `dejavu-fonts/`, `google-fonts/`, `imagetracerjs`, `jspdf`). The library finds them through the page's import map, so add these entries (or point them at your own copies):

```html
<script type="importmap">
{
  "imports": {
    "@imagemagick/magick-wasm": "https://cdn.jsdelivr.net/npm/@imagemagick/magick-wasm@0.0.35/dist/index.js",
    "@imagemagick/magick-wasm/magick.wasm": "https://cdn.jsdelivr.net/npm/@imagemagick/magick-wasm@0.0.35/dist/magick.wasm",
    "dejavu-fonts/": "https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@2.37.3/ttf/",
    "google-fonts/": "https://fonts.googleapis.com/",
    "imagetracerjs": "https://cdn.jsdelivr.net/npm/imagetracerjs@1.2.6/+esm",
    "jspdf": "https://cdn.jsdelivr.net/npm/jspdf@4.2.1/+esm"
  }
}
</script>
```

### API

- `QrCodeGenerator.APP` — Name, version and release date of the library: {name, version, created}.
- `QrCodeGenerator.DEFAULTS` — Default settings.
- `QrCodeGenerator.LISTS` — Allowed values: dot and corner shapes, error correction levels and others.
- `QrCodeGenerator.PRESETS` — Ready styles.
- `QrCodeGenerator.QRCodeStyling` — The qr-code-styling class itself, for features not covered by this library.
- `QrCodeGenerator.applyPreset(state, name)` — Applies a ready style.
- `QrCodeGenerator.backgroundImageExtension(state)` — The background picture (backgroundImage, backgroundImageFit, backgroundImageOpacity) as a qr-code-styling extension for an SVG code; create() and toBlob() add it themselves.
- `QrCodeGenerator.backgroundOf(state)` — The code’s background as an ImageForge.Background description: none, a color, a gradient or a picture.
- `QrCodeGenerator.create(state, override)` — Creates a QR code (a QRCodeStyling instance) from the settings; show it with append(element).
- `QrCodeGenerator.findNamedColor(text, lang)` — Finds a named color by its name in the given language ("dark blue" → #00008b).
- `QrCodeGenerator.frameExtension(state)` — The frame with a caption around an SVG code, as a qr-code-styling extension (pass it to applyExtension).
- `QrCodeGenerator.fromOptions(o)` — Options object of qr-code-styling → settings.
- `QrCodeGenerator.listNamedColors(lang)` — Lists the named colors with their names in the given language.
- `QrCodeGenerator.mimeFor(ext)` — MIME type of a file extension (png, jpeg, webp, svg).
- `QrCodeGenerator.namedColorTexts(lang)` — Labels of the color field in the given language (the texts of the color picker), English for a missing language.
- `QrCodeGenerator.normalize(input)` — Makes full settings from a partial object.
- `QrCodeGenerator.toBlob(state, extension)` — QR code as a file: png, jpeg, webp or svg.
- `QrCodeGenerator.toOptions(state)` — Settings → the options object of qr-code-styling.
- `QrCodeGenerator.withBackground(state, bg)` — Settings with the given background (an ImageForge.Background description: none, a color, a gradient or a picture).

The full reference, in 29 languages: https://openlibs.dev/en/lib/qr-code-generator/ · TypeScript types: `index.d.ts`.

## React, Vue and Svelte

Ready components, one file each: they draw when they mount, follow new props and clean up when they unmount.

- React 18 and 19: [`examples/react/QrCode.jsx`](https://github.com/OpenLibsDev/qr-code-generator/blob/main/examples/react/QrCode.jsx)
- Vue 3 (`<script setup>`): [`examples/vue/QrCode.vue`](https://github.com/OpenLibsDev/qr-code-generator/blob/main/examples/vue/QrCode.vue)
- Svelte 5 (runes): [`examples/svelte/QrCode.svelte`](https://github.com/OpenLibsDev/qr-code-generator/blob/main/examples/svelte/QrCode.svelte)

Install the library with npm, and give the page the import map of the files it loads at run time (above). With server rendering (Next.js, Nuxt, SvelteKit), show the component only in the browser. On the [documentation page](https://openlibs.dev/en/lib/qr-code-generator/#usage) each one opens as a ready Vite project on StackBlitz.

## The app

The whole app in a page of yours: Bootstrap 5.3 for the look, an import map for the modules, an element where the app goes.

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>QR code generator</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
  <script type="importmap">
  {
    "imports": {
      "@openlibsdev/qr-code-generator": "https://cdn.jsdelivr.net/npm/@openlibsdev/qr-code-generator@1.1.0/src/qr-code-generator.js",
      "@openlibsdev/qr-code-generator/ui": "https://cdn.jsdelivr.net/npm/@openlibsdev/qr-code-generator@1.1.0/src/qr-code-generator_ui.js",
      "@openlibsdev/qr-code-generator/": "https://cdn.jsdelivr.net/npm/@openlibsdev/qr-code-generator@1.1.0/",
      "@openlibsdev/image-forge": "https://cdn.jsdelivr.net/npm/@openlibsdev/image-forge@1.1.0/src/image-forge.js",
      "@openlibsdev/image-forge/ui": "https://cdn.jsdelivr.net/npm/@openlibsdev/image-forge@1.1.0/src/image-forge_ui.js",
      "@openlibsdev/image-forge/": "https://cdn.jsdelivr.net/npm/@openlibsdev/image-forge@1.1.0/",
      "@openlibsdev/app-kit": "https://cdn.jsdelivr.net/npm/@openlibsdev/app-kit@1.0.0/src/app-kit/app-kit.js",
      "@openlibsdev/app-kit/shared/": "https://cdn.jsdelivr.net/npm/@openlibsdev/app-kit@1.0.0/src/shared/",
      "@openlibsdev/font-forge": "https://cdn.jsdelivr.net/npm/@openlibsdev/font-forge@1.1.0/src/font-forge.js",
      "@openlibsdev/font-forge/ui": "https://cdn.jsdelivr.net/npm/@openlibsdev/font-forge@1.1.0/src/font-forge_ui.js",
      "@openlibsdev/font-forge/": "https://cdn.jsdelivr.net/npm/@openlibsdev/font-forge@1.1.0/",
      "@openlibsdev/text-to-speech": "https://cdn.jsdelivr.net/npm/@openlibsdev/text-to-speech@1.0.0/src/text-to-speech.js",
      "@openlibsdev/text-to-speech/ui": "https://cdn.jsdelivr.net/npm/@openlibsdev/text-to-speech@1.0.0/src/text-to-speech_ui.js",
      "@openlibsdev/text-to-speech/": "https://cdn.jsdelivr.net/npm/@openlibsdev/text-to-speech@1.0.0/",
      "@imagemagick/magick-wasm": "https://cdn.jsdelivr.net/npm/@imagemagick/magick-wasm@0.0.35/dist/index.js",
      "@imagemagick/magick-wasm/magick.wasm": "https://cdn.jsdelivr.net/npm/@imagemagick/magick-wasm@0.0.35/dist/magick.wasm",
      "@popperjs/core": "https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/+esm",
      "@simonwep/pickr": "https://cdn.jsdelivr.net/npm/@simonwep/pickr@1.10.2/dist/pickr.min.mjs",
      "@simonwep/pickr/dist/themes/classic.min.css": "https://cdn.jsdelivr.net/npm/@simonwep/pickr@1.10.2/dist/themes/classic.min.css",
      "bootstrap": "https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.esm.min.js",
      "dejavu-fonts/": "https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@2.37.3/ttf/",
      "google-fonts/": "https://fonts.googleapis.com/",
      "harfbuzzjs": "https://cdn.jsdelivr.net/npm/harfbuzzjs@1.6.4/dist/index.mjs",
      "imagetracerjs": "https://cdn.jsdelivr.net/npm/imagetracerjs@1.2.6/+esm",
      "jspdf": "https://cdn.jsdelivr.net/npm/jspdf@4.2.1/+esm",
      "qr-code-styling": "https://cdn.jsdelivr.net/npm/qr-code-styling@1.9.2/+esm"
    }
  }
  </script>
</head>
<body>
  <main class="container py-3">
    <div data-ol-mount></div>
  </main>
  <script type="module">
    import { init } from "@openlibsdev/qr-code-generator/ui";
    const app = await init({ lang: "en" });
  </script>
</body>
</html>
```

`init(options)` builds the app and resolves with it (`App` in `ui.d.ts`):

- `lang` — the language of its texts, one of the 29 below; `"en"` by default;
- `mount` — where it goes: an element or a CSS selector; by default the element with `data-ol-mount`, else the end of `<body>`;
- `template` — the address of your own template (see below).

The running app: `app.setLang("de")`, `app.log("ok", "Done")`, `app.project()` (the project as an object), `app.exportProject()`, `app.openProject(data)`, `app.t(key)` …

### Language and theme

The texts come in 29 languages: `ar`, `bo`, `ca`, `cs`, `de`, `en`, `es`, `eu`, `fa`, `fr`, `he`, `hi`, `hr`, `hu`, `id`, `is`, `it`, `ja`, `ko`, `pl`, `pt`, `pt-BR`, `ro`, `ru`, `sq`, `tr`, `uk`, `zh-Hans`, `zh-Hant`. Switch without a reload with `app.setLang(code)` or with the event the OpenLibs apps listen to:

```js
document.dispatchEvent(new CustomEvent("app:lang", { detail: { code: "de" } }));
```

The app sets `<html lang dir>`: Arabic, Hebrew and Persian go right to left.

The light or dark look is Bootstrap's `data-bs-theme` on `<html>`. After you switch it, tell the app, so that what it draws itself (canvases, previews) follows:

```js
document.documentElement.setAttribute("data-bs-theme", "dark");
document.dispatchEvent(new CustomEvent("app:theme", { detail: { mode: "dark", dark: true } }));
```

### The template

The app's markup is `src/qr-code-generator_tpl.html`: blocks (`<template data-block="name">`) that go into App-Kit's frame — the title bar, the toolbar, the "Settings" and "Result" cards, the windows. Its texts are keys (`data-i18n="key"`), filled from `src/locales/<lang>.json`.

- **One block of your own**: put `<template data-block="name">…</template>` into your page; the app takes it instead of its own.
- **A template of your own**: copy `src/qr-code-generator_tpl.html`, change it, and pass its address: `init({ template: "/my/qr-code-generator_tpl.html" })`.
- **Only some blocks**: a template that builds on this one gives only the blocks it changes: `<template data-extends="@openlibsdev/qr-code-generator/src/qr-code-generator_tpl.html"></template>` and then its blocks (the address is found through the import map).

Keep the `id` and `data-*` attributes the code uses; the classes and the layout are yours. The common styles are `src/shared/layout.css` of App-Kit (linked by the app when the page does not), its own are in `src/qr-code-generator.css`.

### Working offline

The toolbar gets an **Offline** button: it keeps the app and everything it needs on the device, so the app opens and works without the network. It needs one file on your site, App-Kit's service worker: copy `src/app-kit/offline-worker.js` of `@openlibsdev/app-kit` next to your page as `sw.js` and register it there:

```html
<script>
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js");
</script>
```

Without it there is no button, so a page never shows one that cannot work. The worker serves only the files the button kept (your site's files from the network first, so an update is never mixed with old code; the kept copy only without the network); every other request of your site goes to the network as before. The button's texts come in the 29 languages.

### Demo

`demo/index.html` is a page with the app, a light / dark switch and a language menu. Serve the package folder and open it:

```sh
npx serve .
# then http://localhost:3000/demo/
```

It loads the package's own files from `../src/` and the rest from jsDelivr. Its `sw.js` is App-Kit's worker: the Offline button works there too.

## Dependencies

| Package | Version | License |
|---|---|---|
| [@imagemagick/magick-wasm](https://github.com/dlemstra/magick-wasm) | 0.0.35 | Apache-2.0 |
| [@popperjs/core](https://github.com/floating-ui/floating-ui) | 2.11.8 | MIT |
| [@simonwep/pickr](https://github.com/simonwep/pickr#readme) | 1.10.2 | MIT |
| [bootstrap](https://getbootstrap.com/) | 5.3.9 | MIT |
| [bootstrap-icons](https://icons.getbootstrap.com/) | 1.11.3 | MIT |
| [dejavu-fonts-ttf](https://dejavu-fonts.github.io/) | 2.37.3 | Bitstream-Vera |
| [Google Fonts](https://fonts.google.com/) |  | OFL-1.1 (each font its own) |
| [harfbuzzjs](https://harfbuzz.github.io/harfbuzzjs) | 1.6.4 | MIT |
| [imagetracerjs](https://github.com/jankovicsandras/imagetracerjs#readme) | 1.2.6 | Unlicense |
| [jspdf](https://github.com/parallax/jsPDF) | 4.2.1 | MIT |
| [qr-code-styling](https://qr-code-styling.com) | 1.9.2 | MIT |

Each is loaded from its own address (jsDelivr, esm.sh, unpkg or the import map you give); this package holds none of their files.

## Contributing

Bug reports, ideas and better translations are welcome: see [CONTRIBUTING.md](https://github.com/OpenLibsDev/qr-code-generator/blob/main/CONTRIBUTING.md). A security problem: please report it privately, as [SECURITY.md](https://github.com/OpenLibsDev/qr-code-generator/blob/main/SECURITY.md) says.

## License

MIT © 2026 OpenLibs team · [openlibs.dev](https://openlibs.dev)
