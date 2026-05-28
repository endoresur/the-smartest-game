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
  TRUE_CRIME = "TRUE_CRIME",
  CINEMA = "CINEMA",
  ANSWER_AT_RANDOM = "ANSWER_AT_RANDOM",
  MUSIC = "MUSIC",
  CONSPIRACY = "CONSPIRACY",
  TRADITIONS = "TRADITIONS",
}

export const gameSectionsNames: Record<GameSections, string> = {
  [GameSections.TRUE_CRIME]: "Трукрайм",
  [GameSections.CINEMA]: "Кино",
  [GameSections.ANSWER_AT_RANDOM]: "Пальцем в небо",
  [GameSections.MUSIC]: "Музыка",
  [GameSections.CONSPIRACY]: "Теории заговора",
  [GameSections.TRADITIONS]: "Традиционные ценности",
};

export interface Question {
  id: number;
  text: string;
  score: number;
  answer: string;
  variants?: string[];
}
