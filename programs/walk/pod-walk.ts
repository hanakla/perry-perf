// The store into a PerryPod binding reads the value's fields, and a getter there allocates.
type Cell = { n: number };
class Source {
  n: number;
  constructor(n: number) { this.n = n; }
  get id(): number {
    const garbage: string[] = [];
    for (let i = 0; i < 20; i++) garbage.push(`garbage${this.n}-${i}`);
    return garbage.length + this.n;
  }
}
function fill(size: number): Map<Source, Cell> {
  const m = new Map<Source, Cell>();
  for (let i = 0; i < size; i++) m.set(new Source(i), { n: i });
  return m;
}
function pods(m: Map<Source, Cell>): string {
  // @ts-ignore: PerryPod is a type of the compiler
  var p: PerryPod<{ id: PerryU32 }> = { id: 0 };
  const read: string[] = [];
  // @ts-ignore: the loop declares p again
  for (var [p, q] of m) read.push(`${p.id}:${q.n}`);
  return read.join();
}
console.log(pods(fill(12)));
