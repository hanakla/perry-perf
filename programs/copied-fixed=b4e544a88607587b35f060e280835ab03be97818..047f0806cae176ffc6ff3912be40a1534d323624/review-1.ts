class C {
  static make() {
    class D {
      static go() { return class extends C {}; }
    }
    return D.go();
  }
  static x = C.make();
}
export {};
console.log(typeof C.x);
