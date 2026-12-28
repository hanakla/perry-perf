// `delete` of globalThis[key] with a member that the program calls directly. Key: field-object.
const key = (s: string): string => s.split("").reverse().join("");
const make = (name: string): any => ({ toString: () => name });
function store(list: (string | object)[], value: any): void { list[0] = value; }
function fill(target: { name: string | object }, value: any): void { target.name = value; }
const part: string = ["URI"].join("");
class Box { name: string = ""; } const box = new Box(); fill(box, make(key("IRUedoced")));
let line = "before " + typeof (globalThis as any)["decode" + part] + " " + decodeURI("a%20b");
try { line += "; delete " + delete (globalThis as any)[box.name]; } catch (error) { line += "; delete " + (error as Error).name; }
line += "; after " + typeof (globalThis as any)["decode" + part];
try { line += " " + decodeURI("a%20b"); } catch (error) { line += " " + (error as Error).name; }
console.log(line);
