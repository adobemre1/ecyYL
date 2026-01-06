"use client";

import { X, Minus } from "lucide-react";

export default function TitleBar() {
    const isElectron = typeof window !== "undefined" && window.electronAPI;

    if (!isElectron) return null;

    return (
        <div className="h-8 w-full flex items-center justify-between px-4 bg-black/40 border-b border-white/5 select-none" style={{ WebkitAppRegion: "drag" }}>
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-tron-blue animate-pulse"></div>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">eCy System // The Grid</span>
            </div>

            <div className="flex items-center gap-2" style={{ WebkitAppRegion: "no-drag" }}>
                <button
                    onClick={() => window.electronAPI.minimize()}
                    className="p-1 hover:bg-white/10 rounded transition-colors text-slate-500 hover:text-white"
                >
                    <Minus size={14} />
                </button>
                <button
                    onClick={() => window.electronAPI.close()}
                    className="p-1 hover:bg-red-500/20 rounded transition-colors text-slate-500 hover:text-red-500"
                >
                    <X size={14} />
                </button>
            </div>
        </div>
    );
}
