"use client";

import { useState, useEffect } from "react";

interface Persona {
    did: string;
    alias: string;
    publicKey: string;
}

export default function IdentityPanel() {
    const [persona, setPersona] = useState<Persona | null>(null);
    const [aliasInput, setAliasInput] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchIdentity = async () => {
            if (window.electronAPI) {
                const p = await window.electronAPI.invoke("get-identity");
                setPersona(p as Persona);
            }
        };
        fetchIdentity();
    }, []);

    const handleMint = async () => {
        if (!aliasInput.trim() || !window.electronAPI) return;
        setLoading(true);
        const p = await window.electronAPI.invoke("create-identity", aliasInput);
        setPersona(p as Persona);
        setLoading(false);
    };

    const handleNuke = async () => {
        if (!window.electronAPI) return;
        if (!confirm("CRITICAL WARNING: This will permanently erase your Identity keys. You cannot undo this.")) return;

        await window.electronAPI.invoke("nuke-identity");
        setPersona(null);
    };

    return (
        <div className="glass-card tron-border p-4 h-full flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 p-2 opacity-20">
                <svg className="w-12 h-12 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>

            <h3 className="matrix-text text-xs font-bold uppercase tracking-widest mb-4 z-10">Sovereign Identity // Persona</h3>

            <div className="flex-1 flex flex-col justify-center gap-4 z-10">
                {persona ? (
                    <div className="space-y-4 animate-in fade-in duration-500">
                        <div className="bg-purple-500/10 border border-purple-500/30 p-3 rounded-lg">
                            <p className="text-[8px] text-purple-500 uppercase tracking-widest mb-1">Alias Identity</p>
                            <p className="text-lg font-bold text-white tracking-tight">{persona.alias}</p>
                        </div>

                        <div className="space-y-1">
                            <p className="text-[8px] text-slate-500 uppercase">Decentralized ID (DID)</p>
                            <p className="text-[9px] text-slate-300 font-mono break-all">{persona.did}</p>
                        </div>

                        <div className="space-y-1">
                            <p className="text-[8px] text-slate-500 uppercase">Public Key (Ed25519)</p>
                            <p className="text-[8px] text-slate-400 font-mono truncate">{persona.publicKey}</p>
                        </div>

                        <button
                            onClick={handleNuke}
                            className="w-full py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 text-[10px] uppercase font-bold rounded transition-colors border border-red-500/30"
                        >
                            [NUKE IDENTITY]
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4 animate-in fade-in duration-500">
                        <div className="text-center space-y-2">
                            <p className="text-xs text-slate-400">No Active Persona Found.</p>
                            <p className="text-[10px] text-slate-500">Mint a new Sovereign Identity to begin.</p>
                        </div>

                        <input
                            type="text"
                            value={aliasInput}
                            onChange={(e) => setAliasInput(e.target.value)}
                            placeholder="ENTER CODENAME..."
                            className="w-full bg-black/20 border border-white/10 rounded p-2 text-[10px] text-white focus:border-purple-500 outline-none text-center uppercase"
                        />

                        <button
                            onClick={handleMint}
                            disabled={loading}
                            className="w-full py-2 bg-purple-500/10 hover:bg-purple-500/20 text-purple-500 text-[10px] uppercase font-bold rounded transition-colors border border-purple-500/30 disabled:opacity-50"
                        >
                            {loading ? "[MINTING...]" : "[MINT IDENTITY]"}
                        </button>
                    </div>
                )}
            </div>

            <div className="mt-4 text-[10px] text-slate-600 font-mono z-10 flex justify-between">
                <span>STATUS: {persona ? "SOVEREIGN" : "ANONYMOUS"}</span>
                <span>SECURE_STORE: ACTIVE</span>
            </div>
        </div>
    );
}
