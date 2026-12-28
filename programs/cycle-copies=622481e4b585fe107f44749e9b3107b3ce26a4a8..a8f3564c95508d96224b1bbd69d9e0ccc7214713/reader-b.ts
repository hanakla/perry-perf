import { make } from "./owner-b.ts";
let out: string; try { out = String(make()); } catch (e) { out = String(e); }
export const seen = out;
