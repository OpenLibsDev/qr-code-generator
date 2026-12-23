# Changelog

## 1.1.0

- New settings backgroundImage, backgroundImageFit (cover, contain, stretch, tile) and backgroundImageOpacity put a picture under the code.
- The app in the package: its interface (`src/qr-code-generator_ui.js`, `import { init } from "@openlibsdev/qr-code-generator/ui"`), its HTML template (`src/qr-code-generator_tpl.html`), styles and texts in 29 languages, a demo page (`demo/index.html`) and types (`ui.d.ts`). `init({ template })` takes a template of your own. The app is built on [`@openlibsdev/app-kit`](https://github.com/OpenLibsDev/app-kit).
- Release notes: https://openlibs.dev/en/blog/qr-code-generator-library-1-1-0/

## 1.0.1

- No changes in the library code: the version number follows the app on openlibs.dev, whose 1.0.1 shows the app's own name in the Journal window.

## 1.0.0

First release as a separate package (ES module) on npm and GitHub.

Documentation: https://openlibs.dev/en/lib/qr-code-generator/
