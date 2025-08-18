import { type FC, type PropsWithChildren, useEffect, useMemo, useState } from "react";
import { clusterApiUrl } from "@solana/web3.js";
import {
  ConnectionProvider,
  WalletProvider,
} from "@solana/wallet-adapter-react";

const endpoint = clusterApiUrl("mainnet-beta");

/**
 * We lazy-load the Standard wallet adapter at runtime. This:
 * - avoids “export shape” issues (named vs default)
 * - avoids init timing problems that can blank the page
 */
const WalletProviders: FC<PropsWithChildren> = ({ children }) => {
  // Holds the adapter constructor once loaded
  const [StdCtor, setStdCtor] = useState<any | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      // Load module dynamically and support both export styles
      const mod = await import("@solana/wallet-standard-wallet-adapter-base");
      const Ctor = (mod as any).StandardWalletAdapter ?? (mod as any).default;
      if (alive) setStdCtor(() => Ctor);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const wallets = useMemo(() => {
    if (!StdCtor) return [];
    try {
      return [new StdCtor()];
    } catch {
      // Fallback to empty list if constructor signature changes
      return [];
    }
  }, [StdCtor]);

  // Render immediately; once the adapter is ready, the WalletProvider
  // will receive it without tearing the tree.
  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect={false}>
        {children}
      </WalletProvider>
    </ConnectionProvider>
  );
};

export default WalletProviders;
