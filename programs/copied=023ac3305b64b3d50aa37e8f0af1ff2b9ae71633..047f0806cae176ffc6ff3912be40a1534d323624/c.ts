try {
  console.log(firstLabel());
} catch (e) {
  console.log(String(e));
}
class Label { text = "new"; }
function firstLabel() {
  return [1, 2].map(() => new Label().text)[0];
}
