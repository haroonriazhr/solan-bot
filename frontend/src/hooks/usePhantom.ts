// src/hooks/usePhantom.ts
import { useEffect, useRef, useState } from "react";

type PhantomEvents = {
  on?: (event: "accountChanged" | "disconnect", handler: (...args: any[]) => void) => void;
  removeListener?: (event: "accountChanged" | "disconnect", handler: (...args: any[]) => void) => void;
};

type PhantomProvider = PhantomEvents & {
  isPhantom?: boolean;
  connect?: (opts?: { onlyIfTrusted?: boolean }) => Promise<{ publicKey: { toString(): string } }>;
  disconnect?: () => Promise<void> | void;
};

function getProvider(): PhantomProvider | null {
  const w = window as any;
  return (w.solana as PhantomProvider) ?? (w.phantom?.solana as PhantomProvider) ?? null;
}

async function waitForPhantom(timeoutMs = 1500): Promise<PhantomProvider | null> {
  const existing = getProvider();
  if (existing) return existing;

  return new Promise((resolve) => {
    const done = () => {
      window.removeEventListener("phantom#initialized", done as any);
      window.removeEventListener("load", done as any);
      resolve(getProvider());
    };
    window.addEventListener("phantom#initialized", done, { once: true });
    window.addEventListener("load", done, { once: true });
    setTimeout(done, timeoutMs);
  });
}

export function usePhantom() {
  const providerRef = useRef<PhantomProvider | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<number | null>(null); // optional; leave null unless you fetch
  const [connecting, setConnecting] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const prov = await waitForPhantom();
      if (!prov || cancelled) return;
      providerRef.current = prov;

      try {
        const res = await prov.connect?.({ onlyIfTrusted: true });
        if (!cancelled && res?.publicKey) {
          setAddress(res.publicKey.toString());
        }
      } catch {
        // not trusted yet—ignore
      }

      const onAccountChanged = (pk: any | null) => {
        if (cancelled) return;
        if (!pk) {
          setAddress(null);
          setBalance(null);
        } else {
          setAddress(typeof pk === "string" ? pk : pk.toString());
        }
      };

      const onDisconnect = () => {
        if (cancelled) return;
        setAddress(null);
        setBalance(null);
      };

      prov.on?.("accountChanged", onAccountChanged);
      prov.on?.("disconnect", onDisconnect);

      return () => {
        prov.removeListener?.("accountChanged", onAccountChanged);
        prov.removeListener?.("disconnect", onDisconnect);
      };
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const connect = async () => {
    if (address) return;
    setConnecting(true);
    try {
      const prov = providerRef.current ?? (await waitForPhantom());
      if (!prov) {
        window.open("https://phantom.app/download", "_blank");
        throw new Error("Phantom (or another Solana wallet) not found.");
      }
      providerRef.current = prov;
      const res = await prov.connect?.();
      const pk = res?.publicKey?.toString?.();
      if (!pk) throw new Error("Wallet publicKey missing.");
      setAddress(pk);
    } finally {
      setConnecting(false);
    }
  };

  const disconnect = async () => {
    try {
      await providerRef.current?.disconnect?.();
    } finally {
      setAddress(null);
      setBalance(null);
    }
  };

  return { address, balance, connecting, connect, disconnect };
}

export default usePhantom;
// src/hooks/usePhantom.ts