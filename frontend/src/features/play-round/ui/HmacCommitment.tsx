import { Lock } from "lucide-react";

export function HmacCommitment({ hmac }: { hmac?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="flex items-center gap-1.5 text-sm text-muted">
        <Lock size={14} aria-hidden /> Ход компьютера выбран и запечатан
      </p>
      <p className="font-mono text-xs break-all text-muted">{hmac ?? "…"}</p>
    </div>
  );
}
