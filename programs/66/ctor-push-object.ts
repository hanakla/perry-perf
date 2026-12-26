class B {
  board: number[] = [];
  constructor() { for (let i = 0; i < 128; i++) this.board.push(i); }
}
const b = new B();
console.log(b.board.length);
console.log(b.board[127]);
