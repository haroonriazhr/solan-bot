export {};

declare global {
  interface PhantomProvider {
    isPhantom?: boolean;
    publicKey?: { toString(): string };
    connect(opts?: { onlyIfTrusted?: boolean }): Promise<{ publicKey: { toString(): string } }>;
    disconnect(): Promise<void>;
    signMessage?(message: Uint8Array, display: string): Promise<{ signature: Uint8Array }>;
  }
  interface Window {
    solana?: PhantomProvider;
    phantom?: { solana?: PhantomProvider };
  }
}
