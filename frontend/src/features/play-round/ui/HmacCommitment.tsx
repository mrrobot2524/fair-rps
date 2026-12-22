import { Card } from "@/shared/ui";

interface HmacCommitmentProps {
  hmac?: string;
}

export function HmacCommitment({ hmac }: HmacCommitmentProps) {
  return (
    <Card className="w-full text-center">
      <p className="mb-2 text-sm text-slate-400">
        Компьютер уже выбрал ход и запечатал его (HMAC-SHA256):
      </p>
      <p className="font-mono text-xs break-all text-emerald-400">
        {hmac ?? "генерируется..."}
      </p>
    </Card>
  );
}
