export default function VaultClient() {
    return (
        <div className="glass-card tron-border p-4 h-full flex flex-col">
            <h3 className="matrix-text text-xs font-bold uppercase tracking-widest mb-4">Project Vault // Secure Storage</h3>

            <div className="flex-1 flex items-center justify-center border border-dashed border-white/10 rounded-lg">
                <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-white/5 flex items-center justify-center">
                        <svg className="w-8 h-8 text-tron-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <p className="text-[10px] text-slate-500 uppercase tracking-widest">Vault Locked</p>
                    <button className="mt-4 px-4 py-1.5 bg-tron-blue/10 hover:bg-tron-blue/20 text-tron-blue text-[10px] uppercase font-bold rounded transition-colors border border-tron-blue/30">
                        [AUTHENTICATE]
                    </button>
                </div>
            </div>

            <div className="mt-4 text-[10px] text-slate-600 font-mono">
                <p>ALGORITHM: AES-256-GCM</p>
                <p>STATUS: OFFLINE</p>
            </div>
        </div>
    );
}
