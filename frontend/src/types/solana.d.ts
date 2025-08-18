export {};

declare global {
  interface SolanaPublicKey {
    toString(): string;
  }
  interface PhantomProvider {
    isPhantom?: boolean;
    publicKey?: SolanaPublicKey;
    connect: (opts?: { onlyIfTrusted?: boolean }) => Promise<{ publicKey: SolanaPublicKey }>;
    disconnect: () => Promise<void>;
    on: (event: "connect" | "disconnect" | "accountChanged", handler: (...args: unknown[]) => void) => void;
  }
  interface Window {
    solana?: PhantomProvider;
    phantom?: { solana?: PhantomProvider };
  }
}
