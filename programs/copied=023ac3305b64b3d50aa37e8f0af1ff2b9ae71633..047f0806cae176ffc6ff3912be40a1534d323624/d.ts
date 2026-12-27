const report = (run: () => unknown) => {
  try { console.log(run()); } catch (e) { console.log(String(e)); }
};
report(() => loadConfig().port);
class Config { port = 8080; }
function loadConfig() {
  return (() => new Config())();
}
