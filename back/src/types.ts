export enum AppState {
  STATE1 = "STATE1",
  STATE2 = "STATE2",
  STATE3 = "STATE3",
}

export type StatePayload = {
  state: AppState;
  timestamp: string; // ISO string
  // можно добавить поле meta?: Record<string, any>
};

export type Nullable<T> = T | null;
