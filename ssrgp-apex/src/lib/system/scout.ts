export interface GhostConfig {
    stealthMode: boolean;
    jitterRange: [number, number]; // ms
    rotationStrategy: "random" | "sequential";
}

export interface ResearchMission {
    goal: string;
    findings: string[];
    aiSynthesis?: string;
    status: "idle" | "searching" | "browsing" | "analyzing" | "ghost_mode" | "complete" | "error";
}

import { getSystemTelemetry, SystemMetrics } from "./telemetry";

const AI_API_KEY = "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";
const MODEL_ID = "mistralai/mistral-7b-instruct:free";

class NeuralCore {
    public static async synthesize(goal: string, context: string, metrics?: SystemMetrics): Promise<string> {
        const url = `https://openrouter.ai/api/v1/chat/completions`;

        const telemetryContext = metrics
            ? `\nSYSTEM_TELEMETRY: CPU:${metrics.cpu}%, GPU:${metrics.gpu}%, MEM:${metrics.memory}%, GPU_TEMP:${metrics.gpuTemp}C`
            : "";

        const prompt = `
            ROLE: Atlas Intelligence Core (eCy Grid Console)
            MISSION: Synthesize technical intelligence for the following goal.
            GOAL: ${goal}
            LOCAL_CONTEXT: ${context}${telemetryContext}
            
            REQUIREMENTS:
            1. Be extremely technical and concise.
            2. Use a "Tron/Matrix" hacker aesthetic in your tone.
            3. Provide 3 actionable technical findings.
            4. If telemetry is provided, factor system load into your analysis.
            5. Format as Markdown.
        `;

        try {
            const resp = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${AI_API_KEY}`
                },
                body: JSON.stringify({
                    model: MODEL_ID,
                    messages: [{ role: "user", content: prompt }]
                })
            });

            const data = await resp.json();
            if (data.error) {
                return `[NEURAL_ERROR]: ${data.error.message}`;
            }
            return data.choices[0].message.content;
        } catch (e) {
            return `[NEURAL_LINK_FAILED]: ${(e as Error).message}`;
        }
    }
}

class AtlasScout {
    private static instance: AtlasScout;
    private currentMission: ResearchMission = {
        goal: "",
        findings: [],
        status: "idle"
    };
    private ghostConfig: GhostConfig = {
        stealthMode: true,
        jitterRange: [500, 2500],
        rotationStrategy: "random"
    };

    public static getInstance(): AtlasScout {
        if (!AtlasScout.instance) {
            AtlasScout.instance = new AtlasScout();
        }
        return AtlasScout.instance;
    }

    public async applyStealthJitter() {
        if (!this.ghostConfig.stealthMode) return;
        const [min, max] = this.ghostConfig.jitterRange;
        const delay = Math.floor(Math.random() * (max - min + 1) + min);
        return new Promise(resolve => setTimeout(resolve, delay));
    }

    public async startMission(goal: string) {
        this.currentMission = {
            goal,
            findings: [],
            status: "searching" // Start searching immediately
        };

        this.broadcast();

        console.log(`>>> ATLAS MISSION START: ${goal} <<<`);

        // Real "Ghost Mode": Scan the project directories
        try {
            this.scanDirectory(process.cwd(), goal.toLowerCase());
        } catch (error) {
            this.addFinding(`Mission Error: ${error}`);
            this.setStatus("idle");
        }
    }

    private async scanDirectory(dir: string, keyword: string, depth = 0) {
        if (depth > 3) return; // Limit depth for performance
        if (this.currentMission.status === "idle") return; // Stop if cancelled

        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const fs = require('fs'); // Dynamic import for node-only execution
        // eslint-disable-next-line @typescript-eslint/no-require-imports
        const path = require('path');

        try {
            const files = fs.readdirSync(dir);
            for (const file of files) {
                if (file.startsWith('.') || file === 'node_modules' || file === 'dist') continue;

                const fullPath = path.join(dir, file);
                const stat = fs.statSync(fullPath);

                if (stat.isDirectory()) {
                    await this.scanDirectory(fullPath, keyword, depth + 1);
                } else {
                    // "Analyze" the file
                    if (file.toLowerCase().includes(keyword)) {
                        this.addFinding(`MATCH: ${file} in ${dir.split(path.sep).pop()}`);
                        await this.applyStealthJitter(); // Simulate "thinking" time
                    }
                }
            }

            if (depth === 0) {
                this.addFinding(`Local Scan Complete. Initiating Neural Synthesis...`);
                this.setStatus("analyzing");

                const context = this.currentMission.findings.join("\n");
                const metrics = getSystemTelemetry();
                const synthesis = await NeuralCore.synthesize(this.currentMission.goal, context, metrics);

                this.currentMission.aiSynthesis = synthesis;
                this.addFinding(`Neural Synthesis Complete.`);
                this.setStatus("complete");
            }

        } catch (e) {
            console.error("Atlas Scan Error:", e);
        }
    }

    public addFinding(finding: string) {
        this.currentMission.findings.push(finding);
        // Keep only last 10 findings to avoid UI spam in MVP
        if (this.currentMission.findings.length > 10) {
            this.currentMission.findings = this.currentMission.findings.slice(-10);
        }
        this.broadcast();
    }

    public setStatus(status: ResearchMission["status"]) {
        this.currentMission.status = status;
        this.broadcast();
    }

    // Hook to main process for IPC
    private broadcastCallback: ((data: ResearchMission) => void) | null = null;

    public setBroadcastCallback(cb: (data: ResearchMission) => void) {
        this.broadcastCallback = cb;
    }

    private broadcast() {
        if (this.broadcastCallback) {
            this.broadcastCallback(this.currentMission);
        }
    }

    public getMission(): ResearchMission {
        return this.currentMission;
    }
}

export const atlas = AtlasScout.getInstance();
