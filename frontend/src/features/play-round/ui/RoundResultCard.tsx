import type { ReactNode } from "react";
import { Button, Card } from "@/shared/ui";
import type { Outcome, RoundResult } from "@/entities/move/round";

const TEXT: Record<Outcome, string> = {
  Win: "Победа",
  Lose: "Поражение",
  Draw: "Ничья",
};

interface RoundResultCardProps {
  result: RoundResult;
  onPlayAgain: () => void;
  children?: ReactNode;
}

export function RoundResultCard({
  result,
  onPlayAgain,
  children,
}: RoundResultCardProps) {
  return (
    <Card className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <p className="text-2xl font-semibold">{TEXT[result.result]}</p>
        <p className="text-sm text-muted">
          Вы: <span className="text-fg">{result.playerMove}</span> · Компьютер:{" "}
          <span className="text-fg">{result.computerMove}</span>
        </p>
      </div>

      <Button className="self-start" onClick={onPlayAgain}>
        Сыграть ещё
      </Button>

      {children}
    </Card>
  );
}
