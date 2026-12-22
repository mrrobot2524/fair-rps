import { ShieldAlert, ShieldCheck } from "lucide-react";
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
    <details className="border-t border-line pt-4 text-sm">
      <summary className="cursor-pointer text-muted hover:text-fg">
        Проверить честность
      </summary>

      <div className="mt-4 flex flex-col gap-4">
        <dl className="grid gap-1 font-mono text-xs break-all">
          <dt className="text-muted">ключ</dt>
          <dd className="mb-2">{hmacKey}</dd>
          <dt className="text-muted">HMAC до хода</dt>
          <dd>{expectedHmac}</dd>
          {verify.data && (
            <>
              <dt className="mt-2 text-muted">HMAC сейчас</dt>
              <dd>{verify.data.computed}</dd>
            </>
          )}
        </dl>

        <div className="flex flex-wrap items-end gap-2">
          <label className="flex flex-1 flex-col gap-1 text-xs text-muted">
            Ход
            <input
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                verify.reset();
              }}
              className="rounded-md border border-line px-3 py-2 text-sm text-fg outline-none focus:border-neutral-400"
            />
          </label>
          <Button
            variant="secondary"
            onClick={check}
            disabled={verify.isPending}
          >
            Посчитать HMAC
          </Button>
        </div>

        {verify.isError && (
          <p className="text-danger">{verify.error.message}</p>
        )}

        {verify.data && (
          <p
            className={`flex items-center gap-2 ${verify.data.ok ? "text-fg" : "text-danger"}`}
          >
            {verify.data.ok ? (
              <ShieldCheck size={16} />
            ) : (
              <ShieldAlert size={16} />
            )}
            {verify.data.ok
              ? "Совпадает: ход не меняли."
              : "Не совпадает: с этим ходом HMAC другой."}
          </p>
        )}

        <div className="flex flex-col gap-1">
          <p className="text-xs text-muted">В терминале:</p>
          <pre className="rounded-md bg-neutral-100 p-3 font-mono text-xs whitespace-pre-wrap break-all">
            {`echo -n "${computerMove}" | openssl dgst -sha256 -mac HMAC -macopt hexkey:${hmacKey}`}
          </pre>
        </div>
      </div>
    </details>
  );
}
