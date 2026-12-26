class B {
  board: number[] = [];
  constructor() { this.board.push(1); this.board.push(2); this.board.push(3); }
}
const b = new B();
console.log(b.board.length, b.board[0], b.board[2]);
