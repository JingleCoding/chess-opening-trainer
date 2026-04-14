export interface OpeningNode {
  move: string;
  comment?: string;
  isMainLine: boolean;
  children: OpeningNode[];
}

export interface Opening {
  id: string;
  name: string;
  eco: string;
  description: string;
  forColor: 'white' | 'black' | 'both';
  root: OpeningNode;
}

export type PlayerColor = 'white' | 'black';
export type GameMode = 'learn' | 'quiz' | 'freeplay';
export type AppScreen = 'home' | 'color' | 'opening' | 'mode' | 'game';

export interface FeedbackState {
  type: 'correct' | 'wrong' | 'hint' | null;
  message: string;
  hintMoves: string[];
}
