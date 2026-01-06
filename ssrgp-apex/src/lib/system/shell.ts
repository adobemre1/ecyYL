import { spawn, ChildProcessWithoutNullStreams } from "child_process";
import fs from "fs";
import path from "path";
import { quantumLink } from "./socket";

const LOG_FILE = path.join(process.cwd(), "..", ".e2e-logs");

export class eCyShell {
    private static instance: eCyShell;
    private shell: ChildProcessWithoutNullStreams | null = null;

    private constructor() {
        this.init();
    }

    public static getInstance(): eCyShell {
        if (!eCyShell.instance) eCyShell.instance = new eCyShell();
        return eCyShell.instance;
    }

    private init() {
        this.shell = spawn("powershell.exe", ["-NoLogo", "-NoExit"], {
            cwd: process.cwd(),
            env: process.env,
        });

        this.shell.stdout.on("data", (data) => this.transmit(data.toString()));
        this.shell.stderr.on("data", (data) => this.transmit(`ERROR: ${data.toString()}`));
    }

    private transmit(message: string) {
        const timestamp = new Date().toLocaleTimeString();
        const formatted = `[${timestamp}] [GRID] ${message.trim()}`;

        // 1. Instant Socket Broadcast (Hyper-Velocity)
        quantumLink.broadcastLog(formatted);

        // 2. Persistent File Backup
        try {
            fs.appendFileSync(LOG_FILE, formatted + "\n");
        } catch (e) {
            console.error("eCy Log Backup Failed:", e);
        }
    }

    public async execute(command: string) {
        if (this.shell && this.shell.stdin) {
            this.shell.stdin.write(`${command}\n`);
            quantumLink.broadcastCommand(command);
        }
    }

    public getHistory(limit = 50): string[] {
        if (!fs.existsSync(LOG_FILE)) return [];
        const content = fs.readFileSync(LOG_FILE, "utf8");
        return content.split("\n").filter(l => l.trim()).slice(-limit);
    }
}

export const shell = eCyShell.getInstance();
