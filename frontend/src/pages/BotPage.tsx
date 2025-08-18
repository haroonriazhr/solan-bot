import { useEffect, useMemo, useState } from "react";
import { Connection, PublicKey, clusterApiUrl } from "@solana/web3.js";

type SysMetrics = {
  cpu: number;
  memory: number;
  latency: number;
  buyTime: string;
  maxBuyTime: string;
  timestamp: number;
};

type BotStatus = {
  running?: boolean;
  autoRestart?: boolean;
  connectedUsers?: number;
  totalProfits?: number;
};

declare global {
  interface Window {
    solana?: {
      isPhantom?: boolean;
      connect: (opts?: any) => Promise<{ publicKey: { toString(): string; toBase58(): string } }>;
      disconnect?: () => Promise<void>;
      isConnected?: boolean;
      publicKey?: { toString(): string; toBase58(): string };
    };
  }
}

const BACKEND = (() => {
  const env = (import.meta as any).env;
  if (env?.VITE_BACKEND_URL && env.VITE_BACKEND_URL !== "") return env.VITE_BACKEND_URL;
  const host = window.location.hostname || "localhost";
  const protocol = window.location.protocol === "https:" ? "https:" : "http:";
  return `${protocol}//${host}:3000`;
})();

const mask = (addr?: string | null) =>
  addr && addr.length > 10 ? `${addr.slice(0, 4)}…${addr.slice(-4)}` : addr ?? "******";
const fmtMb = (mb?: number) => (typeof mb === "number" ? `${mb}MB` : "—");
const fmtPct = (n?: number) => (typeof n === "number" ? `${n.toFixed(1)}%` : "—");
const fmtMs = (n?: number) => (typeof n === "number" ? `${n.toFixed(1)}ms` : "—");

const getSolBalance = async (addr: string) => {
  const r = await fetch(`${BACKEND}/api/wallet-balance?address=${encodeURIComponent(addr)}`, { cache: "no-store" });
  if (!r.ok) {
    const txt = await r.text();
    throw new Error(`Balance fetch failed: ${txt}`);
  }
  const data = await r.json();
  return Number(data.balance) || 0;
};

