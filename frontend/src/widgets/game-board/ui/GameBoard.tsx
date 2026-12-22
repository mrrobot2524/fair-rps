import { MoveGlyph, useMoves } from "@/entities/move";
import { usePlayRound } from "@/features/play-round/model/usePlayRound";
import { HmacCommitment } from "@/features/play-round/ui/HmacCommitment";
import { RoundResultCard } from "@/features/play-round/ui/RoundResultCard";
import { VerifyFairness } from "@/features/verify-fairness";
import { Button, Card } from "@/shared/ui";

export function GameBoard() {
  const { moves, isPending, isError, error, refetch } = useMoves();
  const round = usePlayRound(moves.map((m) => m.name));

  if (isPending) return <p className="text-sm text-muted">Загрузка…</p>;

  if (isError || round.phase === "error") {
    const message = isError ? error?.message : round.error?.message;
    return (
      <div className="flex flex-col items-start gap-3">
        <p className="text-sm text-danger">{message}</p>
        <Button
          variant="secondary"
          onClick={() => (isError ? refetch() : round.newRound())}
        >
          Повторить
        </Button>
      </div>
    );
  }

  if (round.phase === "finished" && round.result) {
    return (
      <RoundResultCard result={round.result} onPlayAgain={round.newRound}>
        <VerifyFairness
          key={round.result.key}
          hmacKey={round.result.key}
          computerMove={round.result.computerMove}
          expectedHmac={round.result.hmac}
        />
      </RoundResultCard>
    );
  }

  const canChoose = round.phase === "ready";

  return (
    <Card className="flex flex-col gap-6">
      <HmacCommitment hmac={round.hmac} />

      <div className="flex flex-col gap-3">
        <p className="text-sm font-medium">Ваш ход</p>
        <div className="flex flex-wrap gap-2">
          {moves.map((move, index) => (
            <Button
              key={move.id}
              variant="secondary"
              disabled={!canChoose}
              onClick={() => round.choose(index)}
            >
              <MoveGlyph name={move.name} />
              {move.name}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  );
}
