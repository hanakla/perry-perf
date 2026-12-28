const host = hostOf("https://example.com/docs");
const NativeURL = globalThis.URL;

function hostOf(address: string) {
  return new NativeURL(address).host;
}
console.log(host);
// Node: ReferenceError: Cannot access 'NativeURL' before initialization
// main: example.com
