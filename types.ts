
export type Choice = 'Rock' | 'Paper' | 'Scissors';

export type GameResult = 'Win' | 'Loss' | 'Draw';

export interface RoundRecord {
  id: string;
  userChoice: Choice;
  aiChoice: Choice;
  result: GameResult;
  timestamp: number;
}

export interface AIResponse {
  aiChoice: Choice;
  commentary: string;
}

export interface GameState {
  userScore: number;
  aiScore: number;
  history: RoundRecord[];
  isPending: boolean;
  currentResult: RoundRecord | null;
}
