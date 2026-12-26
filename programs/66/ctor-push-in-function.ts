class B {
  board: number[] = [];
  constructor() { for (let i = 0; i < 128; i++) this.board.push(i); }
}
function f(): string { const b = new B(); return b.board.length + " " + b.board[127]; }
console.log(f());
