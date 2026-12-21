import { useMoves } from "@/entities/move";
import { Button } from "@/shared/ui";
// import { useQuery } from "@tanstack/react-query";

import {
  NotebookText,
  Scissors,
  ScrollText,
  Settings,
  Stone,
} from "lucide-react";

export function GamePage() {
  const { moves, isPending, isError, error } = useMoves();

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-8 px-4">
      <h1 className="font-game text-3xl text-amber-4-700 drop-shadow-[0_4px_0_#b45309] sm:text-4xl">
        Fair RPS
      </h1>
      <p className="text-slate-100 font-game">
        Честная игра с любым числом ходов
      </p>

      {isPending && (
        <p className="animate-pulse text-slate-400">Загрузка ходов ...</p>
      )}

      {isError && (
        <div className="flex flex-col items-center gap-3">
          <p className="text-red-400">{error?.message}</p>
          <Button variant="secondary">Повторить</Button>
        </div>
      )}

      {moves.length > 0 && (
        <>
          <div className="flex flex-wrap justify-center gap-3">
            {moves.map((move) => (
              <Button
                className="flex flex-wrap justify-center items-center gap-2"
                key={move.id}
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
          <p className="text-sm text-slate-500">Ходов в игре: {moves.length}</p>
        </>
      )}

      <div className="flex gap-3">
        <Button
          variant="secondary"
          className="flex flex-wrap justify-center items-center gap-2"
        >
          <Settings />
          Настройка
        </Button>
        <Button
          variant="ghost"
          className="flex flex-wrap justify-center items-center gap-2"
        >
          <NotebookText />
          Правила
        </Button>
      </div>
    </main>
  );
}
