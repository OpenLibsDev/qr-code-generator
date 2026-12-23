// Type definitions for @openlibsdev/qr-code-generator 1.1.0: the library (src/qr-code-generator.js).
// Made from the library's own exports. Documentation: https://openlibs.dev/en/lib/qr-code-generator/

/** Styled QR codes: dot and corner shapes, colors and gradients, a logo in the middle, frames with a caption. Export to PNG, JPEG, WebP and SVG. Built on qr-code-styling. */
declare const QrCodeGenerator: {
  /** Name, version and release date of the library: {name, version, created}. */
  readonly APP: { readonly name: string; readonly version: string; readonly created?: string; readonly [key: string]: any };
  /** Default settings. */
  readonly DEFAULTS: Record<string, any>;
  /** Allowed values: dot and corner shapes, error correction levels and others. */
  readonly LISTS: Record<string, any>;
  /** Ready styles. */
  readonly PRESETS: Record<string, any>;
  /** The qr-code-styling class itself, for features not covered by this library. */
  readonly QRCodeStyling: new (...args: any[]) => any;
  /** Applies a ready style. */
  readonly applyPreset: (state?: any, name?: any) => any;
  /** The background picture (backgroundImage, backgroundImageFit, backgroundImageOpacity) as a qr-code-styling extension for an SVG code; create() and toBlob() add it themselves. */
  readonly backgroundImageExtension: (state?: any) => any;
  /** The code’s background as an ImageForge.Background description: none, a color, a gradient or a picture. */
  readonly backgroundOf: (state?: any) => any;
  /** Creates a QR code (a QRCodeStyling instance) from the settings; show it with append(element). */
  readonly create: (state?: any, override?: any) => any;
  /** Finds a named color by its name in the given language ("dark blue" → #00008b). */
  readonly findNamedColor: (text?: any, lang?: any) => Promise<any>;
  /** The frame with a caption around an SVG code, as a qr-code-styling extension (pass it to applyExtension). */
  readonly frameExtension: (state?: any) => any;
  /** Options object of qr-code-styling → settings. */
  readonly fromOptions: (o?: any) => any;
  /** Lists the named colors with their names in the given language. */
  readonly listNamedColors: (lang?: any) => Promise<any>;
  /** MIME type of a file extension (png, jpeg, webp, svg). */
  readonly mimeFor: (ext?: any) => any;
  /** Labels of the color field in the given language (the texts of the color picker), English for a missing language. */
  readonly namedColorTexts: (lang?: any) => Promise<any>;
  /** Makes full settings from a partial object. */
  readonly normalize: (input?: any) => any;
  /** QR code as a file: png, jpeg, webp or svg. */
  readonly toBlob: (state?: any, extension?: any) => Promise<any>;
  /** Settings → the options object of qr-code-styling. */
  readonly toOptions: (state?: any) => any;
  /** Settings with the given background (an ImageForge.Background description: none, a color, a gradient or a picture). */
  readonly withBackground: (state?: any, bg?: any) => any;
};
export default QrCodeGenerator;

export declare const APP: typeof QrCodeGenerator["APP"];
export declare const DEFAULTS: typeof QrCodeGenerator["DEFAULTS"];
export declare const LISTS: typeof QrCodeGenerator["LISTS"];
export declare const PRESETS: typeof QrCodeGenerator["PRESETS"];
export declare const QRCodeStyling: typeof QrCodeGenerator["QRCodeStyling"];
export declare const applyPreset: typeof QrCodeGenerator["applyPreset"];
export declare const backgroundImageExtension: typeof QrCodeGenerator["backgroundImageExtension"];
export declare const backgroundOf: typeof QrCodeGenerator["backgroundOf"];
export declare const create: typeof QrCodeGenerator["create"];
export declare const findNamedColor: typeof QrCodeGenerator["findNamedColor"];
export declare const frameExtension: typeof QrCodeGenerator["frameExtension"];
export declare const fromOptions: typeof QrCodeGenerator["fromOptions"];
export declare const listNamedColors: typeof QrCodeGenerator["listNamedColors"];
export declare const mimeFor: typeof QrCodeGenerator["mimeFor"];
export declare const namedColorTexts: typeof QrCodeGenerator["namedColorTexts"];
export declare const normalize: typeof QrCodeGenerator["normalize"];
export declare const toBlob: typeof QrCodeGenerator["toBlob"];
export declare const toOptions: typeof QrCodeGenerator["toOptions"];
export declare const withBackground: typeof QrCodeGenerator["withBackground"];
