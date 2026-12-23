/*!
 * qr-code-generator — a standalone ES module for styled QR codes, built on
 * qr-code-styling (MIT, https://github.com/kozakdenys/qr-code-styling).
 * Logic only: no page wiring, no storage, no external URLs. The engine and
 * the named colors are bare specifiers resolved by the page's import map:
 *   "qr-code-styling"  the engine (ES module build)
 *   "image-forge"      ImageMagick's named colors for the color fields
 *
 * The settings are one flat object (see DEFAULTS): easy to bind to form
 * fields, to keep in undo history and to save as a project. Helpers turn it
 * into the engine's own options and back:
 *
 *   import QrCodeGenerator from "@openlibsdev/qr-code-generator";
 *   const state = QrCodeGenerator.normalize({ data: "https://example.com", dotsColor: "#0d6efd" });
 *   const qr = QrCodeGenerator.create(state);          // a QRCodeStyling instance
 *   qr.append(someElement);                             // show it
 *   const blob = await QrCodeGenerator.toBlob(state, "webp");   // png | jpeg | webp | svg
 *   QrCodeGenerator.toOptions(state)    // -> new QRCodeStyling(options) object (the "JSON options")
 *   QrCodeGenerator.fromOptions(json)   // -> flat state from such an object
 *   QrCodeGenerator.applyPreset(state, "classic")   // a ready style; keeps text, size and file settings
 *   QrCodeGenerator.backgroundOf(state)             // the background as an ImageForge.Background description (none/color/gradient/image)
 *   QrCodeGenerator.withBackground(state, bg)       // a state with that background (what the shared "Background" block gives)
 *
 * The centre image is part of the state: `imageUrl` (a link) or `imageData`
 * (a data: URL of an uploaded file, which wins over the link).
 * A picture as the background (1.1): backgroundColorMode "image" with `backgroundImage` (a data: URL or a link),
 * `backgroundImageFit` (cover | contain | stretch | tile) and `backgroundImageOpacity`; the picture is drawn under the
 * code in SVG, and PNG / JPEG / WebP are drawn from that SVG, so every format looks the same.
 *
 * License: MIT.
 *
 * Live demo:     https://openlibs.dev/en/app/qr-code-generator/
 * Documentation: https://openlibs.dev/en/lib/qr-code-generator/
 * Source:        https://github.com/OpenLibsDev/qr-code-generator
 */
import QRCodeStyling from "qr-code-styling";
import { listNamedColors, namedColorTexts, findNamedColor } from "@openlibsdev/image-forge";

const APP = { name: "QR-Code-Generator", version: "1.1.0", created: "2026-11-13" };

const LISTS = {
    type: ["svg", "canvas"],
    shape: ["square", "circle"],
    mode: ["Byte", "Numeric", "Alphanumeric", "Kanji"],
    errorCorrectionLevel: ["L", "M", "Q", "H"],
    dotsType: ["rounded", "dots", "classy", "classy-rounded", "square", "extra-rounded"],
    cornersSquareType: ["dot", "square", "extra-rounded", "rounded", "dots", "classy", "classy-rounded"],
    cornersDotType: ["dot", "square", "rounded", "dots", "classy", "classy-rounded", "extra-rounded"],
    gradientType: ["linear", "radial"],
    colorMode: ["single", "gradient"],
    backgroundColorMode: ["single", "gradient", "transparent", "image"],
    backgroundImageFit: ["cover", "contain", "stretch", "tile"],
    crossOrigin: ["anonymous", "use-credentials", ""],
    extension: ["png", "jpeg", "webp", "svg"],
    preset: ["openlibs", "classic", "purple", "transparent"]
};

