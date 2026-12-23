/*!
 * qr-code-generator_ui — the QR-Code-Generator app: its template (qr-code-generator_tpl.html, in App-Kit's frame)
 * bound to qr-code-generator.js (preview, every setting, presets, logo, frame, JSON options, image download).
 * What every app has (the frame, texts, intro, help, journal, undo/redo, project file, autosave, shortcuts, footer)
 * comes from App-Kit.
 *
 *   init({ lang, mount }) -> Promise<App-Kit app>      mount: where the app goes when the page does not hold it yet
 *
 * Every setting is a form field with data-key="<state key>"; the module's flat
 * state (QrCodeGenerator.DEFAULTS) is the single source of truth.
 * Color fields are the site's shared color picker (src/shared/color-picker.js)
 * with ImageMagick's named colors, which qr-code-generator.js takes from image-forge.js.
 *
 * License: MIT.
 */
import { createApp } from "@openlibsdev/app-kit";
import { autoEnhance } from "@openlibsdev/app-kit/shared/color-picker.js";
import { mountSaveBlock, mountBackground, openImageFile } from "@openlibsdev/image-forge/ui";
import QrCodeGenerator, { APP } from "./qr-code-generator.js";

const $ = (id) => document.getElementById(id);
const Q = QrCodeGenerator;

let state = Q.normalize({});
let app = null;   // App-Kit: texts, intro, help, journal, undo/redo, project file, autosave, shortcuts, footer
const t = function (k, p) { return app ? app.t(k, p) : k; };
let renderTimer = null, renderSeq = 0;

