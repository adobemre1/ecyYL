"use client";

import { useEffect, useState, useRef } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useSystem } from "@/hooks/use-system";
import { useRevenue } from "@/hooks/use-revenue";
import RevenueControl from "../features/revenue/revenue-control";
import ViralInsights from "../features/revenue/viral-insights";

const DATA_LIMIT = 50;

export default function Dashboard() {
    const { metrics } = useSystem();
    const [history, setHistory] = useState<{ time: string; cpu: number; gpu: number }[]>([]);
    const latestMetrics = useRef(metrics);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        latestMetrics.current = metrics;
    }, [metrics]);

    useEffect(() => {
        const interval = setInterval(() => {
            setHistory(prev => {
                const next = [...prev, {
                    time: new Date().toLocaleTimeString(),
                    cpu: latestMetrics.current.cpu,
                    gpu: latestMetrics.current.gpu
                }];
                if (next.length > DATA_LIMIT) return next.slice(1);
                return next;
            });
        }, 1000); // 1 second update rate for history

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col h-full gap-4">
            <div className="h-[25%] glass-card tron-border p-4 flex flex-col">
                <h3 className="matrix-text text-xs font-bold uppercase tracking-widest mb-4">Neural Trajectory</h3>
                <div className="flex-1 w-full min-h-[100px]">
                    {mounted ? (
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={history}>
                                <defs>
                                    <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="var(--color-tron-blue)" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="var(--color-tron-blue)" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                                <XAxis dataKey="time" hide />
                                <YAxis hide domain={[0, 100]} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#000', border: '1px solid var(--color-tron-blue)', fontSize: '10px' }}
                                    itemStyle={{ color: 'var(--color-tron-blue)' }}
                                />
                                <Area type="monotone" dataKey="cpu" stroke="var(--color-tron-blue)" fillOpacity={1} fill="url(#colorCpu)" isAnimationActive={false} />
                                <Area type="monotone" dataKey="gpu" stroke="var(--color-matrix-green)" fill="transparent" isAnimationActive={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-500 animate-pulse">
                            INITIALIZING NEURAL GRAPH...
                        </div>
                    )}
                </div>
            </div>

            <div className="h-[35%] glass-card tron-border p-4 relative overflow-hidden flex flex-col border-r-2 border-purple-500/30">
                <ViralInsights />
            </div>

            <div className="h-[40%] glass-card tron-border p-4 relative overflow-hidden flex flex-col">
                <RevenueControl />
            </div>
        </div>
    );
}

function RevenueIntelligence() {
    const { stats, error } = useRevenue();

    if (error) return (
        <div className="flex flex-col h-full justify-center items-center text-red-400">
            <span className="text-[10px]">OFFLINE</span>
            <span className="text-[8px]">Revenue Engine Disconnected</span>
        </div>
    );

    if (!stats) return <div className="text-[10px] text-zinc-500">Syncing...</div>;

    const isProfitable = stats.today.revenue > 0;

    return (
        <div className="flex flex-col h-full overflow-hidden">
            <h3 className="matrix-text text-[10px] uppercase tracking-widest mb-2 flex justify-between">
                <span>Revenue Intelligence</span>
                <span className={isProfitable ? "text-green-400" : "text-zinc-500"}>
                    {isProfitable ? "PROFIT_FLOW" : "IDLE"}
                </span>
            </h3>

            <div className="space-y-3 overflow-y-auto custom-scrollbar flex-1">
                {/* Daily Stats */}
                <div className="text-[9px] border-l-2 border-tron-blue pl-2 py-1 bg-tron-blue/5">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-slate-400">TODAY</span>
                        <span className="text-tron-blue font-bold text-lg">${stats.today.revenue}</span>
                    </div>
                    <p className="text-slate-500 text-[8px]">{stats.today.orders} active orders processed</p>
                </div>

                {/* Monthly Stats */}
                <div className="text-[9px] border-l-2 border-purple-500 pl-2 py-1 bg-purple-500/5">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-slate-400">MONTHLY</span>
                        <span className="text-purple-400 font-bold">${stats.thisMonth.totalRevenue}</span>
                    </div>
                    <div className="flex justify-between text-[8px] text-slate-500">
                        <span>Passive: ${stats.thisMonth.passiveIncome}</span>
                        <span>Active: ${stats.thisMonth.activeIncome}</span>
                    </div>
                </div>

                {/* Projections */}
                <div className="text-[9px] border-l-2 border-amber-500 pl-2 py-1 bg-amber-500/5">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-slate-400 font-bold uppercase tracking-tighter">Forecast (AI)</span>
                        <div className="flex gap-2 items-center">
                            <span className={`text-[8px] px-1 rounded ${stats.projections.trend === 'UP' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                {stats.projections.trend}
                            </span>
                            <span className="text-amber-400 font-mono text-[10px]">${stats.projections.nextDay}</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-1">
                        <div className="bg-slate-800/20 p-1 rounded">
                            <p className="text-[7px] text-slate-500 uppercase">Weekly</p>
                            <p className="text-slate-300 font-bold">${stats.projections.weekProjection}</p>
                        </div>
                        <div className="bg-slate-800/20 p-1 rounded">
                            <p className="text-[7px] text-slate-500 uppercase">Growth</p>
                            <p className="text-slate-300 font-bold">{(stats.projections.growthRate * 100).toFixed(1)}%</p>
                        </div>
                    </div>
                </div>

                <div className="text-[8px] text-slate-500 mt-1 italic text-right flex justify-between">
                    <span>Confidence: {stats.projections.confidence}%</span>
                    <span>Automation: {stats.automation.successRate}%</span>
                </div>
            </div>
        </div>
    );
}
