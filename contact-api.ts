import { appendFile } from "fs/promises";
import path from "path";
import type { Connect, Plugin } from "vite";

export const MESSAGES_FILE = "contact-messages.jsonl";
const MAX_BYTES = 100_000;

const isFilled = (value: unknown): value is string =>
  typeof value === "string" && value.trim() !== "";

// Stores contact form messages, one JSON object per line.
export const contactApi = (): Plugin => {
  const handler: Connect.NextHandleFunction = async (req, res) => {
    const reply = (status: number) => {
      res.statusCode = status;
      res.end();
    };
    if (req.method !== "POST") return reply(405);
    try {
      const chunks: Buffer[] = [];
      let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > MAX_BYTES) return reply(413);
        chunks.push(chunk);
      }
      let data;
      try {
        data = JSON.parse(Buffer.concat(chunks).toString("utf8"));
      } catch {
        return reply(400);
      }
      const { name, email, message } = data ?? {};
      if (![name, email, message].every(isFilled)) return reply(400);
      const entry = { receivedAt: new Date().toISOString(), name, email, message };
      await appendFile(path.resolve(__dirname, MESSAGES_FILE), JSON.stringify(entry) + "\n");
      reply(201);
    } catch (error) {
      console.error("Failed to store contact message", error);
      reply(500);
    }
  };
  return {
    name: "contact-api",
    configureServer(server) {
      server.middlewares.use("/api/contact", handler);
    },
    configurePreviewServer(server) {
      server.middlewares.use("/api/contact", handler);
    },
  };
};
