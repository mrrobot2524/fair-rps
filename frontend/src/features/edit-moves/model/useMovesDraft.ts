import { arrayMove } from "@dnd-kit/sortable";
import { useState } from "react";
import { createMove, useMovesStore, type Move } from "@/entities/move";
import { randomName } from "@/shared/lib";
import { validateMoves } from "./validateMoves";

export function useMovesDraft() {
  const [draft, setDraft] = useState<Move[]>(
    () => useMovesStore.getState().moves,
  );

  const names = draft.map((move) => move.name);
  const error = validateMoves(names);

  const add = (count = 1) =>
    setDraft((current) => {
      const next = [...current];
      for (let i = 0; i < count; i++) {
        next.push(createMove(randomName(next.map((m) => m.name))));
      }
      return next;
    });

  const remove = (id: string) =>
    setDraft((current) => current.filter((m) => m.id !== id));

  const rename = (id: string, name: string) =>
    setDraft((current) =>
      current.map((m) => (m.id === id ? { ...m, name } : m)),
    );

  const reorder = (fromIndex: number, toIndex: number) =>
    setDraft((current) => arrayMove(current, fromIndex, toIndex));

  const reset = (defaults: string[]) => setDraft(defaults.map(createMove));

  const save = () => {
    if (error) return false;
    useMovesStore
      .getState()
      .replaceMoves(draft.map((move) => ({ ...move, name: move.name.trim() })));
    return true;
  };

  return { draft, error, add, remove, rename, reorder, reset, save };
}
