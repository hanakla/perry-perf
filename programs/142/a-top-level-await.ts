const name = (run: () => unknown): string => { try { return String(run()); } catch (error) { return (error as Error).name; } };
const all = () => [name(readNumber), name(readText), name(readElement), name(callAlias), name(makeBox), name(readClass)].join(" ");
const early = all();
await 0;
const waited = all();
const count = 5;
const text = "text";
const SIZES = [10, 20, 30];
const alias = add;
class Box { x = 7; }
function add(a: number, b: number) { return a + b; }
function readNumber() { return count; }
function readText() { return text; }
function readElement() { return SIZES[1]; }
function callAlias() { return alias(1, 2); }
function makeBox() { return new Box().x; }
function readClass() { return typeof Box; }
console.log(`${early} | ${waited} | ${all()}`);
export {};
