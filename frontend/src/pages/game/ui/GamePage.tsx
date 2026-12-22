import { Button } from "@/shared/ui";
import { GameBoard } from "@/widgets/game-board";
// import { useQuery } from "@tanstack/react-query";

import { NotebookText, Settings } from "lucide-react";

export function GamePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-8 px-4">
      <h1 className="font-game text-3xl text-amber-4-700 drop-shadow-[0_4px_0_#b45309] sm:text-4xl">
        Fair RPS
      </h1>
      <p className="text-slate-100 font-game">
        Честная игра с любым числом ходов
      </p>

      <GameBoard />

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
