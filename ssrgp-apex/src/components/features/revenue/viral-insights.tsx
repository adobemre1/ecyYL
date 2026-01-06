
"use client";

import { Brain, TrendingUp, Target, Sparkles } from "lucide-react";

const mockMissions = [
    { topic: "Apex AI Protocol", potential: "High", niche: "Technology" },
    { topic: "Global Passive Systems", potential: "Extreme", niche: "Finance" },
    { topic: "Autonomous Production", potential: "High", niche: "Productivity" }
];

export default function ViralInsights() {
    return (
        <div className="flex flex-col h-full gap-4">
            <header className="flex justify-between items-center border-b border-white/5 pb-2">
                <div className="flex items-center gap-2">
                    <Brain className="w-3 h-3 text-purple-400" />
                    <h3 className="matrix-text text-xs uppercase tracking-tighter">Viral Intelligence</h3>
                </div>
                <div className="flex gap-2">
                    <Sparkles className="w-3 h-3 text-supreme-gold animate-pulse" />
                </div>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto pr-1 custom-scrollbar">
                {mockMissions.map((m, i) => (
                    <div key={i} className="p-3 glass-card border-r-2 border-purple-500/30 bg-purple-500/5 hover:bg-purple-500/10 transition-all group">
                        <div className="flex justify-between items-start mb-1">
                            <span className="text-[10px] font-bold text-white group-hover:text-purple-300 transition-colors uppercase tracking-wider">{m.topic}</span>
                            <span className={`text-[8px] px-1.5 py-0.5 rounded border border-purple-500/20 ${m.potential === 'Extreme' ? 'bg-purple-500/20 text-purple-200' : 'text-purple-400'}`}>
                                {m.potential}
                            </span>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1">
                                <Target className="w-2.5 h-2.5 text-slate-500" />
                                <span className="text-[8px] text-slate-500 uppercase">{m.niche}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <TrendingUp className="w-2.5 h-2.5 text-matrix-green" />
                                <span className="text-[8px] text-matrix-green uppercase">Projected +240%</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-auto pt-2 border-t border-white/5">
                <div className="flex items-center justify-between">
                    <span className="text-[8px] text-slate-500 uppercase">Confidence Level</span>
                    <span className="text-[8px] text-matrix-green font-bold">94.2%</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full mt-1 overflow-hidden">
                    <div className="w-[94%] h-full bg-matrix-green shadow-[0_0_10px_#00ff41]"></div>
                </div>
            </div>
        </div>
    );
}
