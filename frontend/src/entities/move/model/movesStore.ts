import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { Move } from "./types";

interface MovesState {
  moves: Move[];
  initialized: boolean;
  setMoves: (names: string[]) => void;
  addMove: (name: string) => void;
  removeMove: (id: string) => void;
  renameMove: (id: string, name: string) => void;
  reorderMoves: (fromIndex: number, toIndex: number) => void;
}

const toMove = (name: string): Move => ({ id: crypto.randomUUID(), name });

export const useMovesStore = create<MovesState>()(
  devtools(
    (set) => ({
      moves: [],
      initialized: false,

      setMoves: (names) =>
        set({ moves: names.map(toMove), initialized: true }, false, "setMoves"),

      addMove: (name) =>
        set(
          (state) => ({ moves: [...state.moves, toMove(name)] }),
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