const DEFAULTS = Object.freeze({
    data: "https://openlibs.dev/", width: 360, height: 360, margin: 12, type: "svg", shape: "square", roundSize: true,
    typeNumber: 0, mode: "Byte", errorCorrectionLevel: "Q",
    dotsType: "dots", dotsColorMode: "single", dotsColor: "#11c579", dotsGradientType: "linear", dotsGradient1: "#11c579", dotsGradient2: "#6ee7b7", dotsRotation: 0,
    cornersSquareType: "extra-rounded", cornersSquareColorMode: "single", cornersSquareColor: "#6ee7b7", cornersSquareGradientType: "linear", cornersSquareGradient1: "#6ee7b7", cornersSquareGradient2: "#ffffff", cornersSquareRotation: 0,
    cornersDotType: "dot", cornersDotColorMode: "single", cornersDotColor: "#ffffff", cornersDotGradientType: "linear", cornersDotGradient1: "#ffffff", cornersDotGradient2: "#11c579", cornersDotRotation: 0,
    backgroundColorMode: "single", backgroundColor: "#07120f", backgroundGradientType: "linear", backgroundGradient1: "#07120f", backgroundGradient2: "#123d33", backgroundRotation: 0,
    backgroundImage: "", backgroundImageFit: "cover", backgroundImageOpacity: 1,
    imageUrl: "", imageData: "", imageSize: 0.35, imageMargin: 6, crossOrigin: "anonymous", hideBackgroundDots: true, saveAsBlob: true,
    fileName: "openlibs-qr", extension: "png", enableBorder: false, borderColor: "#ffffff", borderWidth: 12, borderRadius: 44
});

const PRESETS = {
    openlibs: {
        dotsType: "dots", dotsColorMode: "single", dotsColor: "#11c579",
        cornersSquareType: "extra-rounded", cornersSquareColor: "#6ee7b7", cornersDotColor: "#ffffff",
        backgroundColorMode: "single", backgroundColor: "#07120f", errorCorrectionLevel: "Q"
    },
    classic: {
        dotsType: "square", dotsColorMode: "single", dotsColor: "#000000",
        cornersSquareType: "square", cornersSquareColor: "#000000", cornersDotType: "square", cornersDotColor: "#000000",
        backgroundColorMode: "single", backgroundColor: "#ffffff", errorCorrectionLevel: "M", imageUrl: "", imageData: ""
    },
    purple: {
        dotsType: "classy-rounded", dotsColorMode: "gradient", dotsGradientType: "linear", dotsGradient1: "#7c3aed", dotsGradient2: "#ec4899", dotsRotation: 45,
        cornersSquareType: "extra-rounded", cornersSquareColorMode: "gradient", cornersSquareGradient1: "#ec4899", cornersSquareGradient2: "#ffffff", cornersSquareRotation: 45,
        cornersDotColorMode: "single", cornersDotColor: "#ffffff", backgroundColorMode: "single", backgroundColor: "#120821", errorCorrectionLevel: "Q"
    },
    transparent: {
        type: "svg", extension: "svg", dotsType: "rounded", dotsColorMode: "single", dotsColor: "#111111",
        cornersSquareType: "extra-rounded", cornersSquareColor: "#111111", cornersDotColor: "#111111", backgroundColorMode: "transparent"
    }
};

const RANGES = {
    width: [120, 1200], height: [120, 1200], margin: [0, 80], typeNumber: [0, 40],
    dotsRotation: [0, 360], cornersSquareRotation: [0, 360], cornersDotRotation: [0, 360], backgroundRotation: [0, 360],
    imageSize: [0.1, 0.7], imageMargin: [0, 80], backgroundImageOpacity: [0, 1], borderWidth: [1, 80], borderRadius: [0, 160]
};
const COLOR_KEYS = Object.keys(DEFAULTS).filter(function (k) { return /Color$|Gradient[12]$/.test(k) && !/ColorMode$/.test(k); });
const ONE_OF = {
    type: "type", shape: "shape", mode: "mode", errorCorrectionLevel: "errorCorrectionLevel", dotsType: "dotsType",
    cornersSquareType: "cornersSquareType", cornersDotType: "cornersDotType", extension: "extension", crossOrigin: "crossOrigin",
    dotsColorMode: "colorMode", cornersSquareColorMode: "colorMode", cornersDotColorMode: "colorMode", backgroundColorMode: "backgroundColorMode", backgroundImageFit: "backgroundImageFit",
    dotsGradientType: "gradientType", cornersSquareGradientType: "gradientType", cornersDotGradientType: "gradientType", backgroundGradientType: "gradientType"
};