export default function BotPage() {
  // Wallet
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<number | null>(null);
  const [connecting, setConnecting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [showImportPanel, setShowImportPanel] = useState(false);
  const [importInput, setImportInput] = useState("");
  const [revealAddr, setRevealAddr] = useState(false);

  // Metrics / Bot status
  const [metrics, setMetrics] = useState<SysMetrics | null>(null);
  const [botRunning, setBotRunning] = useState<boolean>(false);
  const [botBusy, setBotBusy] = useState<boolean>(false);

  // ==== BACKEND-SOURCED WALLET STATE ====
  useEffect(() => {
    let dead = false;

    const pollWalletStatus = async () => {
      try {
        const r = await fetch(`${BACKEND}/api/wallet-status`, { credentials: "include" });
        if (!r.ok) return;
        const data = await r.json();
        if (dead) return;

        if (data?.connected && data?.walletAddress) {
          const pk = String(data.walletAddress);
          if (pk !== address) {
            setAddress(pk);
            // refresh balance when backend-sourced address changes
            try {
              const bal = await getSolBalance(pk);
              if (!dead) setBalance(bal);
            } catch {/* ignore */}
          }
        } else {
          // backend says not connected → reflect that
          setAddress(null);
          setBalance(null);
        }
      } catch {/* ignore */}
    };

    // initial + poll
    pollWalletStatus();
    const id = setInterval(pollWalletStatus, 4000);
    return () => {
      dead = true;
      clearInterval(id);
    };
  }, [address]);

  // ==== SYSTEM METRICS ====
  useEffect(() => {
    let cancelled = false;
    const getMetrics = async () => {
      try {
        const r = await fetch(`${BACKEND}/api/system-metrics`, { cache: "no-store" });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const data = (await r.json()) as SysMetrics;
        if (!cancelled) setMetrics(data);
      } catch {
        if (!cancelled) setMetrics(null);
      }
    };
    getMetrics();
    const id = setInterval(getMetrics, 5000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  // ==== BOT STATUS (Start/Stop) ====
  useEffect(() => {
    let stop = false;
    const fetchStatus = async () => {
      try {
        const r = await fetch(`${BACKEND}/api/status`, { cache: "no-store" });
        if (!r.ok) return;
        const data = (await r.json()) as BotStatus;
        if (!stop) setBotRunning(!!data?.running);
      } catch {/* ignore */}
    };
    fetchStatus();
    const id = setInterval(fetchStatus, 3000);
    return () => { stop = true; clearInterval(id); };
  }, []);

  const toggleBot = async () => {
    setBotBusy(true);
    try {
      const url = botRunning ? "/api/stop" : "/api/start";
      await fetch(`${BACKEND}${url}`, { method: "POST" });
      // refresh status right away
      const r = await fetch(`${BACKEND}/api/status`, { cache: "no-store" });
      if (r.ok) {
        const s = (await r.json()) as BotStatus;
        setBotRunning(!!s?.running);
      }
    } catch {/* ignore */} 
    finally {
      setBotBusy(false);
    }
  };

  // ==== WALLET CONNECT/DISCONNECT ====
  const persistToBackend = async (pubkey: string, bal: number | null, walletType: "phantom" | "manual") => {
    try {
      await fetch(`${BACKEND}/api/connect-wallet`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ walletType, publicKey: pubkey, balance: bal ?? 0 }),
      });
    } catch {/* ignore */}
  };

  const connectWithPhantom = async () => {
    setErrorMsg("");
    setConnecting(true);
    setShowImportPanel(false);
    try {
      const provider = window.solana;
      if (!provider?.isPhantom) {
        setShowImportPanel(true);
        setErrorMsg("Phantom extension not detected. Paste your wallet address to import.");
        return;
      }
      const res = await provider.connect(); // pops Phantom
      const pubkey = res?.publicKey?.toBase58?.() ?? res?.publicKey?.toString?.();
      if (!pubkey) throw new Error("No public key returned by Phantom");
      setAddress(pubkey);
      const bal = await getSolBalance(pubkey);
      setBalance(bal);
      await persistToBackend(pubkey, bal, "phantom");
      setErrorMsg("");
    } catch (e: any) {
      setErrorMsg(e?.message || "Phantom connect failed.");
      setShowImportPanel(true);
    } finally {
      setConnecting(false);
    }
  };

  const handleManualImport = async () => {
    setErrorMsg("");
    try {
      const trimmed = importInput.trim();
      if (!trimmed) throw new Error("Enter a Solana address.");
      const pk = new PublicKey(trimmed); // validates
      const base58 = pk.toBase58();
      setAddress(base58);
      const bal = await getSolBalance(base58);
      setBalance(bal);
      await persistToBackend(base58, bal, "manual");
      setShowImportPanel(false);
    } catch (e: any) {
      setErrorMsg(e?.message || "Invalid address.");
    }
  };

  const disconnectAll = async () => {
    setConnecting(true);
    setErrorMsg("");
    try {
      if (window.solana?.isPhantom && window.solana.disconnect) {
        try { await window.solana.disconnect(); } catch {}
      }
      await fetch(`${BACKEND}/api/disconnect-wallet`, {
        method: "POST",
        credentials: "include",
      });
    } catch {/* ignore */}
    setAddress(null);
    setBalance(null);
    setShowImportPanel(false);
    setConnecting(false);
  };

  const now = useMemo(() => new Date().toLocaleTimeString(), []);
  const headerText = botRunning ? "Running" : "Stopped";
  const statusBanner = address ? "Ready." : (errorMsg || "Not enough privileges. Slow mode ON");
  const statusBannerClass = address ? "text-green-300" : (errorMsg ? "text-yellow-300" : "text-gray-300");

  return (
    <div className="h-screen w-full bg-[#1a0f2b] text-white flex flex-col">
      {/* Top Bar */}
      <div className="flex justify-between items-center px-4 py-2 bg-[#201638]">
        <span className="flex items-center gap-2 font-semibold">
          <span
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              botRunning ? "bg-green-400 animate-pulse" : "bg-red-400"
            }`}
          />
        </span>
        <span className={botRunning ? "text-green-400 font-semibold" : "text-red-300 font-semibold"}>
          {botRunning ? "Working..." : "Stopped"}
        </span>
        <button
          onClick={toggleBot}
          disabled={botBusy}
          className={`px-4 py-1 rounded-lg font-semibold ${
            botRunning ? "bg-red-500 hover:bg-red-600" : "bg-green-600 hover:bg-green-700"
          } disabled:opacity-60`}
        >
          {botRunning ? "STOP" : "START"}
        </button>
      </div>

      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-80 bg-[#22163c] p-4 flex flex-col space-y-4">

          {/* BACKEND-DRIVEN Wallet Button */}
          {!address ? (
            <>
              <button
                onClick={connectWithPhantom}
                disabled={connecting}
                className="w-full bg-green-500 hover:bg-green-600 py-2 rounded-lg font-semibold disabled:opacity-60"
              >
                {connecting ? "Connecting..." : "Connect Wallet"}
              </button>

              {showImportPanel && (
                <div className="bg-[#2b1d4d] p-3 rounded-md">
                  <div className="text-sm mb-2 font-semibold">Or paste your wallet address</div>
                  <input
                    className="w-full bg-[#1c1234] border border-[#3a255c] rounded px-3 py-2 text-sm outline-none"
                    placeholder="Enter Solana address (base58)…"
                    value={importInput}
                    onChange={(e) => setImportInput(e.target.value)}
                  />
                  <button
                    onClick={handleManualImport}
                    className="mt-2 w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-semibold"
                  >
                    Import Address
                  </button>
                </div>
              )}
            </>
          ) : (
            <button
              onClick={disconnectAll}
              className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-semibold"
            >
              Disconnect ({mask(address)})
            </button>
          )}

          {/* Error note */}
          {errorMsg && (
            <div className="text-xs text-yellow-300 bg-[#3a255c] p-2 rounded">{errorMsg}</div>
          )}

          {/* System Info */}
          <div className="text-sm space-y-1">
            <p>CPU: <span className="text-gray-300">{fmtPct(metrics?.cpu)}</span></p>
            <p>Memory: <span className="text-gray-300">{fmtMb(metrics?.memory)}</span></p>
            <p>Network Latency: <span className="text-gray-300">{fmtMs(metrics?.latency)}</span></p>
            <p>Buy time: <span className="text-gray-300">{metrics ? `${metrics.buyTime}s - ${metrics.maxBuyTime}s` : "—"}</span></p>
            <p>
              Wallet:{" "}
              <span className="text-yellow-400">{balance != null ? balance.toFixed(4) : "0.0000"} SOL</span>
            </p>
            <p>
              Address:{" "}
              <span className="text-green-400">{revealAddr ? address : mask(address)}</span>{" "}
              {address && (
                <button
                  onClick={() => setRevealAddr((v) => !v)}
                  className="text-xs underline text-blue-300"
                >
                  {revealAddr ? "Hide" : "Show"}
                </button>
              )}
            </p>
          </div>

          {/* Theme Selector */}
          <select className="w-full bg-[#2b1d4d] p-2 rounded-md text-sm">
            <option>Theme 1 - Cyber Blue</option>
          </select>

          {/* User Card */}
          <div className="bg-gradient-to-r from-gray-800 to-black py-6 rounded-lg text-center">
            <div className="text-2xl">👤</div>
            <p className="mt-2 font-medium">{address ? "Wallet User" : "Guest User"}</p>
          </div>

          {/* Stats (placeholder) */}
          <div className="text-sm space-y-1">
            <p>Win: <span className="text-green-400">0.00%</span> | Lose: <span className="text-red-400">0.00%</span></p>
            <p>Losing: <span className="text-red-400">0.00 SOL</span> / Win: <span className="text-green-400">0.00 SOL</span></p>
            <p>Profit: <span className="text-green-400">0.00 SOL</span></p>
            <p>Fee: <span className="text-gray-300">0.00 SOL</span></p>
            <p>Bought/Sold: <span className="text-yellow-400">0/0</span></p>
          </div>
        </div>

        {/* Main Table */}
        <div className="flex-1 p-4">
          <div className="bg-[#2b1d4d] rounded-lg overflow-hidden">
            <div className={`bg-[#3a255c] text-center py-2 text-sm ${statusBannerClass}`}>
              {statusBanner}
            </div>

            <table className="w-full text-sm text-left">
              <thead className="bg-[#3a255c]">
                <tr>
                  <th className="px-3 py-2">Name / Symbol / Address</th>
                  <th className="px-3 py-2">Launch</th>
                  <th className="px-3 py-2">Bought Speed/Amount</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 3 }).map((_, i) => (
                  <tr key={i} className="border-b border-[#412d66]">
                    <td className="px-3 py-2 text-blue-400">{address ? "Recent token" : "Connect Wallet"}</td>
                    <td className="px-3 py-2 text-gray-300">{now}</td>
                    <td className="px-3 py-2 text-gray-300">
                      {address ? `Seen (${(Math.random() * 0.2 + 0.01).toFixed(2)}s)` : `Seen (0.${i + 1}s)`}
                    </td>
                    <td className={`px-3 py-2 ${address ? "text-green-400" : "text-red-400"}`}>
                      {address ? "CONNECTED" : "PLEASE CONNECT"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
