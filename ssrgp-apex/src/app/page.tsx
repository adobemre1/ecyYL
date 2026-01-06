"use client";

import { useState, useEffect } from "react";
import { useSystem } from "@/hooks/use-system";
import Terminal from "@/components/console/terminal";
import Dashboard from "@/components/console/dashboard";
import AtlasPanel from "@/components/console/atlas-panel";
import VaultClient from "@/components/features/vault/client";
import TitleBar from "@/components/console/title-bar";
import LogTerminal from "@/components/features/revenue/log-terminal";

export default function Home() {
  const { grid } = useSystem();
  const [pulse, setPulse] = useState(false);
  const [alert, setAlert] = useState(false);

  useEffect(() => {
    const api = (window as any).electronAPI;
    if (!api) return;

    const handlePulse = () => {
      setPulse(true);
      setTimeout(() => setPulse(false), 500);
    };

    const handleTelemetry = (data: any) => {
      setAlert(data.gpuTemp > 75 || data.cpu > 90);
    };

    api.on("nerve-pulse", handlePulse);
    api.on("telemetry-update", handleTelemetry);
  }, []);

  return (
    <main className={`min-h-screen p-4 md:p-6 flex flex-col gap-4 max-w-[1400px] mx-auto h-screen overflow-hidden transition-all duration-300 scanline relative ${alert ? "ring-4 ring-red-500/50" : ""}`}>
      <TitleBar />

      {/* Header */}
      <header className="flex justify-between items-center bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-lg shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded bg-tron-blue/20 flex items-center justify-center border border-tron-blue/40 shadow-[0_0_15px_rgba(0,243,255,0.2)]">
            <span className="text-tron-blue font-bold text-xl">Σ</span>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter text-white flex items-center gap-2">
              APEX <span className="text-tron-blue">GRID</span> COMMAND
            </h1>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-matrix-green animate-pulse"></span>
              <p className="text-[9px] text-slate-400 uppercase tracking-[0.4em]">Protocol 6.0 // Revenue Oautopilot Active</p>
            </div>
          </div>
        </div>
        <div className="text-right flex items-center gap-6">
          <div className="hidden md:block">
            <p className="text-[9px] text-slate-500 uppercase">Latency</p>
            <p className="text-xs font-mono text-matrix-green">{grid.latency}ms</p>
          </div>
          <div className="h-8 w-px bg-white/10"></div>
          <div>
            <p className="text-[9px] text-slate-500 uppercase">System Time</p>
            <p className="text-xs font-mono text-white">{new Date().toLocaleTimeString()}</p>
          </div>
        </div>
      </header>

      {/* Grid Layout (6-3-3 Pattern) */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-4 min-h-0">
        {/* Core Logic Column */}
        <div className="md:col-span-6 flex flex-col min-h-0">
          <Terminal />
        </div>

        {/* Telemetry & Revenue Column */}
        <div className="md:col-span-3 flex flex-col gap-4 min-h-0">
          <div className="flex-[3] min-h-0">
            <LogTerminal />
          </div>
          <div className="flex-[2] min-h-0">
            <Dashboard />
          </div>
        </div>

        {/* Intelligence & Assets Column */}
        <div className="md:col-span-3 flex flex-col gap-4 min-h-0">
          <div className="flex-1 min-h-0">
            <AtlasPanel />
          </div>
          <div className="h-[200px] shrink-0">
            <VaultClient />
          </div>
        </div>
      </div>

      {/* Footer / Status Bar */}
      <footer className="text-[10px] flex justify-between text-slate-500 border-t border-white/5 pt-4">
        <div className="flex gap-4">
          <span className="flex items-center gap-1">
            <span className={`w-1.5 h-1.5 rounded-full ${grid.connected ? "bg-green-500" : "bg-red-500"}`}></span>
            GRID_LINK: {grid.mode} ({grid.peers} Peers)
          </span>
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-tron-blue"></span> NEURAL_CORE: SYNC</span>
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span> ATLAS_PROT: ACTIVE</span>
        </div>
        <div>
          DESIGNED FOR SIR // &copy; {new Date().getFullYear()} eCy CORE
        </div>
      </footer>
    </main>
  );
}
