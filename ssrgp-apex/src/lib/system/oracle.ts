import { SystemMetrics } from "./telemetry";

export interface OracleInsight {
    metric: string;
    forecast: string;
    action: string;
    confidence: number;
}

export class OracleCore {
    private static instance: OracleCore;

    public static getInstance(): OracleCore {
        if (!OracleCore.instance) {
            OracleCore.instance = new OracleCore();
        }
        return OracleCore.instance;
    }

    public async predict(metrics: SystemMetrics): Promise<OracleInsight[]> {
        // Simulated Predictive Logic based on real telemetry
        const insights: OracleInsight[] = [];

        if (metrics.cpu > 70) {
            insights.push({
                metric: "CPU_LOAD",
                forecast: "Potential thermal throttling in 5 minutes.",
                action: "Downclocking transient tasks or increase fan curve.",
                confidence: 0.85
            });
        } else {
            insights.push({
                metric: "CPU_LOAD",
                forecast: "Stable. Nominal workload trajectory.",
                action: "Maintain current state.",
                confidence: 0.95
            });
        }

        if (metrics.memory > 85) {
            insights.push({
                metric: "MEM_PRESSURE",
                forecast: "OOM risk detected for heavy AI synthesis workflows.",
                action: "Flush cache or defer non-critical scans.",
                confidence: 0.92
            });
        }

        if (metrics.gpuTemp > 75) {
            insights.push({
                metric: "GPU_TEMP",
                forecast: "Reaching efficiency plateau. Power efficiency may drop.",
                action: "Reduce rendering overhead.",
                confidence: 0.88
            });
        }

        return insights;
    }
}

export const oracle = OracleCore.getInstance();
