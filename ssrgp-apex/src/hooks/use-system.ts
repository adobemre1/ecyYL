import { useState, useEffect } from "react";
import { SystemMetrics } from "@/lib/system/telemetry";
import { ResearchMission } from "@/lib/system/scout";
import { NetworkStatus } from "@/lib/system/grid-link";

export function useSystem() {
    const [metrics, setMetrics] = useState<SystemMetrics>({
        cpu: 0,
        gpu: 0,
        gpuTemp: 0,
        memory: 0,
        timestamp: ""
    });

    const [mission, setMission] = useState<ResearchMission>({
        goal: "Awaiting research target...",
        findings: [],
        status: "idle"
    });

    const [pulse, setPulse] = useState(false);

    // Grid Status
    const [grid, setGrid] = useState({
        connected: false,
        peers: 0,
        latency: 0,
        mode: "OFFLINE"
    });

    useEffect(() => {
        const api = window.electronAPI;
        if (!api) return;

        api.on("telemetry-update", (data: unknown) => {
            setMetrics(data as SystemMetrics);
        });

        api.on("atlas-update", (data: unknown) => {
            setMission(data as ResearchMission);
        });

        api.on("grid-update", (data: unknown) => {
            setGrid(data as NetworkStatus);
        });

        api.on("nerve-pulse", () => {
            setPulse(true);
            setTimeout(() => setPulse(false), 500);
        });

        return () => { };
    }, []);

    const startMission = (goal: string) => {
        if (window.electronAPI) {
            window.electronAPI.send("start-mission", goal);
            // Optimistic update
            setMission(prev => ({ ...prev, goal, status: "searching" }));
        }
    };

    return { metrics, mission, pulse, grid, startMission };
}
