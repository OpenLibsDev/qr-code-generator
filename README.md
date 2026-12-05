# QrCodeGenerator

**Styled QR codes: dot and corner shapes, colors and gradients, a logo in the middle, frames with a caption. Export to PNG, JPEG, WebP and SVG. Built on qr-code-styling.**

[Live demo](https://openlibs.dev/en/app/qr-code-generator/) · [Documentation](https://openlibs.dev/en/lib/qr-code-generator/) · [npm](https://www.npmjs.com/package/@openlibsdev/qr-code-generator) · [All packages of @openlibsdev](https://www.npmjs.com/org/openlibsdev) · [All OpenLibs libraries](https://openlibs.dev/en/lib/)

An ES module without a UI, the engine of the free [QR code generator app](https://openlibs.dev/en/app/qr-code-generator/) on OpenLibs. It runs in the browser; files are processed locally and are not uploaded anywhere. The library has no interface texts, so the language of your UI is up to you.

## Install

```sh
npm install @openlibsdev/qr-code-generator
```

```js
import QrCodeGenerator from "@openlibsdev/qr-code-generator";
```

Or straight in a page, without a build step (jsDelivr resolves the dependencies):

```html
<script type="module">
  import QrCodeGenerator from "https://cdn.jsdelivr.net/npm/@openlibsdev/qr-code-generator@1.0.0/+esm";
</script>
```

### Files loaded at run time

The library loads some files only when they are needed (`@imagemagick/magick-wasm/magick.wasm`, `google-fonts/`, `dejavu-fonts/`). It finds them through the page's import map, so add these entries (or point them at your own copies):

```html
<script type="importmap">
{
  "imports": {
    "@imagemagick/magick-wasm/magick.wasm": "https://cdn.jsdelivr.net/npm/@imagemagick/magick-wasm@0.0.35/dist/magick.wasm",
    "google-fonts/": "https://fonts.googleapis.com/",
    "dejavu-fonts/": "https://cdn.jsdelivr.net/npm/dejavu-fonts-ttf@2.37.3/ttf/"
  }
}
</script>
```

## Usage

```js
import QrCodeGenerator from "@openlibsdev/qr-code-generator";

const state = QrCodeGenerator.normalize({ data: "https://openlibs.dev", dotsColor: "#0d6efd" });
const qr = QrCodeGenerator.create(state);        // a QRCodeStyling instance
qr.append(document.body);
const blob = await QrCodeGenerator.toBlob(state, "svg");
```

## API

- `QrCodeGenerator.normalize(input)` — Makes full settings from a partial object.
- `QrCodeGenerator.create(state, override)` — Creates a QR code (a QRCodeStyling instance) from the settings; show it with append(element).
- `QrCodeGenerator.toBlob(state, extension)` — QR code as a file: png, jpeg, webp or svg.
- `QrCodeGenerator.toOptions(state)` — Settings → the options object of qr-code-styling.
- `QrCodeGenerator.fromOptions(o)` — Options object of qr-code-styling → settings.
- `QrCodeGenerator.applyPreset(state, name)` — Applies a ready style.
- `QrCodeGenerator.backgroundOf(state)` — The code’s background as a ImageForge.Background description: none, a color or a gradient.
- `QrCodeGenerator.withBackground(state, bg)` — Settings with the given background (a ImageForge.Background description: none, a color or a gradient).
- `QrCodeGenerator.PRESETS` — Ready styles.
- `QrCodeGenerator.DEFAULTS` — Default settings.
- `QrCodeGenerator.LISTS` — Allowed values: dot and corner shapes, error correction levels and others.
- `QrCodeGenerator.APP` — Name, version and release date of the library: {name, version, created}.
- `QrCodeGenerator.QRCodeStyling` — The qr-code-styling class itself, for features not covered by this library.
- `QrCodeGenerator.findNamedColor(text, lang)` — Finds a named color by its name in the given language ("dark blue" → #00008b).
- `QrCodeGenerator.frameExtension(state)` — The frame with a caption around an SVG code, as a qr-code-styling extension (pass it to applyExtension).
- `QrCodeGenerator.listNamedColors(lang)` — Lists the named colors with their names in the given language.
- `QrCodeGenerator.mimeFor(ext)` — MIME type of a file extension (png, jpeg, webp, svg).
- `QrCodeGenerator.namedColorTexts(lang)` — Labels of the color field in the given language (the texts of the color picker), English for a missing language.


The full reference, in 29 languages: https://openlibs.dev/en/lib/qr-code-generator/ · TypeScript types: `index.d.ts`.


## Dependencies

| Package | Version | License |
|---|---|---|

| `@openlibsdev/image-forge` | `^1.0.0` | MIT |
| `qr-code-styling` | `^1.9.2` | MIT |


Every third-party component and its license: https://openlibs.dev/en/licenses/


## Browser support

Current Chrome, Edge, Firefox and Safari (desktop and mobile). The library is an ES module and needs a browser or a bundler that resolves bare imports.


## License

MIT © OpenLibsDev. Third-party dependencies keep their own licenses (listed above).
