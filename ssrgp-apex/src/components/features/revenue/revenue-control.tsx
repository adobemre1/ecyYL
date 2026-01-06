"use client";

import { useState } from "react";
import { useEngineControl } from "@/hooks/use-engine-control";
import { useRevenue } from "@/hooks/use-revenue";
import { useSystem } from "@/hooks/use-system";
import { Activity, Video, Globe, Zap, ImageIcon, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

export default function RevenueControl() {
    const { stats, loading } = useRevenue();
    const { pulse } = useSystem();
    const { triggerCycle, boostTopic } = useEngineControl();

    const [triggering, setTriggering] = useState(false);
    const [boosting, setBoosting] = useState(false);

    const handleTrigger = async () => {
        setTriggering(true);
        try {
            toast.info("INITIATING SUPREME CYCLE...", {
                description: "Revenue Core synchronization started."
            });

            // V8 Integration: Call Main Process Agent Bridge
            if ((window as any).electronAPI) {
                const result = await (window as any).electronAPI.invoke('agent-action', { cmd: 'START' });
                if (result.status === 'STARTED') {
                    toast.success("AGENTS DEPLOYED", {
                        description: `PID: ${result.pid} // Core Online`
                    });
                } else if (result.status === 'ALREADY_RUNNING') {
                    toast.warning("AGENTS ACTIVE", { description: "Core is already running." });
                } else {
                    throw new Error(result.error || "Unknown Error");
                }
            } else {
                // Browser Fallback
                await triggerCycle();
                toast.success("DEMO CYCLE INITIATED");
            }

        } catch (error) {
            toast.error("CYCLE FAILURE", {
                description: "Could not initiate automation protocols."
            });
        } finally {
            setTriggering(false);
        }
    };

    const handleBoost = async () => {
        setBoosting(true);
        try {
            if ((window as any).electronAPI) {
                await (window as any).electronAPI.invoke('agent-action', { cmd: 'BOOST' });
                toast.success("BOOST PROTOCOL SENT", { description: "Traffic optimization engaged." });
            } else {
                await boostTopic("Apex Alpha Protocol");
                toast.success("DEMO BOOST ACTIVE");
            }
        } catch (error) {
            toast.error("BOOST FAILURE");
        } finally {
            setBoosting(false);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center h-full">
            <div className="animate-pulse matrix-text text-[10px] text-tron-blue">SYNCING_REVENUE_CORE...</div>
        </div>
    );

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col h-full gap-4"
        >
            <header className="flex justify-between items-center border-b border-white/5 pb-2">
                <div className="flex items-center gap-2">
                    <Activity className={`w-3 h-3 ${pulse ? 'text-tron-blue animate-pulse' : 'text-slate-500'}`} />
                    <h3 className="matrix-text text-xs uppercase tracking-tighter">Engine Control</h3>
                </div>
                <div className="flex gap-2">
                    <motion.span
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-[8px] bg-tron-blue/10 text-tron-blue px-1.5 py-0.5 rounded border border-tron-blue/20"
                    >
                        V4.0_GOLDEN
                    </motion.span>
                </div>
            </header>

            <div className="grid grid-cols-2 gap-3">
                <StatBox
                    label="Produced Shorts"
                    value={stats?.today.shorts || 0}
                    icon={<Video className="w-3 h-3 text-purple-400" />}
                    color="purple"
                    delay={0.1}
                />
                <StatBox
                    label="Articles Published"
                    value={stats?.today.articles || 0}
                    icon={<Globe className="w-3 h-3 text-blue-400" />}
                    color="blue"
                    delay={0.2}
                />
                <div className="col-span-2">
                    <StatBox
                        label="Est. Passive ROI (24h)"
                        value={`$${stats?.today.revenue?.toFixed(2) || "0.00"}`}
                        icon={<Zap className="w-3 h-3 text-supreme-gold" />}
                        color="amber"
                        isHero
                        delay={0.3}
                    />
                </div>
                <StatBox
                    label="Visual Assets"
                    value={stats?.today.orders ? stats.today.orders * 2 : 0}
                    icon={<ImageIcon className="w-3 h-3 text-amber-400" />}
                    color="amber"
                    delay={0.4}
                />
                <StatBox
                    label="Success Rate"
                    value={`${stats?.automation.successRate || 100}%`}
                    icon={<Zap className="w-3 h-3 text-matrix-green" />}
                    color="green"
                    delay={0.5}
                />
            </div>

            <div className="mt-auto flex flex-col gap-2">
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleBoost}
                    disabled={boosting}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded border transition-colors duration-300 group relative overflow-hidden ${boosting
                        ? "bg-slate-800 border-white/10 opacity-50 cursor-not-allowed"
                        : "bg-matrix-green/10 border-matrix-green/50 hover:bg-matrix-green/20 hover:border-matrix-green shadow-[0_0_15px_rgba(0,255,65,0.1)]"
                        }`}
                >
                    <Zap className={`w-3 h-3 text-matrix-green ${boosting ? 'animate-spin' : 'group-hover:animate-bounce'}`} />
                    <span className="text-[10px] font-bold tracking-[0.2em] text-white uppercase">One-Click Boost</span>
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleTrigger}
                    disabled={triggering}
                    className={`flex items-center justify-center gap-2 py-2.5 rounded border transition-colors duration-300 group relative overflow-hidden ${triggering
                        ? "bg-slate-800 border-white/10 opacity-50 cursor-not-allowed"
                        : "bg-tron-blue/10 border-tron-blue/50 hover:bg-tron-blue/20 hover:border-tron-blue shadow-[0_0_15px_rgba(0,243,255,0.1)]"
                        }`}
                >
                    {triggering ? (
                        <span className="matrix-text animate-pulse text-[10px]">INITIATING...</span>
                    ) : (
                        <>
                            <Play className="w-3 h-3 text-tron-blue group-hover:scale-125 transition-transform" />
                            <span className="text-[10px] font-bold tracking-[0.2em] text-white uppercase">Trigger Cycle</span>
                        </>
                    )}
                </motion.button>
            </div>
        </motion.div>
    );
}

function StatBox({ label, value, icon, color, isHero, delay = 0 }: { label: string; value: string | number; icon: React.ReactNode; color: string; isHero?: boolean; delay?: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.3 }}
            className={`p-3 glass-card border-l-2 border-${color}-500/50 bg-${color}-500/5 hover:bg-${color}-500/10 transition-colors ${isHero ? 'bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 shadow-lg' : ''}`}
        >
            <div className="flex items-center gap-2 mb-1">
                {icon}
                <span className="text-[8px] text-slate-500 uppercase font-bold">{label}</span>
            </div>
            <div className={`text-lg font-mono font-bold text-white pl-5 ${isHero ? 'text-xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500' : ''}`}>
                {value}
            </div>
        </motion.div>
    );
}
