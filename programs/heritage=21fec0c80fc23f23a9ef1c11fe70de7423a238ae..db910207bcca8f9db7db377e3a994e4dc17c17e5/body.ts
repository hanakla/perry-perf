try {
  console.log(parse("a=1").describe());
} catch (e) {
  console.log(String(e));
}
class Message {
  text: string; constructor(text: string) { this.text = text; }
  describe() { return `message ${this.text}`; }
}
function parse(text: string) {
  class Query extends Message {
    pairs = text.split("&");
  }
  return new Query(text);
}
// Node:  ReferenceError: Cannot access 'Message' before initialization
// main:  message a=1

