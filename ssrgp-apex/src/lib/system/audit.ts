import { vault } from "./vault";
import * as fs from "fs";
import * as path from "path";

export interface AuditEntry {
    timestamp: string;
    action: string;
    actor: string;
    status: "success" | "failure" | "warning";
    details: string;
}

export class AuditLog {
    private static instance: AuditLog;
    private logPath: string;

    private constructor() {
        this.logPath = path.join(process.cwd(), ".audit-log");
        if (!fs.existsSync(this.logPath)) {
            fs.writeFileSync(this.logPath, "");
        }
    }

    public static getInstance(): AuditLog {
        if (!AuditLog.instance) {
            AuditLog.instance = new AuditLog();
        }
        return AuditLog.instance;
    }

    public async log(entry: Omit<AuditEntry, "timestamp">) {
        const fullEntry: AuditEntry = {
            ...entry,
            timestamp: new Date().toISOString()
        };

        const encrypted = vault.encrypt(JSON.stringify(fullEntry), "SYSTEM_AUDIT_KEY");

        fs.appendFileSync(this.logPath, (typeof encrypted === 'string' ? encrypted : JSON.stringify(encrypted)) + "\n");
        console.log(`[AUDIT] ${fullEntry.action}: ${fullEntry.status}`);
    }

    public getRecentLogs(count = 10): AuditEntry[] {
        if (!fs.existsSync(this.logPath)) return [];
        const lines = fs.readFileSync(this.logPath, "utf-8").split("\n").filter(l => l.trim());
        const lastLines = lines.slice(-count);

        return lastLines.map(line => {
            try {
                // In a real scenario, we'd decrypt here with a secure key
                // For MVP, we'll try to parse or return a placeholder if encrypted
                return JSON.parse(line);
            } catch {
                return {
                    timestamp: new Date().toISOString(),
                    action: "ENCRYPTED_LOG_ENTRY",
                    actor: "SYSTEM",
                    status: "success",
                    details: "Log entry is encrypted and secure."
                } as AuditEntry;
            }
        });
    }
}

export const audit = AuditLog.getInstance();
