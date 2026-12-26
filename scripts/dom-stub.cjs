// The fake DOM of perry-codegen-wasm's tests has no style sheets.
if (typeof globalThis.CSSStyleSheet === 'undefined') {
  globalThis.CSSStyleSheet = class { cssRules = []; constructor() { globalThis.document.adoptedStyleSheets ??= []; } replaceSync() {} insertRule() { return 0; } };
}
