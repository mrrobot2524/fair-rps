import { Button } from "@/shared";
import { GameBoard } from "@/widgets/game-board";
import { SettingsDialog } from "@/widgets/settings-dialog";
// import { useQuery } from "@tanstack/react-query";

import { NotebookText, Settings } from "lucide-react";
import { useState } from "react";

export function GamePage() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-8 px-4">
      <h1 className="text-3xl sm:text-4xl">Fair RPS</h1>
      <p className="text-slate-100 font-game">
        Честная игра с любым числом ходов
      </p>

      <GameBoard />

      <div className="flex gap-3">
        <Button
          variant="secondary"
          className="flex flex-wrap justify-center items-center gap-2"
          onClick={() => setSettingsOpen(true)}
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
      <SettingsDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </main>
  );
}
