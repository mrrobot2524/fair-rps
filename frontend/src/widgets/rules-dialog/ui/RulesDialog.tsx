import { judge, useMovesStore, type Move } from "@/entities/move";
import { Dialog } from "@/shared/ui";

const CELL = {
  Win: { text: "Победа", className: "font-medium text-fg" },
  Lose: { text: "Поражение", className: "text-muted" },
  Draw: { text: "Ничья", className: "text-muted" },
} as const;

interface RulesDialogProps {
  open: boolean;
  onClose: () => void;
}

export function RulesDialog({ open, onClose }: RulesDialogProps) {
  return (
    <Dialog open={open} onClose={onClose} title="Правила" wide>
      <RulesContent />
    </Dialog>
  );
}

function RulesContent() {
  const moves = useMovesStore((state) => state.moves);

  return (
    <div className="flex flex-col gap-6 text-sm">
      <section className="flex flex-col gap-2">
        <h3 className="font-semibold">Кто кого бьёт</h3>
        <p className="text-muted">
          Ходы стоят по кругу в порядке из настроек. Каждый ход бьёт половину
          ходов перед собой и проигрывает половине ходов после себя. Строка —
          ваш ход, столбец — ход компьютера.
        </p>
        <RulesTable moves={moves} />
      </section>

      <section className="flex flex-col gap-2">
        <h3 className="font-semibold">Почему компьютер не жульничает</h3>
        <ol className="flex list-decimal flex-col gap-1 pl-5 text-muted">
          <li>
            До вашего хода компьютер выбирает свой ход и создаёт случайный
            секретный ключ.
          </li>
          <li>
            Он показывает HMAC-SHA256 от своего хода и ключа. По нему ход узнать
            нельзя.
          </li>
          <li>После вашего хода компьютер раскрывает свой ход и ключ.</li>
          <li>
            Вы сами пересчитываете HMAC («Проверить честность» или команда
            openssl). Если он совпал с показанным до хода, ход не меняли.
          </li>
        </ol>
      </section>
    </div>
  );
}

function RulesTable({ moves }: { moves: Move[] }) {
  return (
    <div className="overflow-x-auto rounded-md border border-line">
      <table className="w-full border-collapse text-xs">
        <thead>
          <tr className="bg-neutral-50">
            <th className="border-b border-line px-3 py-2 text-left font-medium whitespace-nowrap text-muted">
              <span className="block">Компьютер →</span>
              <span className="block">Вы ↓</span>
            </th>
            {moves.map((move) => (
              <th
                key={move.id}
                scope="col"
                className="border-b border-line px-3 py-2 text-left font-medium whitespace-nowrap"
              >
                {move.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {moves.map((row, i) => (
            <tr key={row.id} className="border-b border-line last:border-0">
              <th
                scope="row"
                className="px-3 py-2 text-left font-medium whitespace-nowrap"
              >
                {row.name}
              </th>
              {moves.map((col, j) => {
                const cell = CELL[judge(moves.length, i, j)];
                return (
                  <td
                    key={col.id}
                    className={`px-3 py-2 whitespace-nowrap ${cell.className}`}
                  >
                    {cell.text}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
