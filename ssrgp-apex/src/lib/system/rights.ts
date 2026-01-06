export interface DataRight {
    id: string;
    purpose: string;
    granted: boolean;
    expiresAt?: string;
}

export class RightsManager {
    private static instance: RightsManager;
    private rights: Map<string, DataRight> = new Map();

    private constructor() {
        // Default rights for MVP
        this.initializeDefaults();
    }

    public static getInstance(): RightsManager {
        if (!RightsManager.instance) {
            RightsManager.instance = new RightsManager();
        }
        return RightsManager.instance;
    }

    private initializeDefaults() {
        this.grant("TELEMETRY_READ", "Allow system to read CPU/GPU metrics for optimization.");
        this.grant("AI_SYNTHESIS", "Allow local data to be processed by Neural Core via encrypted bridge.");
        this.grant("IDENTITY_PERSISTENCE", "Allow local storage of persona data for session continuity.");
    }

    public grant(id: string, purpose: string) {
        this.rights.set(id, { id, purpose, granted: true });
    }

    public revoke(id: string) {
        const right = this.rights.get(id);
        if (right) {
            right.granted = false;
        }
    }

    public hasRight(id: string): boolean {
        return this.rights.get(id)?.granted || false;
    }

    public getAllRights(): DataRight[] {
        return Array.from(this.rights.values());
    }
}

export const rights = RightsManager.getInstance();
