import { EventEmitter } from "events";

export interface NetworkStatus {
    connected: boolean;
    peers: number;
    latency: number;
    mode: "P2P" | "RELAY" | "OFFLINE";
}

export class GridLink extends EventEmitter {
    private static instance: GridLink;
    private status: NetworkStatus = {
        connected: false,
        peers: 0,
        latency: 0,
        mode: "OFFLINE"
    };

    private constructor() {
        super();
        this.init();
    }

    public static getInstance() {
        if (!GridLink.instance) GridLink.instance = new GridLink();
        return GridLink.instance;
    }

    private init() {
        // Simulate startup
        setTimeout(() => this.connect(), 2000);
    }

    public connect() {
        this.status.connected = true;
        this.status.mode = "P2P";
        this.emit("status", this.status);

        // Simulate peer discovery
        setInterval(() => {
            if (!this.status.connected) return;

            // Random fluctuation
            this.status.peers = Math.max(0, this.status.peers + (Math.random() > 0.5 ? 1 : -1));
            this.status.latency = Math.floor(Math.random() * 50) + 10;

            this.emit("status", this.status);
        }, 5000);
    }

    public disconnect() {
        this.status.connected = false;
        this.status.mode = "OFFLINE";
        this.status.peers = 0;
        this.emit("status", this.status);
    }

    public getStatus() {
        return this.status;
    }
}

export const grid = GridLink.getInstance();
