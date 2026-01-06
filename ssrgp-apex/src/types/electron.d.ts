export interface ElectronAPI {
    minimize: () => void;
    close: () => void;
    send: (channel: string, data: unknown) => void;
    on: (channel: string, func: (...args: unknown[]) => void) => void;
    invoke: (channel: string, data?: unknown) => Promise<unknown>;
    // Vault Overloads
    invoke(channel: "vault-encrypt", data: { text: string, password?: string }): Promise<{ iv: string, content: string, tag: string, salt: string } | { error: string }>;
    invoke(channel: "vault-decrypt", data: { data: unknown, password?: string }): Promise<string | { error: string }>;
    // Identity Overloads
    invoke(channel: "get-identity", data?: unknown): Promise<{ did: string, alias: string, publicKey: string } | null>;
    invoke(channel: "create-identity", alias: string): Promise<{ did: string, alias: string, publicKey: string }>;
    invoke(channel: "nuke-identity", data?: unknown): Promise<boolean>;
}

declare global {
    interface Window {
        electronAPI: ElectronAPI;
    }
}

import 'react';

declare module 'react' {
    interface CSSProperties {
        WebkitAppRegion?: 'drag' | 'no-drag';
    }
}

export { };
