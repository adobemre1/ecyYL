import { useState, useEffect } from 'react';

export interface RevenueStats {
    today: {
        orders: number;
        revenue: number;
        deliveries: number;
        shorts: number;
        articles: number;
    };
    thisWeek: {
        orders: number;
        revenue: number;
        avgOrderValue: number;
    };
    thisMonth: {
        totalRevenue: number;
        passiveIncome: number;
        activeIncome: number;
    };
    automation: {
        successRate: number;
        avgProcessingTime: number;
        customerSatisfaction: number;
    };
    projections: {
        nextDay: number;
        weekProjection: number;
        monthProjection: number;
        growthRate: number;
        confidence: number;
        trend: 'UP' | 'DOWN' | 'FLAT';
    };
}

const MOCK_STATS: RevenueStats = {
    today: { orders: 12, revenue: 154.20, deliveries: 10, shorts: 3, articles: 1 },
    thisWeek: { orders: 85, revenue: 1240.50, avgOrderValue: 14.5 },
    thisMonth: { totalRevenue: 5430.20, passiveIncome: 1200, activeIncome: 4230 },
    automation: { successRate: 98.5, avgProcessingTime: 45, customerSatisfaction: 4.8 },
    projections: { nextDay: 180, weekProjection: 1500, monthProjection: 6000, growthRate: 0.15, confidence: 85, trend: 'UP' }
};

export function useRevenue() {
    const [stats, setStats] = useState<RevenueStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchStats = async () => {
        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 2000); // 2s timeout

            const res = await fetch('http://localhost:3001/api/stats', { signal: controller.signal });
            clearTimeout(timeoutId);

            if (res.ok) {
                const data = await res.json();
                setStats(data);
                setError(null);
            } else {
                throw new Error('Failed to fetch');
            }
        } catch {
            setError('Connection error (Using Mock)');
            setStats(MOCK_STATS);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
        // Poll every 5 seconds
        const interval = setInterval(fetchStats, 5000);
        return () => clearInterval(interval);
    }, []);

    return { stats, loading, error };
}
