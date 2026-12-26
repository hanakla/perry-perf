class B {
  board: number[] = [];
  constructor() { for (let i = 0; i < 128; i++) this.board.push((i * 5) % 11 - 5); }
  sum(n: number): number { let s = 0; for (let i = 0; i < n; i++) s += this.board[i & 127]; return s; }
}
console.log(new B().sum(1000));
