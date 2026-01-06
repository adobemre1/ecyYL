import { useState, useEffect } from 'react';

export interface LogEntry {
    timestamp: string;
    level: string;
    message: string;
}

export function useEngineControl() {
    const [logs, setLogs] = useState<LogEntry[]>([]);
    const [status, setStatus] = useState<'idle' | 'running' | 'error'>('idle');

    const fetchLogs = async () => {
        try {
            const res = await fetch('http://localhost:3001/api/logs');
            if (res.ok) {
                const data = await res.json();
                setLogs(data);
            }
        } catch (e) {
            console.error("Log fetch failed", e);
        }
    };

    const triggerCycle = async () => {
        try {
            setStatus('running');
            const res = await fetch('http://localhost:3001/api/trigger', { method: 'POST' });
            if (!res.ok) setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        } catch (e) {
            setStatus('error');
        }
    };

    const boostTopic = async (topic: string) => {
        try {
            await fetch('http://localhost:3001/api/boost', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ topic })
            });
        } catch (e) {
            console.error("Boost failed", e);
        }
    };

    useEffect(() => {
        fetchLogs();
        const interval = setInterval(fetchLogs, 3000);
        return () => clearInterval(interval);
    }, []);

    return { logs, status, triggerCycle, boostTopic };
}
