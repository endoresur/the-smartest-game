import { GameMode } from "./models";

export interface LoginRequest {
  teamName: string;
}

export interface LoginResponse {
  teamId: string;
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
