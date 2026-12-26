class B {
  board: number[] = [];
  fill(n: number): void { for (let i = 0; i < n; i++) this.board.push((i * 5) % 11 - 5); }
}
const b = new B();
b.fill(128);
console.log(b.board.length, b.board[0], b.board[3], b.board[127]);
