// The same with one class, where nothing else is in the module.
class Shape {
  static sides = 4;
  sides() { return (() => Shape.sides)(); }
  static area = new Shape().sides() * 2;
}
function total(count: number) {
  let sum = 0;
  for (let i = 0; i < count; i++) {
    const shape = new Shape();
    sum += shape.sides();
  }
  return sum;
}
console.log(Shape.area, total(3));
