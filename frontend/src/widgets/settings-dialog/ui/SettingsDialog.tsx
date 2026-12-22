import { useQuery } from "@tanstack/react-query";
import { defaultMovesQuery } from "@/entities/move";
import { MovesEditor, useMovesDraft } from "@/features/edit-moves";
import { Button, Dialog } from "@/shared";

interface SettingsDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SettingsDialog({ open, onClose }: SettingsDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} title="Настройки">
      <SettingsContent onClose={onClose} />
    </Dialog>
  );
}

function SettingsContent({ onClose }: { onClose: () => void }) {
  const { draft, error, add, remove, rename, reorder, reset, save } =
    useMovesDraft();
  const { data: defaults } = useQuery(defaultMovesQuery());

  const handleSave = () => {
    if (save()) onClose();
  };

  return (
    <>
      <MovesEditor
        moves={draft}
        error={error}
        onAdd={add}
        onRemove={remove}
        onRename={rename}
        onReorder={reorder}
      />

      <div className="flex flex-wrap justify-between gap-2 border-t border-slate-700 pt-4">
        <Button
          variant="ghost"
          disabled={!defaults}
          onClick={() => defaults && reset(defaults)}
        >
          По умолчанию
        </Button>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={onClose}>
            Отмена
          </Button>
          <Button disabled={error !== null} onClick={handleSave}>
            Сохранить
          </Button>
        </div>
      </div>
    </>
  );
}
