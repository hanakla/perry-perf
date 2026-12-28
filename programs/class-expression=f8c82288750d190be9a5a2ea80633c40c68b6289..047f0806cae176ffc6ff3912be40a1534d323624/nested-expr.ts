// The input of the first comment with a class expression that has a name.
const B = class C {
  v = 1; static n = 2;
  static make() { class D { static go() { return new C().v + C.n; } } return D.go(); }
  static x = C.make();
};
console.log(B.x);
