"use client";

import { useEngineControl } from "@/hooks/use-engine-control";
import { Terminal as TerminalIcon, ChevronRight } from "lucide-react";
import { useEffect, useRef } from "react";

export default function LogTerminal() {
    const { logs } = useEngineControl();
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [logs]);

    return (
        <div className="flex flex-col h-full glass-card tron-border p-0 overflow-hidden relative">
            {/* Header */}
            <header className="px-4 py-2 border-b border-white/5 flex justify-between items-center bg-white/5">
                <div className="flex items-center gap-2">
                    <TerminalIcon className="w-3 h-3 text-tron-blue" />
                    <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                        Engine_Telemetry_Stream_v4.0
                    </span>
                </div>
                <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500/50 animate-pulse"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-500/50"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500/50"></div>
                </div>
            </header>

            {/* Log Stream */}
            <div
                ref={scrollRef}
                className="flex-1 p-4 font-mono text-[10px] overflow-y-auto custom-scrollbar bg-black/40 space-y-1 select-text"
            >
                {logs.length === 0 ? (
                    <div className="text-slate-600 animate-pulse">Establishing uplink to Revenue Core...</div>
                ) : (
                    logs.map((log, i) => (
                        <div key={i} className="flex gap-2 group hover:bg-white/5 transition-colors">
                            <span className="text-slate-600 shrink-0">[{log.timestamp || i}]</span>
                            <span className={`shrink-0 uppercase font-bold ${log.level === 'error' ? 'text-red-500' :
                                    log.level === 'warn' ? 'text-amber-500' :
                                        'text-tron-blue'
                                }`}>
                                {log.level || 'INFO'}
                            </span>
                            <ChevronRight className="w-3 h-3 text-slate-700 mt-0.5 shrink-0" />
                            <span className="text-slate-300 break-all">{log.message}</span>
                        </div>
                    ))
                )}
            </div>

            {/* Overlay Gradient for depth */}
            <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"></div>
        </div>
    );
}
