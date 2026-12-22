import type { Move } from "./types";

export const createMove = (name: string): Move => ({
  id: crypto.randomUUID(),
  name,
});
