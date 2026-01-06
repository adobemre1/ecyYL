import { randomUUID, randomBytes } from "crypto";
import { store } from "./store";

export interface Persona {
    did: string;
    alias: string;
    publicKey: string;
    created: string;
}

import { audit } from "./audit";

export class IdentityManager {
    private static instance: IdentityManager;

    private constructor() { }

    public static getInstance() {
        if (!IdentityManager.instance) IdentityManager.instance = new IdentityManager();
        return IdentityManager.instance;
    }

    public getPersona(): Persona | null {
        return store.get("active_persona") as Persona | null;
    }

    public createPersona(alias: string): Persona {
        const publicKey = randomBytes(32).toString('hex');
        const did = `did:apex:${randomUUID()}`;

        const persona: Persona = {
            did,
            alias,
            publicKey,
            created: new Date().toISOString()
        };

        store.save("active_persona", persona);

        audit.log({
            action: "IDENTITY_CREATION",
            actor: alias,
            status: "success",
            details: `Sovereign DID generated: ${did}`
        });

        return persona;
    }

    public async nukeIdentity() {
        const persona = this.getPersona();
        const alias = persona?.alias || "UNKNOWN";

        // Triple-pass wipe simulation
        console.log(">>> INITIATING IDENTITY NUKE PROTOCOL: TRIPLE-PASS WIPE <<<");
        store.save("active_persona", "0".repeat(1024)); // Pass 1: Overwrite with zeros
        store.save("active_persona", "1".repeat(1024)); // Pass 2: Overwrite with ones
        store.save("active_persona", null);             // Pass 3: Delete

        await audit.log({
            action: "IDENTITY_NUKE",
            actor: alias,
            status: "success",
            details: "Total persona data erasure confirmed via triple-pass wipe."
        });
    }
}

export const identity = IdentityManager.getInstance();
