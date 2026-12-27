const cart = JSON.parse('[{"name":"pen","price":2},{"name":"desk","price":90}]');
const run = (f: () => any) => { try { return f(); } catch (e: any) { return String(e); } };

function checkout(label = (() => `total: ${total}`)(), total = cart.length) { return label; }
function invoice(label = () => `total: ${total}`, total = cart.length) { return label(); }
function rename(reset = (() => { title = "draft"; })(), title = "untitled") { return title; }
console.log(JSON.stringify([run(() => checkout()), run(() => invoice()), run(() => rename())]));
