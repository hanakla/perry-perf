import "./cr1b-peer.ts";
try { console.log(early()); } catch (e) { console.log(String(e)); }
{ const C = class {}; new C(); }
const C = class { x = 1; };
function early() { return new C().x; }
export { C };
