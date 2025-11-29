export {};

declare global {
  interface Window {
    postMessage: (message: any, targetOrigin: string, transfer?: Transferable[]) => void;
  }
}
