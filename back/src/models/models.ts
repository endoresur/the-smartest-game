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
  SHOT_IN_THE_DARK = "SHOT_IN_THE_DARK",
  THINK_EVERY_DAY = "THINK_EVERY_DAY",
  TRADITIONS = "TRADITIONS",
  MILLION = "MILLION",
  WHAT_WHERE = "WHAT_WHERE",
}

export interface Question {
  id: number;
  text: string;
  score: number;
  answer: string;
  variants?: string[];
}
