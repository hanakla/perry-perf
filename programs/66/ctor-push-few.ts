class B {
  board: number[] = [];
  constructor(n: number) { for (let i = 0; i < n; i++) this.board.push(i + 1); }
}
const out: string[] = [];
for (const n of [0, 1, 4, 16, 17, 40]) {
  const b = new B(n);
  out.push(b.board.length + ":" + b.board[n - 1]);
}
console.log(out.join(" "));
