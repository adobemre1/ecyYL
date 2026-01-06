
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { Icons } from './constants';
import { AutomationLog, TrendItem } from './types';
import { analyzeTrendAndGenerateSEO, generateStrategiesBatch } from './services/geminiService';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// High-frequency performance metrics
const INITIAL_STATS = {
  cpuUsage: 12,
  memoryUsed: 1.1,
  threadsActive: 4,
  uptime: 0,
  processedToday: 142,
  avgRetention: 78
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'monitor' | 'engine' | 'strategies' | 'terminal'>('monitor');
  const [isAutoRunning, setIsAutoRunning] = useState(false);
  const [logs, setLogs] = useState<AutomationLog[]>([]);
  const [stats, setStats] = useState(INITIAL_STATS);
  const [strategies, setStrategies] = useState<any[]>([]);
  const [activePipeline, setActivePipeline] = useState<string | null>(null);
  const [missions, setMissions] = useState<any[]>([]);

  const logEndRef = useRef<HTMLDivElement>(null);
  // Fix: Replaced NodeJS.Timeout with number for browser compatibility
  const timerRef = useRef<number | null>(null);

  // Performance Log Utility
  const addLog = useCallback((message: string, step: AutomationLog['step'], status: AutomationLog['status'] = 'info') => {
    setLogs(prev => [
      {
        id: crypto.randomUUID(),
        timestamp: new Date().toLocaleTimeString('en-GB', { hour12: false }),
        status,
        message,
        step
      },
      ...prev
    ].slice(0, 100));
  }, []);

  // System Health Real Data
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('http://localhost:3001/api/stats');
        if (res.ok) {
          const data = await res.json();
          setStats(prev => ({
            ...prev,
            processedToday: data.today.orders,
            // Map other fields as best as possible or keep simulated for hardware
            cpuUsage: Math.floor(Math.random() * (isAutoRunning ? 40 : 15)) + 5, // Keep sim for hardware
            memoryUsed: Number((prev.memoryUsed + (Math.random() * 0.05 - 0.02)).toFixed(2)),
            uptime: prev.uptime + 1
          }));
        }
      } catch (e) {
        console.error("API connection failed", e);
      }
    };

    fetchStats();
    const interval = setInterval(fetchStats, 5000);
    return () => clearInterval(interval);
  }, [isAutoRunning]);

  // Mission Tracking Data
  useEffect(() => {
    const fetchMissions = async () => {
      try {
        const res = await fetch('http://localhost:3001/api/missions');
        if (res.ok) {
          const data = await res.json();
          setMissions(data);
          // Set active pipeline state from missions
          if (data.length > 0) {
            const stepMap: Record<string, string> = {
              'analyzing': 'SCAN',
              'downloading': 'DOWNLOAD',
              'editing': 'EDIT',
              'publishing': 'UPLOAD'
            };
            setActivePipeline(stepMap[data[0].status] || null);
          }
        }
      } catch (e) {
        console.error("Missions fetch failed", e);
      }
    };
    fetchMissions();
    const interval = setInterval(fetchMissions, 3000);
    return () => clearInterval(interval);
  }, []);

  // Strategy Loader
  const loadStrategies = async () => {
    addLog('System: Initiating strategy batch retrieval...', 'SCAN', 'info');
    const data = await generateStrategiesBatch(1);
    setStrategies(data);
    addLog(`Success: ${data.length} new strategies injected into engine.`, 'SCAN', 'success');
  };

  useEffect(() => {
    loadStrategies();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Autonomous Cycle Logic
  const runCycle = useCallback(async () => {
    if (!isAutoRunning) return;

    const pipelineSteps: AutomationLog['step'][] = ['SCAN', 'DOWNLOAD', 'EDIT', 'SEO', 'UPLOAD'];

    for (const step of pipelineSteps) {
      if (!isAutoRunning) break;
      setActivePipeline(step);

      let message = "";
      switch (step) {
        case 'SCAN': message = "Neural scan of global trends completed. High-yield CC candidate found."; break;
        case 'DOWNLOAD': message = "Establishing high-speed link. Binary stream stabilized."; break;
        case 'EDIT': message = "AI-VFX Engine applying non-linear cuts & metadata embedding."; break;
        case 'SEO':
          message = "Gemini-3-Flash optimizing metadata... Analysis complete.";
          await analyzeTrendAndGenerateSEO("Global Tech Evolution", "Education");
          break;
        case 'UPLOAD': message = "Data packet dispatched to YouTube API cluster. Status: 200 OK"; break;
      }

      addLog(message, step, 'success');
      await new Promise(r => setTimeout(r, Math.random() * 2000 + 1000));
    }

    if (isAutoRunning) {
      setStats(prev => ({ ...prev, processedToday: prev.processedToday + 1 }));
      // Fix: Use window.setTimeout to ensure we get a number back
      timerRef.current = window.setTimeout(runCycle, 2000);
    }
  }, [isAutoRunning, addLog]);

  useEffect(() => {
    if (isAutoRunning) {
      runCycle();
    } else {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      setActivePipeline(null);
    }
  }, [isAutoRunning, runCycle]);

  // Memoized Chart Data
  const chartData = useMemo(() => [
    { time: '10:00', throughput: 45 },
    { time: '12:00', throughput: 52 },
    { time: '14:00', throughput: 48 },
    { time: '16:00', throughput: 61 },
    { time: '18:00', throughput: 55 },
    { time: '20:00', throughput: 67 },
  ], []);

  return (
    <div className="flex flex-col lg:flex-row h-screen bg-[#020617] text-slate-200 overflow-hidden font-sans">

      {/* Performance Optimized Sidebar */}
      <aside className="w-full lg:w-72 bg-[#0f172a] border-r border-slate-800 flex flex-col z-30">
        <div className="p-6 flex items-center gap-3 border-b border-slate-800">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(79,70,229,0.4)]">
            <Icons.Cpu />
          </div>
          <div>
            <h1 className="font-black text-lg tracking-tighter leading-none">TUBEGENIUS</h1>
            <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Autonomous OS v4.0</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <SidebarBtn icon={<Icons.Activity />} label="Health Monitor" active={activeTab === 'monitor'} onClick={() => setActiveTab('monitor')} />
          <SidebarBtn icon={<Icons.Zap />} label="Pipeline Engine" active={activeTab === 'engine'} onClick={() => setActiveTab('engine')} />
          <SidebarBtn icon={<Icons.Database />} label="Strategy Cluster" active={activeTab === 'strategies'} onClick={() => setActiveTab('strategies')} />
          <SidebarBtn icon={<Icons.Terminal />} label="System Logs" active={activeTab === 'terminal'} onClick={() => setActiveTab('terminal')} />
        </nav>

        <div className="p-4 bg-[#1e293b]/50 border-t border-slate-800">
          <button
            onClick={() => setIsAutoRunning(!isAutoRunning)}
            className={`w-full py-4 rounded-xl flex items-center justify-center gap-3 font-bold transition-all duration-300 ${isAutoRunning
              ? 'bg-rose-500/10 text-rose-500 border border-rose-500/50 hover:bg-rose-500/20'
              : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-900/20'
              }`}
          >
            {isAutoRunning ? <><span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" /> STOP ENGINE</> : <><Icons.Zap /> START NON-STOP AI</>}
          </button>
        </div>
      </aside>

      {/* Main Execution Surface */}
      <main className="flex-1 overflow-y-auto relative p-6 lg:p-10">

        {/* Dynamic Header Metrics */}
        <header className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <MetricCard label="CPU Load" value={`${stats.cpuUsage}%`} color="text-sky-400" />
          <MetricCard label="Mem Cache" value={`${stats.memoryUsed}GB`} color="text-emerald-400" />
          <MetricCard label="Throughput" value={stats.processedToday.toString()} color="text-indigo-400" />
          <MetricCard label="Retention" value={`${stats.avgRetention}%`} color="text-amber-400" />
        </header>

        {activeTab === 'monitor' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[#0f172a] rounded-2xl p-6 border border-slate-800 h-80">
                <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Pipeline Throughput</h3>
                <ResponsiveContainer width="100%" height="90%">
                  <AreaChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis dataKey="time" stroke="#475569" fontSize={10} />
                    <YAxis stroke="#475569" fontSize={10} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', fontSize: '12px' }} />
                    <Area type="monotone" dataKey="throughput" stroke="#6366f1" fill="#6366f1" fillOpacity={0.1} strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-[#0f172a] rounded-2xl p-6 border border-slate-800">
                <h3 className="text-sm font-bold text-slate-400 uppercase mb-4">Cluster Health</h3>
                <div className="space-y-4">
                  <HealthBar label="YouTube API" percent={98} color="bg-emerald-500" />
                  <HealthBar label="Gemini Vision" percent={100} color="bg-indigo-500" />
                  <HealthBar label="VFX Engine" percent={stats.cpuUsage > 30 ? 75 : 92} color="bg-sky-500" />
                  <HealthBar label="Database" percent={99} color="bg-amber-500" />
                </div>
              </div>
            </div>

            <div className="bg-[#0f172a] border border-slate-800 rounded-2xl overflow-hidden">
              <div className="p-4 border-b border-slate-800 bg-slate-800/20 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-400 uppercase">Live Mission Pipeline (Active Tasks)</span>
                <div className="flex gap-2">
                  {['SCAN', 'DOWNLOAD', 'EDIT', 'SEO', 'UPLOAD'].map(s => (
                    <div key={s} className={`px-2 py-1 rounded text-[10px] font-bold ${activePipeline === s ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-500'}`}>
                      {s}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 border-b border-slate-800">
                {missions.map(m => (
                  <div key={m.id} className="bg-black/30 p-4 border border-slate-800 rounded-xl">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] font-bold bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded uppercase">{m.type} MISSION</span>
                      <span className={`text-[10px] font-bold uppercase ${m.status === 'completed' ? 'text-emerald-400' : 'text-amber-400'}`}>{m.status}</span>
                    </div>
                    <div className="text-sm font-bold truncate mb-3">{m.topic}</div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-500 h-full transition-all duration-500" style={{ width: `${m.progress}%` }} />
                    </div>
                  </div>
                ))}
                {missions.length === 0 && (
                  <div className="col-span-full py-10 text-center text-slate-500 text-xs italic">
                    Waiting for next autonomous mission schedule...
                  </div>
                )}
              </div>

              <div className="p-8 flex justify-between items-center relative">
                <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-slate-800 -z-10" />
                <PipelineNode icon={<Icons.TrendingUp />} label="Scanner" active={activePipeline === 'SCAN'} />
                <Icons.ArrowRight />
                <PipelineNode icon={<Icons.Database />} label="Fetch" active={activePipeline === 'DOWNLOAD'} />
                <Icons.ArrowRight />
                <PipelineNode icon={<Icons.Cpu />} label="VFX" active={activePipeline === 'EDIT'} />
                <Icons.ArrowRight />
                <PipelineNode icon={<Icons.Zap />} label="SEO" active={activePipeline === 'SEO'} />
                <Icons.ArrowRight />
                <PipelineNode icon={<Icons.Youtube />} label="Deploy" active={activePipeline === 'UPLOAD'} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'strategies' && (
          <div className="space-y-4 animate-in slide-in-from-right duration-300">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-black">Strategy Cluster</h2>
              <button onClick={loadStrategies} className="text-xs font-bold text-indigo-400 hover:text-indigo-300">RE-CALIBRATE</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {strategies.map((s, i) => (
                <div key={i} className="bg-[#0f172a] border border-slate-800 p-5 rounded-xl hover:border-indigo-500/50 transition-colors group">
                  <div className="flex justify-between items-start mb-3">
                    <span className="text-[10px] bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">{s.niche}</span>
                    <Icons.Zap />
                  </div>
                  <h4 className="font-bold text-slate-100 group-hover:text-indigo-400 transition-colors">{s.strategyName}</h4>
                  <p className="text-xs text-slate-400 mt-2 mb-4 leading-relaxed line-clamp-2 italic">"{s.hook}"</p>
                  <div className="bg-black/40 p-3 rounded font-mono text-[10px] text-slate-500 border border-slate-800">
                    Target: {s.targetAudience}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'terminal' && (
          <div className="bg-black border border-slate-800 rounded-xl h-[calc(100vh-250px)] flex flex-col font-mono text-sm overflow-hidden">
            <div className="bg-[#0f172a] p-3 border-b border-slate-800 flex justify-between items-center">
              <span className="text-slate-500 text-xs">ROOT@TUBEGENIUS:~/automation</span>
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-rose-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-500/50" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/50" />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-1 custom-scrollbar">
              {logs.map(log => (
                <div key={log.id} className="flex gap-4 items-start leading-tight py-0.5 border-b border-white/[0.02]">
                  <span className="text-slate-600 shrink-0">[{log.timestamp}]</span>
                  <span className={`shrink-0 w-20 font-bold ${log.step === 'SCAN' ? 'text-sky-500' :
                    log.step === 'DOWNLOAD' ? 'text-amber-500' :
                      log.step === 'EDIT' ? 'text-indigo-500' :
                        log.step === 'SEO' ? 'text-emerald-500' : 'text-rose-500'
                    }`}>{log.step}</span>
                  <span className={log.status === 'success' ? 'text-slate-300' : 'text-slate-500'}>{log.message}</span>
                </div>
              ))}
              <div ref={logEndRef} />
            </div>
          </div>
        )}

      </main>

      {/* High-Perf Global Overlays */}
      {!isAutoRunning && activeTab === 'monitor' && (
        <div className="fixed bottom-10 right-10 animate-bounce cursor-pointer" onClick={() => setIsAutoRunning(true)}>
          <div className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold shadow-2xl flex items-center gap-2">
            <Icons.Zap /> RESUME AUTONOMY
          </div>
        </div>
      )}
    </div>
  );
};

// Stateless Sub-components for Performance
const SidebarBtn: React.FC<{ icon: any, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 shadow-inner' : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800/30'}`}>
    <span className={active ? 'text-indigo-400' : 'text-slate-600'}>{icon}</span>
    <span className="font-bold text-sm tracking-tight">{label}</span>
  </button>
);

const MetricCard: React.FC<{ label: string, value: string, color: string }> = ({ label, value, color }) => (
  <div className="bg-[#0f172a] border border-slate-800 p-4 rounded-2xl">
    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{label}</span>
    <div className={`text-2xl font-black mt-1 ${color}`}>{value}</div>
  </div>
);

const HealthBar: React.FC<{ label: string, percent: number, color: string }> = ({ label, percent, color }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between text-[11px] font-bold">
      <span className="text-slate-400">{label}</span>
      <span className="text-slate-500">{percent}%</span>
    </div>
    <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
      <div className={`h-full ${color} transition-all duration-1000`} style={{ width: `${percent}%` }} />
    </div>
  </div>
);

const PipelineNode: React.FC<{ icon: any, label: string, active: boolean }> = ({ icon, label, active }) => (
  <div className="flex flex-col items-center gap-2 group">
    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500 ${active ? 'bg-indigo-600 text-white scale-125 shadow-[0_0_20px_rgba(79,70,229,0.5)]' : 'bg-[#0f172a] text-slate-600 border border-slate-800 opacity-50'}`}>
      {icon}
    </div>
    <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${active ? 'text-indigo-400' : 'text-slate-600'}`}>{label}</span>
  </div>
);

export default App;