/* A complete, valid flat state: unknown keys dropped, numbers clamped,
   choices checked against LISTS, colors kept only when they look like colors. */
function normalize(input) {
    const src = Object.assign({}, DEFAULTS, input || {});
    const out = {};
    Object.keys(DEFAULTS).forEach(function (k) {
        const d = DEFAULTS[k];
        let v = src[k];
        if (typeof d === "boolean") v = v === true || v === "true";
        else if (typeof d === "number") {
            v = Number(v);
            if (!isFinite(v)) v = d;
            if (RANGES[k]) v = Math.min(RANGES[k][1], Math.max(RANGES[k][0], v));
        } else {
            v = v == null ? d : String(v);
            if (ONE_OF[k] && LISTS[ONE_OF[k]].indexOf(v) < 0) v = d;
            if (COLOR_KEYS.indexOf(k) >= 0 && !/^(#[0-9a-f]{3,8}|[a-z]+|rgba?\([^)]*\))$/i.test(v.trim())) v = d;
        }
        out[k] = v;
    });
    return out;
}

function applyPreset(state, name) {
    if (!PRESETS[name]) return normalize(state);
    const keep = {};   // the content and the file settings are not part of a style
    ["data", "width", "height", "margin", "fileName", "extension"].forEach(function (k) { if (state && state[k] != null) keep[k] = state[k]; });
    return normalize(Object.assign({}, DEFAULTS, keep, PRESETS[name]));
}

const rad = function (deg) { return Number(deg) * Math.PI / 180; };
const deg = function (r) { return Math.round((Number(r || 0) * 180 / Math.PI) % 360); };

function gradientOf(s, p) {
    return { type: s[p + "GradientType"], rotation: rad(s[p + "Rotation"]), colorStops: [{ offset: 0, color: s[p + "Gradient1"] }, { offset: 1, color: s[p + "Gradient2"] }] };
}
function colorPart(s, p, typeKey) {
    const o = { type: s[typeKey] };
    if (s[p + "ColorMode"] === "gradient") o.gradient = gradientOf(s, p); else o.color = s[p + "Color"];
    return o;
}

/* The flat state as the engine's options object (what new QRCodeStyling() takes). */
function toOptions(state) {
    const s = normalize(state);
    const o = {
        width: s.width, height: s.height, type: s.type, shape: s.shape, data: s.data || " ", margin: s.margin,
        qrOptions: { typeNumber: s.typeNumber, mode: s.mode, errorCorrectionLevel: s.errorCorrectionLevel },
        dotsOptions: Object.assign(colorPart(s, "dots", "dotsType"), { roundSize: s.roundSize }),
        cornersSquareOptions: colorPart(s, "cornersSquare", "cornersSquareType"),
        cornersDotOptions: colorPart(s, "cornersDot", "cornersDotType"),
        backgroundOptions: s.backgroundColorMode === "transparent" || s.backgroundColorMode === "image" ? { color: "transparent" }
            : s.backgroundColorMode === "gradient" ? { gradient: gradientOf(s, "background") } : { color: s.backgroundColor }
    };
    const image = s.imageData || s.imageUrl.trim();
    if (image) {
        o.image = image;
        o.imageOptions = { hideBackgroundDots: s.hideBackgroundDots, imageSize: s.imageSize, margin: s.imageMargin, saveAsBlob: s.saveAsBlob };
        if (s.crossOrigin) o.imageOptions.crossOrigin = s.crossOrigin;
    }
    return o;
}

function readColor(opts, st, p, typeKey) {
    if (!opts) return;
    if (opts.type) st[typeKey] = opts.type;
    if (opts.gradient) {
        st[p + "ColorMode"] = "gradient";
        st[p + "GradientType"] = opts.gradient.type || "linear";
        st[p + "Rotation"] = deg(opts.gradient.rotation);
        const cs = opts.gradient.colorStops || [];
        if (cs[0]) st[p + "Gradient1"] = cs[0].color;
        if (cs[1]) st[p + "Gradient2"] = cs[1].color;
    } else if (opts.color) {
        if (p === "background" && opts.color === "transparent") { st.backgroundColorMode = "transparent"; return; }
        st[p + "ColorMode"] = "single";
        st[p + "Color"] = opts.color;
    }
}

/* The engine's options object (e.g. pasted JSON) back to a flat state.
   Settings it does not carry keep their defaults. */
function fromOptions(o) {
    if (!o || typeof o !== "object") throw new Error("options must be an object");
    const st = Object.assign({}, DEFAULTS);
    ["width", "height", "type", "shape", "margin"].forEach(function (k) { if (o[k] != null) st[k] = o[k]; });
    if (typeof o.data === "string") st.data = o.data;
    const q = o.qrOptions || {};
    if (q.typeNumber != null) st.typeNumber = q.typeNumber;
    if (q.mode) st.mode = q.mode;
    if (q.errorCorrectionLevel) st.errorCorrectionLevel = q.errorCorrectionLevel;
    readColor(o.dotsOptions, st, "dots", "dotsType");
    if (o.dotsOptions && o.dotsOptions.roundSize != null) st.roundSize = !!o.dotsOptions.roundSize;
    readColor(o.cornersSquareOptions, st, "cornersSquare", "cornersSquareType");
    readColor(o.cornersDotOptions, st, "cornersDot", "cornersDotType");
    readColor(o.backgroundOptions, st, "background", "backgroundType");
    delete st.backgroundType;
    st.imageUrl = ""; st.imageData = "";
    if (typeof o.image === "string" && o.image) { if (/^data:/.test(o.image)) st.imageData = o.image; else st.imageUrl = o.image; }
    const io = o.imageOptions || {};
    if (io.hideBackgroundDots != null) st.hideBackgroundDots = io.hideBackgroundDots;
    if (io.imageSize != null) st.imageSize = io.imageSize;
    if (io.margin != null) st.imageMargin = io.margin;
    if (io.crossOrigin != null) st.crossOrigin = io.crossOrigin;
    if (io.saveAsBlob != null) st.saveAsBlob = io.saveAsBlob;
    return normalize(st);
}

/* ----- the background as an ImageForge.Background description (the site's shared "Background" block) -----
   The code's own background is what the engine draws inside the code, in SVG and on a canvas alike: none (transparent),
   a color or a two-color gradient. Angles: ImageForge.Background uses CSS degrees (0 = to top, 90 = to right), the engine a
   rotation from the x axis, so angle = rotation + 90. */
function alphaHex(color, opacity) {
    if (!(opacity < 1) || !/^#[0-9a-f]{6}$/i.test(color)) return color;
    return color + ("0" + Math.round(Math.max(0, opacity) * 255).toString(16)).slice(-2);
}
function stopColor(st) { return typeof st === "string" ? st : (st && st.color) || "#000000"; }
function backgroundOf(state) {
    const s = normalize(state);
    if (s.backgroundColorMode === "transparent" || (s.backgroundColorMode === "image" && !s.backgroundImage)) return { type: "transparent" };
    if (s.backgroundColorMode === "image") return { type: "image", image: { src: s.backgroundImage, fit: s.backgroundImageFit }, opacity: s.backgroundImageOpacity };
    if (s.backgroundColorMode === "gradient") return { type: "gradient", gradient: { kind: s.backgroundGradientType, angle: (s.backgroundRotation + 90) % 360, stops: [s.backgroundGradient1, s.backgroundGradient2] } };
    return { type: "color", color: s.backgroundColor };
}
function withBackground(state, bg) {
    const s = Object.assign({}, normalize(state)), op = bg && bg.opacity != null ? Number(bg.opacity) : 1;
    if (!bg || bg.type === "transparent" || bg.type === "none" || op <= 0) s.backgroundColorMode = "transparent";
    else if (bg.type === "image") {
        const im = bg.image || {};
        if (!im.src) s.backgroundColorMode = "transparent";
        else { s.backgroundColorMode = "image"; s.backgroundImage = String(im.src); s.backgroundImageFit = im.fit || "cover"; s.backgroundImageOpacity = op; }
    }
    else if (bg.type === "color") { s.backgroundColorMode = "single"; s.backgroundColor = alphaHex(bg.color || "#ffffff", op); }
    else if (bg.type === "gradient" && bg.gradient) {
        const g = bg.gradient, st = g.stops || [];
        s.backgroundColorMode = "gradient"; s.backgroundGradientType = g.kind === "radial" ? "radial" : "linear";
        s.backgroundRotation = ((Math.round(Number(g.angle) || 0) - 90) % 360 + 360) % 360;
        s.backgroundGradient1 = alphaHex(stopColor(st[0]), op); s.backgroundGradient2 = alphaHex(stopColor(st[st.length - 1] || st[0]), op);
    }
    return normalize(s);
}

/* The rounded frame drawn around an SVG code (the engine's applyExtension()). */
function frameExtension(state) {
    const s = normalize(state);
    return function (svg, options) {
        const w = Number(options.width || 300), h = Number(options.height || 300), sw = s.borderWidth;
        const rect = svg.ownerDocument.createElementNS("http://www.w3.org/2000/svg", "rect");
        rect.setAttribute("x", sw / 2); rect.setAttribute("y", sw / 2);
        rect.setAttribute("width", Math.max(1, w - sw)); rect.setAttribute("height", Math.max(1, h - sw));
        rect.setAttribute("rx", s.borderRadius); rect.setAttribute("fill", "none");
        rect.setAttribute("stroke", s.borderColor); rect.setAttribute("stroke-width", sw);
        svg.appendChild(rect);
    };
}

/* The background picture drawn under an SVG code (an extension of the engine, put first so the code is on top). */
function backgroundImageExtension(state) {
    const s = normalize(state);
    return function (svg, options) {
        const doc = svg.ownerDocument, NS = "http://www.w3.org/2000/svg", w = Number(options.width || 300), h = Number(options.height || 300);
        const img = doc.createElementNS(NS, "image");
        img.setAttribute("href", s.backgroundImage);
        if (s.backgroundImageOpacity < 1) img.setAttribute("opacity", String(s.backgroundImageOpacity));
        let node = img;
        if (s.backgroundImageFit === "tile") {
            // the picture at its own size, repeated: a pattern of one picture (its size is read from the picture itself)
            const id = "olBgTile" + Math.random().toString(36).slice(2, 8), pat = doc.createElementNS(NS, "pattern"), rect = doc.createElementNS(NS, "rect");
            const side = Math.round(Math.min(w, h) / 4);
            pat.setAttribute("id", id); pat.setAttribute("patternUnits", "userSpaceOnUse"); pat.setAttribute("width", side); pat.setAttribute("height", side);
            img.setAttribute("width", side); img.setAttribute("height", side); img.setAttribute("preserveAspectRatio", "xMidYMid slice");
            pat.appendChild(img);
            const defs = doc.createElementNS(NS, "defs"); defs.appendChild(pat);
            rect.setAttribute("width", w); rect.setAttribute("height", h); rect.setAttribute("fill", "url(#" + id + ")");
            if (s.backgroundImageOpacity < 1) { rect.setAttribute("opacity", String(s.backgroundImageOpacity)); img.removeAttribute("opacity"); }
            svg.insertBefore(rect, svg.firstChild); svg.insertBefore(defs, svg.firstChild);
            return;
        }
        img.setAttribute("x", "0"); img.setAttribute("y", "0"); img.setAttribute("width", w); img.setAttribute("height", h);
        img.setAttribute("preserveAspectRatio", s.backgroundImageFit === "stretch" ? "none" : s.backgroundImageFit === "contain" ? "xMidYMid meet" : "xMidYMid slice");
        svg.insertBefore(node, svg.firstChild);
    };
}
function hasBackgroundImage(s) { return s.backgroundColorMode === "image" && !!s.backgroundImage; }

/* A QRCodeStyling instance for the state (with the frame when it applies).
   `override` changes engine options for this instance only, e.g. { type: "canvas" }. */
function create(state, override) {
    const s = normalize(state);
    const opts = Object.assign(toOptions(s), override || {});
    if (hasBackgroundImage(s)) opts.type = "svg";          // the picture is part of the SVG (toBlob draws PNG / JPEG / WebP from it)
    const qr = new QRCodeStyling(opts);
    const bgExt = hasBackgroundImage(s) ? backgroundImageExtension(s) : null, frame = s.enableBorder && opts.type === "svg" ? frameExtension(s) : null;
    if (bgExt || frame) qr.applyExtension(function (svg, o) { if (bgExt) bgExt(svg, o); if (frame) frame(svg, o); });
    return qr;
}

const MIME = { png: "image/png", jpeg: "image/jpeg", webp: "image/webp", svg: "image/svg+xml" };
function mimeFor(ext) { return MIME[String(ext).toLowerCase()] || "application/octet-stream"; }

/* The finished file: SVG as real SVG text, PNG/JPEG/WebP drawn on a canvas
   and encoded in that very format (a file is never saved under a wrong type). */
async function toBlob(state, extension) {
    const ext = String(extension || normalize(state).extension).toLowerCase();
    if (!MIME[ext]) throw new Error("unsupported format: " + ext);
    const s = normalize(state);
    if (hasBackgroundImage(s) && ext !== "svg") return rasterFromSvg(s, ext);
    const qr = create(state, { type: ext === "svg" ? "svg" : "canvas" });
    const blob = await qr.getRawData(ext);
    if (!blob) throw new Error("the browser could not create ." + ext);
    const out = ext === "svg" ? new Blob([await blob.text()], { type: "image/svg+xml;charset=utf-8" }) : blob;
    const got = (out.type || "").split(";")[0];
    if (got && got !== MIME[ext]) throw new Error("the browser returned " + got + " instead of " + MIME[ext]);
    return out;
}

/* PNG / JPEG / WebP drawn from the SVG of the code (with its background picture) at the code's size. */
async function rasterFromSvg(s, ext) {
    const svg = await (await create(s, { type: "svg" }).getRawData("svg")).text();
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    try {
        const img = await new Promise(function (ok, bad) { const i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { bad(new Error("the browser could not draw the code")); }; i.src = url; });
        const c = document.createElement("canvas"); c.width = s.width; c.height = s.height;
        const ctx = c.getContext("2d");
        if (ext === "jpeg") { ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, c.width, c.height); }     // JPEG has no transparency
        ctx.drawImage(img, 0, 0, c.width, c.height);
        const out = await new Promise(function (ok) { c.toBlob(ok, MIME[ext], 0.92); });
        if (!out || out.type !== MIME[ext]) throw new Error("the browser could not create ." + ext);
        return out;
    } finally { URL.revokeObjectURL(url); }
}

const QrCodeGenerator = {
    APP, LISTS, DEFAULTS, PRESETS, normalize, applyPreset, toOptions, fromOptions, backgroundOf, withBackground, frameExtension, backgroundImageExtension, create, toBlob, mimeFor,
    listNamedColors, namedColorTexts, findNamedColor, QRCodeStyling
};
export default QrCodeGenerator;
export {
    APP, LISTS, DEFAULTS, PRESETS, normalize, applyPreset, toOptions, fromOptions, backgroundOf, withBackground, frameExtension, backgroundImageExtension, create, toBlob, mimeFor,
    listNamedColors, namedColorTexts, findNamedColor, QRCodeStyling
};
