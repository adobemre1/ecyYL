import { execSync } from "child_process";

export interface SystemMetrics {
    cpu: number;
    gpu: number;
    memory: number;
    gpuTemp: number;
    timestamp: string;
}

export function getSystemTelemetry(): SystemMetrics {
    let cpu = 0;
    let gpu = 0;
    let gpuTemp = 0;
    let memory = 0;

    try {
        // 1. Get CPU Usage (Windows wmic)
        const cpuOutput = execSync('wmic cpu get loadpercentage').toString();
        const cpuLines = cpuOutput.split('\n').filter(line => line.trim() && !line.includes('LoadPercentage'));
        if (cpuLines.length > 0) {
            cpu = parseInt(cpuLines[0].trim());
        }

        // 2. Get GPU Usage (NVIDIA RTX 2070 via nvidia-smi)
        try {
            const gpuOutput = execSync('nvidia-smi --query-gpu=utilization.gpu,temperature.gpu --format=csv,noheader,nounits').toString();
            const [usage, temp] = gpuOutput.split(',').map(s => s.trim());
            gpu = parseInt(usage);
            gpuTemp = parseInt(temp);
        } catch {
            // Fallback if nvidia-smi fails
            gpu = 0;
        }

        // 3. Get Memory Usage (Percentage)
        const memOutput = execSync('wmic OS get FreePhysicalMemory,TotalVisibleMemorySize /Value').toString();
        const memLines = memOutput.split('\n');
        let freeMem = 0;
        let totalMem = 0;
        memLines.forEach(line => {
            if (line.includes('FreePhysicalMemory')) freeMem = parseInt(line.split('=')[1]);
            if (line.includes('TotalVisibleMemorySize')) totalMem = parseInt(line.split('=')[1]);
        });
        if (totalMem > 0) {
            memory = Math.round(((totalMem - freeMem) / totalMem) * 100);
        }

    } catch (error) {
        console.error("eCy Telemetry Link Error:", error);
    }

    return {
        cpu,
        gpu,
        memory,
        gpuTemp,
        timestamp: new Date().toISOString()
    };
}
