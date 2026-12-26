class B {
  board: number[] = [];
  constructor() { for (let i = 0; i < 128; i++) this.board.push((i * 5) % 11 - 5); }
}
const b = new B();
console.log(b.board.length, b.board[0], b.board[3], b.board[127]);
