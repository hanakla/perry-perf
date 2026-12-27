const report = (run: () => unknown) => {
  try { console.log(run()); } catch (e) { console.log(String(e)); }
};
report(() => labels(["a", "b"]));
class Label { constructor(text: string) { this.text = text; } text: string; }
function labels(names: string[]) {
  return names.map((name) => new Label(name).text).join();
}
