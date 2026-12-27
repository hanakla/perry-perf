let seen = "";
const f = <T>(n: string, v: T): T => { seen += n; return v; };
const A = globalThis.TextEncoder;
const B = globalThis.URL;
const C = globalThis.URLSearchParams;
const D = globalThis.TextDecoder;
const anyOf = (v: unknown): any => v;
const run = (g: () => unknown): string => { seen = ""; try { g(); } catch (e) { seen += "!"; } return seen || "-"; };
const alias = [
  run(() => new (A as any)(f("a", 1))),
  run(() => new (B as any)(f("a", "x"), f("b", "http://b"), f("c", 1))),
  run(() => new (C as any)(f("a", "x=1"), f("b", 1))),
  run(() => new (D as any)(f("a", "utf-8"), f("b", {}), f("c", 1))),
];
const E2: any = A, U2: any = B;
const plainAlias = [run(() => { const X: any = globalThis.TextEncoder; return new X(f("a", 1)); }), run(() => { const X: any = globalThis.URL; return new X(f("a", "x"), f("b", "http://b"), f("c", 1)); })];
const direct = [
  run(() => new (TextEncoder as any)(f("a", 1))),
  run(() => new (URL as any)(f("a", "x"), f("b", "http://b"), f("c", 1))),
  run(() => new (URLSearchParams as any)(f("a", "x=1"), f("b", 1))),
  run(() => new (TextDecoder as any)(f("a", "utf-8"), f("b", {}), f("c", 1))),
];
console.log("alias", alias.join(), "local alias", plainAlias.join(), "direct", direct.join(), anyOf(E2) === A, anyOf(U2) === B);
