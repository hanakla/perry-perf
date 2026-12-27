// An array made from a literal, in the function that reads it, gets an object through `any`.
const obj: any = { valueOf: () => "v", toString: () => "s" };
const out: string[] = [];
function inFunction(rounds: number): void {
  const names: string[] = ["a", "b"];
  (names as any)[1] = obj;
  out.push("[" + names[1] + "]");
  let t = "";
  for (let i = 0; i < rounds; i++) t = t + names[1] + names[0];
  out.push(t);
}
inFunction(1);
function put(list: any): void { list[0] = obj; }
function through(rounds: number): void {
  const names: string[] = ["a", "b"];
  put(names);
  let t = "";
  for (let i = 0; i < rounds; i++) t = t + names[i] + names[1];
  out.push(t);
}
through(1);
console.log(out.join(" | "));
