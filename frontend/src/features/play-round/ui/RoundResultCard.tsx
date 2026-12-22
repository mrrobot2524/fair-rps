import type { ReactNode } from "react";
import { Button, Card } from "@/shared/ui";
import type { Outcome, RoundResult } from "@/entities/move/round";

const outcomeView: Record<Outcome, { text: string; className: string }> = {
  Win: { text: "Победа!", className: "text-emerald-400" },
  Lose: { text: "Поражение", className: "text-red-400" },
  Draw: { text: "Ничья", className: "text-amber-300" },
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
  const view = outcomeView[result.result];

  return (
    <Card className="flex w-full flex-col items-center gap-4 text-center">
      <p className={`font-game text-2xl ${view.className}`}>{view.text}</p>

      <div className="grid w-full grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-800 p-3">
          <p className="text-xs text-slate-400">Ваш ход</p>
          <p className="text-lg font-bold">{result.playerMove}</p>
        </div>
        <div className="rounded-xl bg-slate-800 p-3">
          <p className="text-xs text-slate-400">Ход компьютера</p>
          <p className="text-lg font-bold">{result.computerMove}</p>
        </div>
      </div>

      <div className="w-full text-left text-xs">
        <p className="text-slate-400">Ключ HMAC:</p>
        <p className="font-mono break-all text-sky-400">{result.key}</p>
      </div>

      {children}

      <Button onClick={onPlayAgain}>Сыграть ещё</Button>
    </Card>
  );
}
