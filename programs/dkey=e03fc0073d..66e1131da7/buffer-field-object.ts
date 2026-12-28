// `delete` of Buffer[key] with a member that the program calls directly. Key: field-object.
const key = (s: string): string => s.split("").reverse().join("");
const make = (name: string): any => ({ toString: () => name });
function store(list: (string | object)[], value: any): void { list[0] = value; }
function fill(target: { name: string | object }, value: any): void { target.name = value; }
const part: string = ["Length"].join("");
class Box { name: string = ""; } const box = new Box(); fill(box, make(key("htgneLetyb")));
let line = "before " + typeof (Buffer as any)["byte" + part] + " " + Buffer.byteLength("abc");
try { line += "; delete " + delete (Buffer as any)[box.name]; } catch (error) { line += "; delete " + (error as Error).name; }
line += "; after " + typeof (Buffer as any)["byte" + part];
try { line += " " + Buffer.byteLength("abc"); } catch (error) { line += " " + (error as Error).name; }
console.log(line);
