import { useMoves } from "@/entities/move";
import { usePlayRound } from "@/features/play-round/model/usePlayRound";
import { HmacCommitment } from "@/features/play-round/ui/HmacCommitment";
import { RoundResultCard } from "@/features/play-round/ui/RoundResultCard";
import { VerifyFairness } from "@/features/verify-fairness";
import { Button } from "@/shared/ui";
import { Scissors, ScrollText, Stone } from "lucide-react";

export function GameBoard() {
  const { moves, isPending, isError, error, refetch } = useMoves();
  const round = usePlayRound(moves.map((m) => m.name));

  if (isPending)
    return <p className="animate-pulse text-slate-400">Загрузка ходов...</p>;

  if (isError) {
    return (
      <div className="flex flex-col items-center gap-3">
        <p className="text-red-400">{error?.message}</p>
        <Button variant="secondary" onClick={() => refetch()}>
          Повторить
        </Button>
      </div>
    );
  }

  if (round.phase === "error") {
    return (
      <div className="flex flex-col items-center gap-3">
        <p className="text-red-400">{round.error?.message}</p>
        <Button variant="secondary" onClick={round.newRound}>
          Новый раунд
        </Button>
      </div>
    );
  }

  if (round.phase === "finished" && round.result) {
    return (
      <RoundResultCard result={round.result} onPlayAgain={round.newRound}>
        <VerifyFairness
          hmacKey={round.result.key}
          computerMove={round.result.computerMove}
          expectedHmac={round.result.hmac}
        />
      </RoundResultCard>
    );
  }

  const canChoose = round.phase === "ready";

  return (
    <div className="flex w-full flex-col items-center gap-6">
      <HmacCommitment hmac={round.hmac} />

      <p className="text-slate-300">
        {canChoose ? "Ваш ход:" : "Подождите..."}
      </p>

      <div className="flex flex-wrap justify-center gap-3">
        {moves.map((move, index) => (
          <Button
            className="flex flex-wrap justify-center items-center gap-2"
            key={move.id}
            disabled={!canChoose}
            onClick={() => round.choose(index)}
          >
            {move.name === "Камень" ? (
              <>
                <Stone />
                {move.name}
              </>
            ) : move.name === "Бумага" ? (
              <>
                <ScrollText />
                {move.name}
              </>
            ) : (
              <>
                <Scissors />
                {move.name}
              </>
            )}
          </Button>
        ))}
      </div>
    </div>
  );
}
