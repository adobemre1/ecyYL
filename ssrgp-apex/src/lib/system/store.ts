import fs from "fs";
import path from "path";
import { vault } from "./vault";

const DB_PATH = path.join(process.cwd(), "..", ".e2e-data.enc");

export class SecureStore {
    private static instance: SecureStore;

    private constructor() { }

    public static getInstance() {
        if (!SecureStore.instance) SecureStore.instance = new SecureStore();
        return SecureStore.instance;
    }

    public save(key: string, value: unknown) {
        let current: Record<string, unknown> = {};

        try {
            if (fs.existsSync(DB_PATH)) {
                const raw = fs.readFileSync(DB_PATH, "utf8");
                const decrypted = vault.decrypt(JSON.parse(raw));
                current = JSON.parse(decrypted);
            }
        } catch (e) {
            console.error("Store Read Error", e);
            // If corrupt, we start fresh (MVP decision)
        }

        current[key] = value;

        const stringified = JSON.stringify(current);
        const encrypted = vault.encrypt(stringified);
        fs.writeFileSync(DB_PATH, JSON.stringify(encrypted));
    }

    public get(key: string): unknown | null {
        try {
            if (!fs.existsSync(DB_PATH)) return null;
            const raw = fs.readFileSync(DB_PATH, "utf8");
            const decrypted = vault.decrypt(JSON.parse(raw));
            const current = JSON.parse(decrypted);
            return current[key] || null;
        } catch (e) {
            console.error("Store Read Error", e);
            return null;
        }
    }
}

export const store = SecureStore.getInstance();
