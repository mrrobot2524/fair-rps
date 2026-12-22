import type { Move } from "@/entities/move";
import { Button } from "@/shared/ui";

interface MovesEditorProps {
  moves: Move[];
  error: string | null;
  onAdd: (count?: number) => void;
  onRemove: (id: string) => void;
  onRename: (id: string, name: string) => void;
}

export function MovesEditor({
  moves,
  error,
  onAdd,
  onRemove,
  onRename,
}: MovesEditorProps) {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-slate-400">
        Порядок задаёт правила: каждый ход бьёт половину ходов перед собой (по
        кругу) и проигрывает половине ходов после себя.
      </p>

      <ol className="flex flex-col gap-2">
        {moves.map((move, index) => (
          <li key={move.id} className="flex items-center gap-2">
            <span className="w-6 text-right text-sm text-slate-500">
              {index + 1}.
            </span>
            <input
              value={move.name}
              onChange={(e) => onRename(move.id, e.target.value)}
              maxLength={30}
              className="flex-1 rounded-lg bg-slate-800 px-3 py-2 ring-1 ring-slate-600 outline-none focus:ring-2 focus:ring-amber-400"
            />
            <Button
              variant="ghost"
              className="px-3 py-2"
              aria-label={`Удалить ${move.name}`}
              onClick={() => onRemove(move.id)}
            >
              ✕
            </Button>
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" onClick={() => onAdd(1)}>
          + 1 ход
        </Button>
        <Button variant="secondary" onClick={() => onAdd(2)}>
          + 2 хода
        </Button>
      </div>

      <p className={`text-sm ${error ? "text-red-400" : "text-emerald-400"}`}>
        {error ?? `Всё в порядке: ${moves.length} ходов.`}
      </p>
    </div>
  );
}
