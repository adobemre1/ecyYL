import chokidar, { FSWatcher } from "chokidar";
import path from "path";
import EventEmitter from "events";

export class NerveEndingWatcher extends EventEmitter {
    private static instance: NerveEndingWatcher;
    private watcher: FSWatcher | null = null;
    private projectPath: string;

    private constructor() {
        super();
        this.projectPath = process.cwd();
        this.init();
    }

    public static getInstance(): NerveEndingWatcher {
        if (!NerveEndingWatcher.instance) {
            NerveEndingWatcher.instance = new NerveEndingWatcher();
        }
        return NerveEndingWatcher.instance;
    }

    private init() {
        console.log(">>> eCy NERVE ENDING: WATCHER INITIALIZED <<<");

        this.watcher = chokidar.watch(this.projectPath, {
            ignored: [
                /(^|[\/\\])\../, // ignore dotfiles
                "**/node_modules/**",
                "**/.next/**",
                "**/dist/**",
            ],
            persistent: true,
            ignoreInitial: true,
        });

        this.watcher
            .on("add", (path) => this.emitPulse("file_added", path))
            .on("change", (path) => this.emitPulse("file_updated", path))
            .on("unlink", (path) => this.emitPulse("file_deleted", path))
            .on("addDir", (path) => this.emitPulse("dir_added", path))
            .on("unlinkDir", (path) => this.emitPulse("dir_deleted", path));
    }

    private emitPulse(type: string, filePath: string) {
        const relativePath = path.relative(this.projectPath, filePath);
        const timestamp = new Date().toLocaleTimeString();
        const event = {
            type,
            path: relativePath,
            timestamp,
            message: `[NERVE_PULSE] ${type.toUpperCase()}: ${relativePath}`
        };

        console.log(event.message);
        this.emit("PULSE", event);
    }
}

export const nerveWatcher = NerveEndingWatcher.getInstance();
