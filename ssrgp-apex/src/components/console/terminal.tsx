import { useRef, useEffect, useState } from "react";

export default function Terminal() {
  const [logs, setLogs] = useState<string[]>([
    "eCy STANDALONE GRID ONLINE",
    "IPC NEURAL LINK STABILIZED...",
  ]);
  const [input, setInput] = useState("");
  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const api = window.electronAPI;
    if (!api) return;

    api.on("terminal-history", (...args: unknown[]) => {
      const history = args[0] as string[];
      setLogs(prev => {
        // If history matches the end of existing logs, assume it's valid
        // Cap at 500 lines for performance
        const newLogs = [...prev, ...history];
        return newLogs.slice(-500);
      });
    });

  }, []);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [logs]);

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    const api = window.electronAPI;
    if (!input.trim() || !api) return;

    const currentInput = input.trim();
    setLogs(prev => [...prev, `> ${currentInput}`]);
    setInput("");

    await api.invoke("execute-command", currentInput);
  };

  return (
    <div className="flex flex-col h-full glass-card tron-border p-4 font-mono text-sm overflow-hidden">
      <div className="flex justify-between items-center mb-2 border-b border-white/10 pb-2">
        <span className="matrix-text font-bold uppercase tracking-widest text-xs">Terminal / Console</span>
        <div className="flex gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
          <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
          <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-1 mb-4 scrollbar-hide">
        {logs.map((log, i) => (
          <div key={i} className={log.startsWith(">") ? "text-tron-blue" : "text-slate-300"}>
            <span className="opacity-50 mr-2">[{new Date().toLocaleTimeString()}]</span>
            {log}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      <form onSubmit={handleCommand} className="flex gap-2">
        <span className="matrix-text">eCy@GRID:~$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="bg-transparent flex-1 outline-none text-tron-blue border-b border-white/5 focus:border-tron-blue/50 transition-colors"
          autoFocus
        />
      </form>
    </div>
  );
}
