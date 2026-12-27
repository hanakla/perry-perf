import { createSocket } from "node:dgram";
const seen: string[] = [];
const show = (name: string, f: () => any) => {
  let v: any;
  try { v = f(); } catch (e: any) { seen.push(name + "=throws " + (e.code ?? e.name)); return; }
  const k = typeof v;
  seen.push(name + "=" + (k === "object" && v !== null ? "object" + (Array.isArray(v) ? v.length : "") : k === "string" || k === "number" || k === "boolean" ? String(v).slice(0, 40) : k));
};
const sock = createSocket("udp4"); show("dg.address", () => sock.address()); show("dg.ref", () => sock.ref() === sock); show("dg.unref", () => sock.unref() === sock); show("dg.getRecvBufferSize", () => typeof sock.getRecvBufferSize()); show("dg.remoteAddress", () => sock.remoteAddress()); show("dg.eventNames", () => sock.eventNames().length); show("dg.close", () => sock.close() === sock);
const expected: string[] = ["dg.address=throws EBADF", "dg.ref=true", "dg.unref=true", "dg.getRecvBufferSize=throws ERR_SOCKET_BUFFER_SIZE", "dg.remoteAddress=throws ERR_SOCKET_DGRAM_NOT_CONNECTED", "dg.eventNames=0", "dg.close=true"];
console.log('differs: ' + seen.filter((s) => !expected.includes(s)).join('; '));
