import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { Move } from "./types";
import { createMove } from "./createMove";

interface MovesState {
  moves: Move[];
  initialized: boolean;
  setMoves: (names: string[]) => void;
  replaceMoves: (moves: Move[]) => void;
  addMove: (name: string) => void;
  removeMove: (id: string) => void;
  renameMove: (id: string, name: string) => void;
  reorderMoves: (fromIndex: number, toIndex: number) => void;
}

export const useMovesStore = create<MovesState>()(
  devtools(
    (set) => ({
      moves: [],
      initialized: false,

      setMoves: (names) =>
        set(
          { moves: names.map(createMove), initialized: true },
          false,
          "setMoves",
        ),

      replaceMoves: (moves) =>
        set({ moves, initialized: true }, false, "replaceMoves"),

      addMove: (name) =>
        set(
          (state) => ({ moves: [...state.moves, createMove(name)] }),
          false,
          "addMove",
        ),

      removeMove: (id) =>
        set(
          (state) => ({ moves: state.moves.filter((m) => m.id !== id) }),
          false,
          "removeMove",
        ),

      renameMove: (id, name) =>
        set(
          (state) => ({
            moves: state.moves.map((m) => (m.id === id ? { ...m, name } : m)),
          }),
          false,
          "renameMove",
        ),

      reorderMoves: (fromIndex, toIndex) =>
        set(
          (state) => {
            const moves = [...state.moves];
            const [moved] = moves.splice(fromIndex, 1);
            moves.splice(toIndex, 0, moved);
            return { moves };
          },
          false,
          "reorderMoves",
        ),
    }),
    { name: "moves" },
  ),
);
