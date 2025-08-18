import { io, Socket } from "socket.io-client";

// Resolve backend automatically for dev (5173/5174 → 3000)
function resolveBackend(): string {
  const env = (import.meta as any).env;
  if (env?.VITE_BACKEND_URL && env.VITE_BACKEND_URL !== "") return env.VITE_BACKEND_URL;

  const host = window.location.hostname || "localhost";
  const protocol = window.location.protocol === "https:" ? "https:" : "http:";
  // default dev port for backend:
  return `${protocol}//${host}:3000`;
}

const URL = resolveBackend();

export const socket: Socket = io(URL, {
  transports: ["websocket", "polling"], // allow fallback
  withCredentials: true,
  path: "/socket.io",
});

// Helpful diagnostics in dev
socket.on("connect", () => console.log("[socket] connected", socket.id));
socket.on("connect_error", (err) => console.error("[socket] connect_error", err.message));
socket.on("error", (err) => console.error("[socket] error", err));
socket.io.on("reconnect_attempt", (n) => console.log("[socket] reconnect_attempt", n));
