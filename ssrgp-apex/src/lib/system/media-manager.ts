import { promises as fs } from "fs";
import * as path from "path";

export interface MediaItem {
    id: string;
    type: 'video' | 'image' | 'audio';
    name: string;
    size: string;
    date: string;
    path: string;
}

export class MediaManager {
    private static instance: MediaManager;
    // Path relative to ssrgp-apex root (where electron runs)
    // Production: resources/revenue-engine/output (if bundled)
    // Dev: ../revenue-engine/output
    private searchPath: string;

    private constructor() {
        // Adjust this path based on your actual project structure
        // Assuming dev environment for now:
        this.searchPath = path.resolve(__dirname, "../../../../../revenue-engine/output");
    }

    public static getInstance(): MediaManager {
        if (!MediaManager.instance) {
            MediaManager.instance = new MediaManager();
        }
        return MediaManager.instance;
    }

    private formatBytes(bytes: number, decimals = 2) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }

    private getFileType(filename: string): 'video' | 'image' | 'audio' {
        const ext = path.extname(filename).toLowerCase();
        if (['.mp4', '.mov', '.webm', '.avi'].includes(ext)) return 'video';
        if (['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext)) return 'image';
        if (['.mp3', '.wav', '.aac'].includes(ext)) return 'audio';
        return 'image'; // Default fallback
    }

    public async scanDirectory(): Promise<MediaItem[]> {
        const items: MediaItem[] = [];
        console.log(`[MediaManager] Scanning: ${this.searchPath}`);

        try {
            await fs.access(this.searchPath);
        } catch (error) {
            console.warn(`[MediaManager] Directory not found: ${this.searchPath}`);
            return [];
        }

        async function walk(dir: string) {
            const list = await fs.readdir(dir, { withFileTypes: true });
            for (const file of list) {
                const res = path.resolve(dir, file.name);
                if (file.isDirectory()) {
                    await walk(res);
                } else {
                    const type = path.extname(file.name).toLowerCase();
                    if (['.mp4', '.jpg', '.png', '.mp3'].includes(type) || true) { // Filter if needed
                        // Simple filter for now, accept all or specific types
                        const stats = await fs.stat(res);
                        items.push({
                            id: Math.random().toString(36).substr(2, 9),
                            type: MediaManager.instance.getFileType(file.name),
                            name: file.name,
                            size: MediaManager.instance.formatBytes(stats.size),
                            date: stats.mtime.toLocaleDateString(),
                            path: res
                        });
                    }
                }
            }
        }

        await walk(this.searchPath);
        return items;
    }
}

export const mediaManager = MediaManager.getInstance();
