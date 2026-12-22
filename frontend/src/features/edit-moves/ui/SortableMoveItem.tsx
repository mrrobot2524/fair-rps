import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, X } from "lucide-react";
import type { Move } from "@/entities/move";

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
      className={`flex items-start gap-2 rounded-md py-1 ${isDragging ? "relative z-10 bg-surface shadow-md" : ""}`}
    >
      <button
        ref={setActivatorNodeRef}
        {...attributes}
        {...listeners}
        type="button"
        aria-label={`Перетащить ${move.name}`}
        className="mt-2 cursor-grab touch-none text-muted hover:text-fg active:cursor-grabbing"
      >
        <GripVertical size={18} aria-hidden />
      </button>
      <span className="mt-2 w-5 text-right text-sm text-muted tabular-nums">
        {index + 1}
      </span>
      <div className="flex flex-1 flex-col">
        <input
          value={move.name}
          onChange={(e) => onRename(move.id, e.target.value)}
          maxLength={30}
          aria-label={`Название хода ${index + 1}`}
          className="rounded-md border border-line px-3 py-2 outline-none focus:border-neutral-400"
        />
        {beatsNames.length > 0 && (
          <div className="mt-1.5 flex flex-wrap items-center gap-1 text-xs text-muted">
            бьёт
            {beatsNames.map((name) => (
              <span
                key={name}
                className="rounded bg-neutral-100 px-1.5 py-0.5 text-fg"
              >
                {name}
              </span>
            ))}
          </div>
        )}
      </div>
      <button
        type="button"
        aria-label={`Удалить ${move.name}`}
        onClick={() => onRemove(move.id)}
        className="mt-1 rounded-md p-1.5 text-muted hover:bg-neutral-100 hover:text-fg"
      >
        <X size={16} aria-hidden />
      </button>
    </li>
  );
}
