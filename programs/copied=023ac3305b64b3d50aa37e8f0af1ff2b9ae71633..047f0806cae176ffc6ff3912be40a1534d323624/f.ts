const report = (run: () => unknown) => {
  try { console.log(run()); } catch (e) { console.log(String(e)); }
};
report(() => ids(3));
class Ticket { static prefix = "T"; id: string; constructor(n: number) { this.id = Ticket.prefix + n; } }
function ids(count: number) {
  function* tickets() { for (let n = 1; n <= count; n++) yield new Ticket(n).id; }
  return [...tickets()].join();
}
