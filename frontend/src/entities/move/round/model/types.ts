export type Outcome = "Win" | "Lose" | "Draw";

export interface RoundStart {
  roundId: string;
  hmac: string;
}

export interface RoundResult {
  playerMove: string;
  computerMove: string;
  result: Outcome;
  key: string;
  hmac: string;
}
