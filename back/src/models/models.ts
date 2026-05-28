export type Team = {
  id: string;
  name: string;
  score: number;
};

export type RedButtonEntry = {
  teamId: string;
  taemName: string;
  text?: string;
  timestamp: number;
};

export enum GameMode {
  BUTTON = "BUTTON",
  INPUT = "INPUT",
  CHOICE = "CHOICE",
}

export enum GameSections {
  TRUE_CRIME = "TRUE_CRIME",
  CINEMA = "CINEMA",
  ANSWER_AT_RANDOM = "ANSWER_AT_RANDOM",
  MUSIC = "MUSIC",
  CONSPIRACY = "CONSPIRACY",
  TRADITIONS = "TRADITIONS",
}

export interface Question {
  id: number;
  text: string;
  score: number;
  answer: string;
  variants?: string[];
}
