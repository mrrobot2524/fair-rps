import { useState } from "react";
import { Button } from "@/shared/ui";
import { useVerifyFairness } from "../model/useVerifyFairness";

interface VerifyFairnessProps {
  hmacKey: string;
  computerMove: string;
  expectedHmac: string;
}

export function VerifyFairness({
  hmacKey,
  computerMove,
  expectedHmac,
}: VerifyFairnessProps) {
  const [message, setMessage] = useState(computerMove);
  const verify = useVerifyFairness();

  const check = () =>
    verify.mutate({ key: hmacKey, message, expected: expectedHmac });

  return (
    <div className="flex w-full flex-col gap-3 rounded-xl bg-slate-800/60 p-4 text-left">
      <p className="text-sm font-bold text-slate-200">Проверка честности</p>

      <label className="flex flex-col gap-1 text-xs text-slate-400">
        Ход для проверки (можно изменить и посмотреть, что будет):
        <input
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            verify.reset();
          }}
          className="rounded-lg bg-slate-900 px-3 py-2 text-sm text-slate-100 ring-1 ring-slate-600 outline-none focus:ring-2 focus:ring-amber-400"
        />
      </label>

      <Button variant="secondary" onClick={check} disabled={verify.isPending}>
        Пересчитать HMAC в браузере
      </Button>

      {verify.isError && (
        <p className="text-sm text-red-400">{verify.error.message}</p>
      )}

      {verify.data && (
        <div className="flex flex-col gap-2 text-xs">
          <div>
            <p className="text-slate-400">Показан до хода:</p>
            <p className="font-mono break-all text-emerald-400">
              {expectedHmac}
            </p>
          </div>
          <div>
            <p className="text-slate-400">Посчитан сейчас:</p>
            <p
              className={`font-mono break-all ${verify.data.ok ? "text-emerald-400" : "text-red-400"}`}
            >
              {verify.data.computed}
            </p>
          </div>
          <p
            className={`text-sm font-bold ${verify.data.ok ? "text-emerald-400" : "text-red-400"}`}
          >
            {verify.data.ok
              ? "✓ Совпадает: компьютер не менял свой ход."
              : "✗ Не совпадает: с таким ходом HMAC был бы другим."}
          </p>
        </div>
      )}

      <details className="text-xs text-slate-400">
        <summary className="cursor-pointer">
          Проверить самостоятельно в терминале
        </summary>
        <pre className="mt-2 overflow-x-auto rounded-lg bg-slate-950 p-3 font-mono whitespace-pre-wrap break-all text-slate-300">
          {`echo -n "${computerMove}" | openssl dgst -sha256 -mac HMAC -macopt hexkey:${hmacKey}`}
        </pre>
      </details>
    </div>
  );
}
