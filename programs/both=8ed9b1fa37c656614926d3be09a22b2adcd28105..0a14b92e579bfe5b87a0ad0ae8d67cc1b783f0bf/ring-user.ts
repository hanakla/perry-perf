import { Box, make, read } from "./ring-owner.ts";
export function useMake() { return make(2).x; }
export function useRead() { return read(); }
export function useNew() { return new Box(3).x; }
