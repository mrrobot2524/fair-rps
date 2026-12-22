import { BookOpen, Settings } from "lucide-react";
import { useState } from "react";
import { GameBoard } from "@/widgets/game-board";
import { SettingsDialog } from "@/widgets/settings-dialog";
import { Button } from "@/shared/ui";
import { RulesDialog } from "@/widgets/rules-dialog";

export function GamePage() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);

  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col gap-8 px-4 py-6">
      <header className="flex items-center justify-between">
        <h1 className="text-lg font-semibold">Fair RPS</h1>
        <nav className="flex gap-1">
          <Button variant="ghost" onClick={() => setRulesOpen(true)}>
            <BookOpen size={16} /> Правила
          </Button>
          <Button variant="ghost" onClick={() => setSettingsOpen(true)}>
            <Settings size={16} /> Настройки
          </Button>
        </nav>
      </header>

      <main>
        <GameBoard />
      </main>

      <SettingsDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
      <RulesDialog open={rulesOpen} onClose={() => setRulesOpen(false)} />
    </div>
  );
}
