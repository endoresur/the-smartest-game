import express from "express";
import cors from "cors";
import { SSEManager } from "../sseManager";

export class App {
  public app: express.Express;
  public sse: SSEManager;

  constructor(PORT: number) {
    this.app = express();
    this.app.use(cors());
    this.app.use(express.json());
    this.sse = new SSEManager();

    this.app.listen(PORT, () => {
      console.log(`SSE server running on http://localhost:${PORT}`);
    });
  }
}
