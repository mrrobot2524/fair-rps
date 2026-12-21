import { Button } from "@/shared/ui";
import { NotebookText, Settings } from "lucide-react";

export function GamePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-center justify-center gap-8 px-4">
      <h1 className="font-game text-3xl text-amber-400 drop-shadow-[0_4px_0_#b45309] sm:text-4xl">
        Fair RPS
      </h1>
      <p className="text-slate-100">Честная игра с любым числом ходов</p>

      <div className="flex flex-wrap justify-center gap-3">
        <Button>Камень</Button>
        <Button>Бумага</Button>
        <Button>Ножница</Button>
      </div>

      <div className="flex gap-3">
        <Button variant="secondary">
          <Settings />
          Настройка
        </Button>
        <Button variant="ghost">
          <NotebookText />
          Правила
        </Button>
      </div>
    </main>
  );
}
