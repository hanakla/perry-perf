
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
show("req.getHeaderNames", () => req.getHeaderNames()); show("req.getHeaders", () => req.getHeaders()); show("req.getRawHeaderNames", () => req.getRawHeaderNames()); show("req.eventNames", () => req.eventNames().length > 0); show("req.cork", () => req.cork()); show("req.uncork", () => req.uncork()); show("req.setNoDelay", () => req.setNoDelay()); show("req.setSocketKeepAlive", () => req.setSocketKeepAlive()); show("req.flushHeaders", () => req.flushHeaders()); show("req.getMaxListeners", () => req.getMaxListeners()); show("req.abort", () => req.abort()); show("req.destroy", () => req.destroy() === req);
const expected: string[] = ["req.getHeaderNames=throws ReferenceError", "req.getHeaders=throws ReferenceError", "req.getRawHeaderNames=throws ReferenceError", "req.eventNames=throws ReferenceError", "req.cork=throws ReferenceError", "req.uncork=throws ReferenceError", "req.setNoDelay=throws ReferenceError", "req.setSocketKeepAlive=throws ReferenceError", "req.flushHeaders=throws ReferenceError", "req.getMaxListeners=throws ReferenceError", "req.abort=throws ReferenceError", "req.destroy=throws ReferenceError"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
