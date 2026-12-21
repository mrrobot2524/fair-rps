import { http } from "@/shared/api";
import type { RoundResult, RoundStart } from "../model/types";

export const roundApi = {
  start: (moves: string[]) => http.post<RoundStart>("/rounds", moves),

  play: (roundId: string, moveIndex: number) =>
    http.post<RoundResult>(`/rounds/${roundId}/move`, { moveIndex }),
};
