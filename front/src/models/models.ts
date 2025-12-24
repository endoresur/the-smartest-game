export type Team = {
  id: string;
  name: string;
};

export type User = {
  id: string;
  teamId: string;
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

export interface LoginRequest {
  teamName: string;
}

export interface LoginResponse {
  data: {
    teamId: string;
  };
}

export interface Scoreboard {
  teamId: string;
  teamName: string;
  score: number;
}

export interface ScoreChangeRequest {
  delta: number;
  userId?: string;
}

export interface DeleteQueueRequest {
  teamId?: string;
}

export interface ChangeModeRequest {
  mode: GameMode;
}

export interface AddAnswerRequest {
  teamId: string;
  text?: string;
}

export enum GameSections {
  SHOT_IN_THE_DARK = "SHOT_IN_THE_DARK",
  THINK_EVERY_DAY = "THINK_EVERY_DAY",
  TRADITIONS = "TRADITIONS",
  MILLION = "MILLION",
  WHAT_WHERE = "WHAT_WHERE",
}

export const gameSectionsNames: Record<GameSections, string> = {
  [GameSections.SHOT_IN_THE_DARK]: "Пальцем в небо",
  [GameSections.THINK_EVERY_DAY]: "Думаем каждый день",
  [GameSections.TRADITIONS]: "Традиционные ценности",
  [GameSections.MILLION]: "Кто хочет стать зналионером?",
  [GameSections.WHAT_WHERE]: "Что? Где? А?",
};

export interface Question {
  id: number;
  text: string;
  score: number;
  answer: string;
  variants?: string[];
}