function injectOwnCss() {
    if (document.querySelector('link[href$="qr-code-generator.css"]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = new URL("./qr-code-generator.css", import.meta.url).href;
    document.head.appendChild(link);
}
function log(type, msg) { if (app) app.log(type, msg); }
function status(msg) {
    const el = $("qrStatus");
    el.textContent = msg || "";
    el.classList.toggle("d-none", !msg);
}

/* ----- state <-> fields ----- */
let bgBlock = null;   // the shared "Background" block (mountBackground, image-forge_ui.js) for the code's own background
function fields() { return document.querySelectorAll("[data-key]"); }
function readFields() {
    const next = Object.assign({}, state);
    fields().forEach(function (el) {
        const k = el.dataset.key;
        next[k] = el.type === "checkbox" ? el.checked : el.value;
    });
    return Q.normalize(next);
}
function writeFields() {
    fields().forEach(function (el) {
        const k = el.dataset.key, v = state[k];
        if (el.type === "checkbox") el.checked = !!v;
        else if (String(el.value) !== String(v)) el.value = String(v);
    });
    if (bgBlock) bgBlock.set(Q.backgroundOf(state));
    updateDependent();
}
/* Outputs next to sliders, and the blocks shown only for one color mode. */
function updateDependent() {
    document.querySelectorAll('input[type="range"][data-key]').forEach(function (el) {
        const out = $(el.id + "Out");
        if (out) out.textContent = el.step && el.step.indexOf(".") >= 0 ? Number(el.value).toFixed(2) : el.value;
    });
    document.querySelectorAll("[data-show]").forEach(function (el) {
        const p = el.dataset.show.split("=");
        el.classList.toggle("d-none", String(state[p[0]]) !== p[1]);
    });
    const frame = state.type === "svg";
    ["borderColor", "borderWidth", "borderRadius"].forEach(function (k) { $(k).disabled = !state.enableBorder || !frame; });
    $("enableBorder").disabled = !frame;
}

/* ----- preview ----- */
function render() {
    const seq = ++renderSeq;
    $("config").value = JSON.stringify(Q.toOptions(state), null, 2);
    const box = $("qr");
    try {
        const qr = Q.create(state);
        box.innerHTML = "";
        qr.append(box);
        status("");
    } catch (e) {
        if (seq === renderSeq) { status(t("logRenderError", { msg: e && e.message ? e.message : String(e) })); }
    }
}
function queueRender() { clearTimeout(renderTimer); renderTimer = setTimeout(render, 90); }

/* ----- one undo step after a change (App-Kit keeps the history, the project file and the autosave) ----- */
function pushHistory() { if (app) app.commit(); }
function applyState(next, record) {
    state = Q.normalize(next);
    writeFields();
    render();
    if (record) pushHistory();
}

/* ----- files ----- */
/* Saving the picture: the shared "Processing and saving" block (mountSaveBlock, image-forge_ui.js),
   mounted when the Export window first opens. The QR code is drawn at the size asked for on its own background (the
   block's Background is that one); SVG (vector) is the library's own SVG. */
let saveBlock = null;
async function ensureSaveBlock() {
    if (saveBlock) { saveBlock.refresh(); return saveBlock; }
    saveBlock = await mountSaveBlock($("saveBlock"), {
        render: function (size) {
            // the code is square: fitted in, its side is the shorter one; cut to fill or stretched, the longer one
            const side = size ? (size.fit === "contain" || size.fit === "inside" ? Math.min : Math.max)(size.width, size.height) : 0;
            const s = size ? Object.assign({}, state, { width: side, height: side }) : state;
            return Q.toBlob(s, "png");
        },
        naturalSize: function () { return { width: state.width, height: state.height }; },
        vector: { svg: async function () { return (await Q.toBlob(state, "svg")).text(); } },
        name: function () { return (state.fileName || "").trim() || "qr"; },
        // the code's own background: the block's Background is the same one as in the settings
        background: {
            types: ["transparent", "color", "gradient", "image"],
            get: function () { return Q.backgroundOf(state); },
            set: function (bg, final) {
                state = Q.withBackground(state, bg); queueRender(); if (bgBlock) bgBlock.set(bg);
                if (final) { pushHistory(); log("action", t("cardBackground")); }
            }
        },
        log: function (level, msg) { log(level === "ok" ? "action" : level, msg); }
    });
    return saveBlock;
}
/* A plain QRCodeStyling options object opens too (the app's own project files App-Kit reads itself). */
function parseProject(data) {
    if (data && (data.data != null || data.dotsOptions || data.qrOptions)) return Object.assign(Q.fromOptions(data), { fileName: state.fileName, extension: state.extension });
    return null;
}

/* ----- wiring ----- */
function wire() {
    fields().forEach(function (el) {
        el.addEventListener("input", function () { state = readFields(); updateDependent(); queueRender(); });
        el.addEventListener("change", function () { state = readFields(); updateDependent(); queueRender(); pushHistory(); });
    });
    $("imageFile").addEventListener("change", function () {
        const f = this.files && this.files[0];
        if (!f) return;
        // any image format, through ImageMagick (ImageForge.openImageFile)
        openImageFile(f).then(function (url) { applyState(Object.assign({}, state, { imageData: url, imageUrl: "" }), true); log("action", t("logLogo", { name: f.name })); })
            .catch(function (e) { log("error", f.name + ": " + (e && e.message ? e.message : e)); });
    });
    $("clearLogo").addEventListener("click", function () {
        $("imageFile").value = "";
        applyState(Object.assign({}, state, { imageData: "", imageUrl: "" }), true); log("action", t("logLogoRemoved"));
    });
    $("preset").addEventListener("change", function () {
        const name = this.value;
        if (!name) return;
        applyState(Q.applyPreset(state, name), true);
        log("action", t("logPreset", { name: this.options[this.selectedIndex].textContent }));
    });
    $("reset").addEventListener("click", function () {
        $("imageFile").value = ""; $("preset").value = "";
        applyState(Q.normalize({}), true); log("action", t("logReset"));
    });
    $("copyConfig").addEventListener("click", async function () {
        try { await navigator.clipboard.writeText($("config").value); log("action", t("logJsonCopied")); }
        catch (_) { $("config").select(); log("hint", t("logJsonSelected")); }
    });
    $("applyConfig").addEventListener("click", function () {
        try {
            const st = Q.fromOptions(JSON.parse($("config").value));
            applyState(Object.assign(st, { fileName: state.fileName, extension: state.extension, enableBorder: state.enableBorder, borderColor: state.borderColor, borderWidth: state.borderWidth, borderRadius: state.borderRadius }), true);
            log("action", t("logJsonApplied"));
        } catch (e) { log("error", t("logJsonError", { msg: e && e.message ? e.message : String(e) })); }
    });
    $("exportModal").addEventListener("show.bs.modal", function () { ensureSaveBlock(); });
}

let started = null;
function init(options) {
    if (started) return started;
    const o = options || {};
    started = (async function () {
        injectOwnCss();
        state = Q.normalize({});
        app = await createApp({
            slug: "qr-code-generator", name: APP.name, version: APP.version, base: new URL("./", import.meta.url), lang: o.lang || "en",
            template: o.template || new URL("./qr-code-generator_tpl.html", import.meta.url), mount: o.mount,
            state: { get: function () { return state; }, set: function (s) { applyState(s); } },
            project: { name: function () { return (state.fileName.trim() || "qr") + "-project.json"; }, parse: parseProject }
        });
        // the code's background: none, a color, a gradient (what the QR engine draws itself) or a picture under the code
        bgBlock = await mountBackground($("bgBlock"), {
            value: Q.backgroundOf(state), types: ["transparent", "color", "gradient", "image"],
            onInput: function (bg) { state = Q.withBackground(state, bg); queueRender(); },
            onChange: function (bg) { state = Q.withBackground(state, bg); queueRender(); pushHistory(); log("action", t("cardBackground")); }
        });
        writeFields();
        wire();
        autoEnhance({ colors: Q.listNamedColors, texts: Q.namedColorTexts });
        render();
        app.reset();
        return app;
    })();
    return started;
}

const QrCodeGeneratorUI = Object.assign({ init: init }, QrCodeGenerator);
export default QrCodeGeneratorUI;
export { init };
export * from "./qr-code-generator.js";
