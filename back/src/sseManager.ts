import { Request, Response } from "express";
import { StatePayload } from "./types";

type Client = {
  id: string;
  res: Response;
};

export class SSEManager {
  private clients: Map<string, Client> = new Map();

  addClient(id: string, res: Response) {
    this.clients.set(id, { id, res });
  }

  removeClient(id: string) {
    const c = this.clients.get(id);
    if (!c) return;
    try {
      c.res.end();
    } catch {}
    this.clients.delete(id);
  }

  broadcast(event: string | null, data: StatePayload) {
    const payload = JSON.stringify(data);
    for (const [id, client] of this.clients) {
      try {
        // Optional: support named events
        if (event) {
          client.res.write(`event: ${event}\n`);
        }
        client.res.write(`data: ${payload}\n\n`);
      } catch (e) {
        // remove disconnected clients
        this.clients.delete(id);
      }
    }
  }

  clientCount() {
    return this.clients.size;
  }

  // Keepalive to avoid proxies closing idle connections
  startKeepAlive(intervalMs = 25000) {
    setInterval(() => {
      for (const [id, client] of this.clients) {
        try {
          client.res.write(`: keep-alive\n\n`); // comment line - works as heartbeat
        } catch {
          this.clients.delete(id);
        }
      }
    }, intervalMs);
  }
}
