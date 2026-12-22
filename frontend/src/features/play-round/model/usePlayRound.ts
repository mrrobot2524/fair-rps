import { roundApi } from "@/entities/move/round";
import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect } from "react";

export type RoundPhase =
  | "starting"
  | "ready"
  | "playing"
  | "finished"
  | "error";

export function usePlayRound(moveNames: string[]) {
  const start = useMutation({
    mutationKey: ["round", "start"],
    mutationFn: roundApi.start,
  });

  const play = useMutation({
    mutationKey: ["round", "play"],
    mutationFn: ({
      roundId,
      moveIndex,
    }: {
      roundId: string;
      moveIndex: number;
    }) => roundApi.play(roundId, moveIndex),
  });

  const { mutate: startRound } = start;
  const { mutate: playMove, reset: resetPlay } = play;

  const movesKey = moveNames.join("\n");

  const newRound = useCallback(() => {
    if (movesKey === "") return;
    resetPlay();
    startRound(movesKey.split("\n"));
  }, [movesKey, startRound, resetPlay]);

  useEffect(() => {
    newRound();
  }, [newRound]);

  const choose = (moveIndex: number) => {
    if (!start.data || play.isPending || play.data) return;
    playMove({ roundId: start.data.roundId, moveIndex });
  };

  let phase: RoundPhase;
  if (start.isError || play.isError) phase = "error";
  else if (play.data) phase = "finished";
  else if (play.isPending) phase = "playing";
  else if (start.data && !start.isPending) phase = "ready";
  else phase = "starting";

  return {
    phase,
    hmac: start.data?.hmac,
    result: play.data,
    error: start.error ?? play.error,
    choose,
    newRound,
  };
}
