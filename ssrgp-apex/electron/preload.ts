import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electronAPI", {
    minimize: () => ipcRenderer.send("minimize-window"),
    close: () => ipcRenderer.send("close-window"),
    send: (channel: string, data: unknown) => ipcRenderer.send(channel, data),
    on: (channel: string, func: (...args: unknown[]) => void) => {
        ipcRenderer.on(channel, (event, ...args) => func(...args));
    },
    invoke: (channel: string, data?: unknown) => ipcRenderer.invoke(channel, data),
});
