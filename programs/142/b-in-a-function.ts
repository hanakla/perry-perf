let loaded = 0;
const load = async (): Promise<number> => { loaded++; return 1; };
const attempt = async (run: () => Promise<unknown>): Promise<string> => {
  loaded = 0;
  let result: string;
  try { result = String(await run()); } catch (error) { result = (error as Error).name; }
  return `${result} load=${loaded}`;
};
async function inFunction(): Promise<string[]> {
  const seen = [await attempt(expression), await attempt(declaration), await attempt(call)];
  const C = class { v: number; constructor(v: number) { this.v = v; } };
  class D { v: number; constructor(v: number) { this.v = v; } }
  const f = (x: number) => x;
  seen.push(await attempt(expression), await attempt(declaration), await attempt(call));
  return seen;
  async function expression() { return new C(await load()).v; }
  async function declaration() { return new D(await load()).v; }
  async function call() { return f(await load()); }
}
inFunction().then((seen) => console.log(seen.join(", ")));
export {};
