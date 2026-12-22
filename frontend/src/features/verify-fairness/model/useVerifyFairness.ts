import { useMutation } from "@tanstack/react-query";
import { hmacSha256Hex } from "@/shared/lib";

interface VerifyInput {
  key: string;
  message: string;
  expected: string;
}

export interface VerifyResult {
  computed: string;
  ok: boolean;
}

export function useVerifyFairness() {
  return useMutation({
    mutationKey: ["verify-fairness"],
    mutationFn: async ({
      key,
      message,
      expected,
    }: VerifyInput): Promise<VerifyResult> => {
      const computed = await hmacSha256Hex(key, message);
      return { computed, ok: computed === expected.toLowerCase() };
    },
  });
}
