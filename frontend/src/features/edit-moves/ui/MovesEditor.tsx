import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { beats, type Move } from "@/entities/move";
import { Button } from "@/shared/ui";
import { SortableMoveItem } from "./SortableMoveItem";

interface MovesEditorProps {
  moves: Move[];
  error: string | null;
  onAdd: (count?: number) => void;
  onRemove: (id: string) => void;
  onRename: (id: string, name: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
}

export function MovesEditor({
  moves,
  error,
  onAdd,
  onRemove,
  onRename,
  onReorder,
}: MovesEditorProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const names = moves.map((m) => m.name);
  const showRules = error === null;

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    const from = moves.findIndex((m) => m.id === active.id);
    const to = moves.findIndex((m) => m.id === over.id);
    onReorder(from, to);
  };

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted">
        Порядок задаёт правила: ход бьёт половину ходов перед собой (по кругу) и
        проигрывает остальным. Меняйте порядок перетаскиванием.
      </p>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={moves.map((m) => m.id)}
          strategy={verticalListSortingStrategy}
        >
          <ol className="flex max-h-[50vh] flex-col gap-1 overflow-y-auto pr-1">
            {moves.map((move, index) => (
              <SortableMoveItem
                key={move.id}
                move={move}
                index={index}
                beatsNames={showRules ? beats(names, index) : []}
                onRemove={onRemove}
                onRename={onRename}
              />
            ))}
          </ol>
        </SortableContext>
      </DndContext>

      <div className="flex flex-wrap items-center gap-2">
        <Button variant="secondary" onClick={() => onAdd(1)}>
          + 1 ход
        </Button>
        <Button variant="secondary" onClick={() => onAdd(2)}>
          + 2 хода
        </Button>
        <span
          className={`ml-auto text-sm ${error ? "text-danger" : "text-muted"}`}
        >
          {error ?? `Ходов: ${moves.length}`}
        </span>
      </div>

      <p className={`text-sm ${error ? "text-red-400" : "text-emerald-400"}`}>
        {error ?? `Всё в порядке: ${moves.length} ходов.`}
      </p>
    </div>
  );
}
