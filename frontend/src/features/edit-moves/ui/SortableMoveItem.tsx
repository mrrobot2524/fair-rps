import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Move } from "@/entities/move";
import { Button } from "@/shared/ui";

interface SortableMoveItemProps {
  move: Move;
  index: number;
  beatsNames: string[];
  onRemove: (id: string) => void;
  onRename: (id: string, name: string) => void;
}

export function SortableMoveItem({
  move,
  index,
  beatsNames,
  onRemove,
  onRename,
}: SortableMoveItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: move.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-2 rounded-xl p-1 ${isDragging ? "relative z-10 bg-slate-800 shadow-lg ring-2 ring-amber-400" : ""}`}
    >
      <button
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        type="button"
        aria-label={`Перетащить ${move.name}`}
        className="cursor-grab touch-none rounded px-1 text-slate-500 hover:text-slate-200 active:cursor-grabbing"
      >
        ⠿
      </button>
      <span className="w-6 text-right text-sm text-slate-500">
        {index + 1}.
      </span>
      <div className="flex flex-1 flex-col">
        <input
          value={move.name}
          onChange={(e) => onRename(move.id, e.target.value)}
          maxLength={30}
          className="rounded-lg bg-slate-800 px-3 py-2 ring-1 ring-slate-600 outline-none focus:ring-2 focus:ring-amber-400"
        />
        {beatsNames.length > 0 && (
          <span className="mt-1 pl-1 text-xs text-slate-500">
            бьёт: {beatsNames.join(", ")}
          </span>
        )}
      </div>
      <Button
        variant="ghost"
        className="px-3 py-2"
        aria-label={`Удалить ${move.name}`}
        onClick={() => onRemove(move.id)}
      >
        ✕
      </Button>
    </li>
  );
}
