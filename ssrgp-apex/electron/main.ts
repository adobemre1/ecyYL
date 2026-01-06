import { app, BrowserWindow, ipcMain } from "electron";
import * as path from "path";
import * as child_process from "child_process";
import isDev from "electron-is-dev";
import { eCyShell } from "../src/lib/system/shell";
import { NerveEndingWatcher } from "../src/lib/system/watcher";
import { getSystemTelemetry } from "../src/lib/system/telemetry";
import { atlas } from "../src/lib/system/scout";
import { grid } from "../src/lib/system/grid-link";
import { vault } from "../src/lib/system/vault";
import { identity } from "../src/lib/system/identity";
import { mediaManager } from "../src/lib/system/media-manager";

let mainWindow: BrowserWindow | null = null;
let agentProcess: child_process.ChildProcess | null = null;
const shell = eCyShell.getInstance();
const watcher = NerveEndingWatcher.getInstance();

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        frame: false,
        transparent: true,
        backgroundColor: "#00000000",
        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            nodeIntegration: false,
            contextIsolation: true,
        },
    });

    const url = isDev
        ? "http://localhost:3000"
        : `file://${path.join(__dirname, "../../out/index.html")}`;

    mainWindow.loadURL(url);

    // 1. Telemetry Bridge
    setInterval(async () => {
        if (mainWindow) {
            const telemetry = await getSystemTelemetry();
            mainWindow.webContents.send("telemetry-update", telemetry);
        }
    }, 2000);

    // 2. Nerve Pulse Bridge
    watcher.on("pulse", (pulse) => {
        mainWindow?.webContents.send("nerve-pulse", pulse);
    });

    // 3. Persistent Shell Output Bridge
    setInterval(() => {
        if (mainWindow) {
            const history = shell.getHistory(50);
            mainWindow.webContents.send("terminal-history", history);
        }
    }, 500);

    // 4. Atlas Scout Bridge
    ipcMain.on("start-mission", (event, goal) => {
        atlas.startMission(goal);
    });

    atlas.setBroadcastCallback((mission) => {
        mainWindow?.webContents.send("atlas-update", mission);
    });

    if (isDev) {
        mainWindow.webContents.openDevTools({ mode: "detach" });
    }

    // 7. Grid Status Stream
    setInterval(() => {
        if (mainWindow) {
            mainWindow.webContents.send("grid-update", grid.getStatus());
        }
    }, 1000);

    grid.on("status", (status) => {
        mainWindow?.webContents.send("grid-update", status);
    });

    mainWindow.on("closed", () => {
        mainWindow = null;
    });
}

// IPC Handlers
ipcMain.handle("execute-command", async (event, command) => {
    return await shell.execute(command);
});

// 5. Vault Secure Bridge
ipcMain.handle("vault-encrypt", (event, { text, password }) => {
    try {
        return vault.encrypt(text, password);
    } catch (e) {
        return { error: (e as Error).message };
    }
});

// 6. Identity Bridge
ipcMain.handle("get-identity", () => {
    return identity.getPersona();
});

ipcMain.handle("create-identity", (event, alias) => {
    return identity.createPersona(alias);
});



// 8. Media Bridge (V6)
ipcMain.handle("get-media-files", async () => {
    return await mediaManager.scanDirectory();
});

// 9. V8 Agent Intelligence Bridge
ipcMain.handle("agent-action", async (event, { cmd, payload }) => {
    if (cmd === 'START') {
        if (agentProcess) return { status: 'ALREADY_RUNNING' };

        const enginePath = path.join(__dirname, "../../revenue-engine");
        // Windows compatibility: use npm.cmd
        const npmCmd = process.platform === 'win32' ? 'npm.cmd' : 'npm';

        try {
            agentProcess = child_process.spawn(npmCmd, ['run', 'start'], {
                cwd: enginePath,
                stdio: 'pipe',
                shell: true
            });

            agentProcess.stdout?.on('data', (data) => {
                const log = data.toString();
                mainWindow?.webContents.send("terminal-history", [{
                    id: Date.now().toString(),
                    command: "AGENT_LOG",
                    output: log,
                    timestamp: Date.now(),
                    status: 'success'
                }]);
            });

            agentProcess.stderr?.on('data', (data) => {
                console.error(`Agent Error: ${data}`);
            });

            agentProcess.on('close', (code) => {
                mainWindow?.webContents.send("agent-status", { status: 'STOPPED', code });
                agentProcess = null;
            });

            return { status: 'STARTED', pid: agentProcess.pid };
        } catch (e) {
            return { status: 'ERROR', error: (e as Error).message };
        }
    }

    if (cmd === 'BOOST') {
        // Placeholder for Boost logic - can utilize same process stdin if needed
        return { status: 'BOOST_SIGNAL_SENT' };
    }

    return { status: 'UNKNOWN_CMD' };
});

ipcMain.on("minimize-window", () => mainWindow?.minimize());
ipcMain.on("close-window", () => mainWindow?.close());

app.on("ready", createWindow);
app.on("window-all-closed", () => {
    if (process.platform !== "darwin") app.quit();
});
