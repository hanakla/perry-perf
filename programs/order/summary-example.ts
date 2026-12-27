const loaded: string[] = [];
const load = (name: string) => { loaded.push(name); return name.toUpperCase(); };
const messages = {
  get fallback() { return load("fallback"); },
  get 404() { return load("not found"); },
  get 200() { return load("ok"); },
};
const page = { ...messages, lang: "en" };
console.log(loaded.join(", "));
if (page.lang !== "en") console.log(page);
