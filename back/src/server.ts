import express from "express";
import cors from "cors";
import { randomUUID } from "crypto";
import { SSEManager } from "./sseManager";
import { AppState, StatePayload } from "./types";
import { App } from "./app/App";
import { questions, redButtonQueue, setGameMode, teams } from "./store/Store";
import {
  AddAnswerRequest,
  ChangeModeRequest,
  DeleteQueueRequest,
  LoginRequest,
  LoginResponse,
  Scoreboard,
  ScoreChangeRequest,
} from "./models/commonModels";
import { GameMode } from "./models/models";

// const app = express();
// app.use(cors());
// app.use(express.json());

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
const appClass = new App(PORT);

const app = appClass.app;

// In-memory current state
let currentState: AppState = AppState.STATE1;

const sse = new SSEManager();
sse.startKeepAlive(5000); // heartbeat каждые 5s

function createPayload(state: AppState): StatePayload {
  return { state, timestamp: new Date().toISOString() };
}

// // SSE endpoint
// app.get("/events", (req, res) => {
//   // Set headers required for SSE
//   res.setHeader("Content-Type", "text/event-stream;charset=utf-8");
//   res.setHeader("Cache-Control", "no-cache, no-transform");
//   res.setHeader("Connection", "keep-alive");
//   // Allow CORS credentials if needed - handled by cors middleware

//   res.flushHeaders?.();

//   const clientId = randomUUID();
//   sse.addClient(clientId, res);

//   const initPayload = createPayload(currentState);
//   res.write(`event: init\n`);
//   res.write(`data: ${JSON.stringify(initPayload)}\n\n`);

//   req.on("close", () => {
//     sse.removeClient(clientId);
//   });
// });

// // GET current state (optional)
// app.get("/state", (req, res) => {
//   res.json(createPayload(currentState));
// });

// // POST to change state
// app.post("/state", (req, res) => {
//   const { state } = req.body as { state?: string };
//   console.log(state);

//   if (!state || !Object.values(AppState).includes(state as AppState)) {
//     return res.status(400).json({
//       error: "Invalid state. Allowed: " + Object.values(AppState).join(", "),
//     });
//   }

//   const newState = state as AppState;
//   if (newState === currentState) {
//     // still broadcast if desired, but we can return 200
//     return res.status(200).json({ ok: true, state: currentState });
//   }

//   currentState = newState;
//   const payload = createPayload(currentState);

//   // Broadcast to all connected SSE clients
//   sse.broadcast("state-change", payload);

//   res.status(200).json({ ok: true, state: currentState });
// });

// // health
// app.get("/health", (req, res) => {
//   res.json({ ok: true, clients: sse.clientCount() });
// });

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/// COMMON
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
app.post("/register", (req, res) => {
  const { teamName } = req.body as LoginRequest;
  const teamNamesArray = Array.from(teams.values());

  if (!teamName || !!teamNamesArray.find((item) => item.name === teamName)) {
    return res.status(400).json({ error: "teamName is required" });
  }

  const teamId = randomUUID();
  teams.set(teamId, { id: teamId, name: teamName, score: 0 });
  // console.log(teams);

  res.json({ teamId: teamId } as LoginResponse);
});

app.post("/login", (req, res) => {
  const { teamName } = req.body as LoginRequest;

  const team = Array.from(teams.values()).find((t) => t.name === teamName);

  // console.log(teamName, team);

  if (!team) {
    return res.status(404).json({ error: "Team not found" });
  }

  res.json({ teamId: team.id } as LoginResponse);
});

app.get("/scoreboard", (req, res) => {
  const result = [...teams.values()]
    .sort((a, b) => b.score - a.score)
    .map(
      (item) =>
        ({
          teamName: item.name,
          teamId: item.id,
          score: item.score,
        } as Scoreboard)
    );

  res.json(result as unknown as Scoreboard[]);
});

app.get("/questions", (req, res) => {
  res.json(questions);
});

app.post("/teamInfo", (req, res) => {
  const {
    data: { teamId },
  } = req.body as { data: { teamId: string } };
  const teamNamesArray = Array.from(teams.values());
  const team = teamNamesArray.find((item) => item.id === teamId);

  // console.log(team);

  res.json({ teamName: team?.name ?? "", score: team?.score ?? 0 });
});

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/// ADMIN
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
app.post("/host/score", (req, res) => {
  const { userId, delta } = req.body as ScoreChangeRequest;

  const taem = teams.get(userId ?? "");
  if (!taem) {
    return res.status(404).json({ error: "Team not found" });
  }

  taem.score += Number(delta);

  res.json({ userId, score: taem.score });
});

app.get("/host/red-button", (req, res) => {
  console.log(redButtonQueue, "redButtonQueue");

  res.json(redButtonQueue);
});

app.delete("/host/red-button", (req, res) => {
  for (let i = redButtonQueue.length - 1; i >= 0; i--) {
    redButtonQueue.splice(i, 1);
  }

  res.json({ ok: true });
});

app.post("/host/mode", (req, res) => {
  const { mode } = req.body as ChangeModeRequest;

  if (!Object.values(GameMode).includes(mode)) {
    return res.status(400).json({ error: "Invalid mode" });
  }

  setGameMode(mode);
  res.json({ mode });
});

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
/// PLAYER
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
app.post("/red-button", (req, res) => {
  const { teamId, text } = req.body as AddAnswerRequest;

  const team = teams.get(teamId);
  if (!team) {
    return res.status(404).json({ error: "Team not found" });
  }

  redButtonQueue.push({
    teamId: team.id,
    taemName: team.name,
    text,
    timestamp: Date.now(),
  });

  // console.log(redButtonQueue);

  res.json({ ok: true });
});
