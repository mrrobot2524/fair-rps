import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { defaultMovesQuery } from "../api/moveApi";
import { useMovesStore } from "./movesStore";

export function useMoves() {
  const moves = useMovesStore((state) => state.moves);
  const initialized = useMovesStore((state) => state.initialized);
  const setMoves = useMovesStore((state) => state.setMoves);

  const query = useQuery({ ...defaultMovesQuery(), enabled: !initialized });

  useEffect(() => {
    if (query.data && !initialized) setMoves(query.data);
  }, [query.data, initialized, setMoves]);

  return {
    moves,
    isPending: !initialized && query.isPending,
    isError: !initialized && query.isError,
    error: query.error,
    refetch: query.refetch,
  };
}
