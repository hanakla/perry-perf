// A binding of a case that a `with` body assigns, read by another case.
const failure = (e) => e.name;
function* loopLet(ops, out) { for (const op of ops) { switch (op) { case 0: let n = 3; with ({}) { n = 4; } yield 1; out.push(n); break; default: yield 1; out.push(n); } } }
function* loopConst(ops, out) { for (const op of ops) { switch (op) { case 0: const n = 3; try { with ({}) { n = 4; } } catch (e) { out.push(e.name); } yield 1; out.push(n); break; default: yield 1; out.push(n); } } }
function* loopOwnProperty(ops, out) { for (const op of ops) { switch (op) { case 0: let n = 3; with ({ n: 9 }) { n = 4; } yield 1; out.push(n); break; default: yield 1; out.push(n); } } }
function* loopNoWith(ops, out) { for (const op of ops) { switch (op) { case 0: let n = 3; n = 4; yield 1; out.push(n); break; default: yield 1; out.push(n); } } }
function* onceLet(ops, out) { yield 0; switch (ops[0]) { case 0: let n = 3; with ({}) { n = 4; } yield 1; out.push(n); break; default: yield 1; out.push(n); } }
function* onceConst(ops, out) { yield 0; switch (ops[0]) { case 0: const n = 3; try { with ({}) { n = 4; } } catch (e) { out.push(e.name); } yield 1; out.push(n); break; default: yield 1; out.push(n); } }
function* onceWriteInZone(ops, out) { yield 0; switch (ops[0]) { case 0: let n = 3; yield 1; out.push(n); break; default: with ({}) { n = 5; } out.push("written"); } }
async function asyncLoop(ops, out) { for (const op of ops) { switch (op) { case 0: let n = 3; with ({}) { n = 4; } await 0; out.push(n); break; default: await 0; out.push(n); } } }
const name = "loopOwnProperty";
const f = { loopLet, loopConst, loopOwnProperty, loopNoWith, onceLet, onceConst, onceWriteInZone, asyncLoop }[name];
(async () => {
  const line = [];
  for (const ops of [[0, 0, 1], [1, 0], [0]]) { const out = []; try { const r = f(ops, out); if (r[Symbol.iterator]) for (const _ of r); else await r; } catch (e) { out.push(failure(e)); } line.push(out.join()); }
  console.log(line.join(" / "));
})();
