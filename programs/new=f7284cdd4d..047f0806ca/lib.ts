// A library: builtin classes in top-level consts, used in exported functions, and an import.
import * as buffer from "node:buffer";
import { scale } from "./scale.ts";
const M = Map;
const U = globalThis.URL;
const Params = globalThis.URLSearchParams;
const Encoder = globalThis.TextEncoder;
const Decoder = globalThis.TextDecoder;
const NodeBlob = buffer.Blob;
export function make() { return new M<string, number>(); }
export function count(words: string[]) { const m = new M<string, number>(); for (const w of words) m.set(w, (m.get(w) ?? 0) + 1); return scale(m.size); }
export function hostOf(s: string) { return new U(s).host; }
export function param(s: string, k: string) { return new Params(s).get(k); }
export function bytesOf(s: string) { return new Encoder().encode(s); }
export function textOf(b: Uint8Array) { return new Decoder().decode(b); }
export function sizeOf(s: string) { return new NodeBlob([s]).size; }
export const hostArrow = (s: string) => new U(s).host;
export class Link { url: URL; constructor(s: string) { this.url = new U(s); } port() { return this.url.port; } }
