
"use client";

import { useSystem } from "@/hooks/use-system";
import { useState, useEffect } from "react";


export default function AtlasPanel() {
    const { mission: vision, startMission } = useSystem();
    const [inputGoal, setInputGoal] = useState("");

    // Sync input with vision goal when it changes externally
    useEffect(() => {
        if (vision.goal && vision.goal !== "Awaiting research target..." && vision.goal !== inputGoal) {

            // eslint-disable-next-line react-hooks/set-state-in-effect
            setInputGoal(vision.goal);
        }
    }, [vision.goal, inputGoal]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputGoal.trim()) return;
        startMission(inputGoal);
    };

    return (
        <div className="flex flex-col h-full glass-card tron-border p-4 overflow-hidden relative">
            <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.05)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

            <div className="flex justify-between items-center mb-4 relative">
                <div className="flex flex-col">
                    <h3 className="matrix-text text-xs font-bold uppercase tracking-[0.2em]">Atlas Omniscience // Discovery</h3>
                    {vision.status === 'ghost_mode' && (
                        <span className="text-[8px] text-orange-500 font-bold animate-pulse">[GHOST_PROTOCOL_ACTIVE]</span>
                    )}
                </div>
                <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full animate-pulse ${vision.status === 'idle' ? 'bg-slate-500' : 'bg-tron-blue'
                        }`}></span>
                    <span className="text-[10px] text-slate-500 uppercase">{vision.status}</span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto space-y-4 relative scrollbar-hide">
                <div className="border border-white/5 bg-white/5 p-3 rounded-lg">
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Current Target</p>
                    <p className="text-sm font-bold text-white tracking-tight">{vision.goal}</p>
                </div>

                <div className="space-y-2">
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest px-1">Discovered Intelligence</p>
                    {vision.findings.length === 0 ? (
                        <div className="h-32 flex items-center justify-center border border-dashed border-white/10 rounded-lg">
                            <p className="text-[10px] text-slate-600 uppercase italic">Scanning Grid for data...</p>
                        </div>
                    ) : (
                        vision.findings.map((finding, i) => (
                            <div key={i} className="flex gap-3 p-2 bg-white/5 border-l-2 border-tron-blue rounded-r-md animate-in slide-in-from-right duration-500 whitespace-pre-wrap">
                                <span className="text-tron-blue text-[10px]">#0{i + 1}</span>
                                <p className="text-xs text-slate-300 leading-relaxed">{finding}</p>
                            </div>
                        ))
                    )}
                </div>

                {vision.aiSynthesis && (
                    <div className="mt-4 p-3 bg-neural-purple/10 border border-neural-purple/30 rounded-lg animate-in fade-in duration-700">
                        <div className="flex items-center gap-2 mb-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-neural-purple animate-pulse"></div>
                            <p className="text-[10px] purple-text uppercase font-bold tracking-widest">Neural Synthesis</p>
                        </div>
                        <div className="text-[11px] text-slate-200 font-mono whitespace-pre-wrap leading-relaxed prose prose-invert max-w-none">
                            {vision.aiSynthesis}
                        </div>
                    </div>
                )}
            </div>

            {/* Mission Control Input */}
            <div className="mt-4 pt-4 border-t border-white/10">
                <form onSubmit={handleSubmit} className="flex gap-2">
                    <span className="matrix-text text-[10px] self-center">GOAL:</span>
                    <input
                        type="text"
                        value={inputGoal}
                        onChange={(e) => setInputGoal(e.target.value)}
                        placeholder="ENTER DIRECTIVE..."
                        className="flex-1 bg-transparent text-[10px] text-white border-b border-white/10 focus:border-tron-blue outline-none uppercase"
                    />
                    <button type="submit" className="text-[10px] text-tron-blue hover:text-white transition-colors uppercase font-bold">
                        [INIT]
                    </button>
                </form>
            </div>

            <div className="mt-2 flex justify-between items-center text-[8px] uppercase tracking-tighter text-slate-500 relative">
                <span>Protocol: ATLAS v1.0</span>
                <span className="matrix-text">e2e Discovery Enabled</span>
            </div>
        </div>
    );
}
