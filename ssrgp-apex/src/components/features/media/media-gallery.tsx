"use client";

import React, { useState, useEffect } from 'react';
import { Play, Image as ImageIcon, Trash2, Download } from 'lucide-react';

interface MediaItem {
    id: string;
    type: 'video' | 'image' | 'audio';
    name: string;
    size: string;
    date: string;
    path?: string;
}

/**
 * MediaGallery Component
 * Inspired by 'adminmart' file manager patterns.
 * Provides visual management of generated assets.
 */
export default function MediaGallery() {
    // Real Data State
    const [items, setItems] = useState<MediaItem[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMedia = async () => {
            if ((window as any).electronAPI) {
                try {
                    const files = await (window as any).electronAPI.invoke('get-media-files');
                    setItems(files || []);
                } catch (e) {
                    console.error("Media Fetch Error:", e);
                } finally {
                    setLoading(false);
                }
            } else {
                // Browser Fallback (Mock) for dev environment without Electron
                setTimeout(() => {
                    setItems([
                        { id: '1', type: 'video', name: 'DEMO_MODE_viral_hook.mp4', size: '12MB', date: '2025-01-05' },
                    ]);
                    setLoading(false);
                }, 1000);
            }
        };

        fetchMedia();
        // Poll for updates every 10 seconds
        const interval = setInterval(fetchMedia, 10000);
        return () => clearInterval(interval);
    }, []);

    if (loading) {
        return (
            <div className="glass-card tron-border p-6 h-full flex flex-col items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-tron-blue"></div>
                <p className="mt-4 text-[10px] text-tron-blue animate-pulse">SYNCING_FILE_SYSTEM...</p>
            </div>
        );
    }

    return (
        <div className="glass-card tron-border p-6 h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold matrix-text">ASSET VAULT</h3>
                <span className="text-xs text-slate-400">{items.length} ITEMS // STORAGE OPTIMIZED</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 overflow-y-auto pr-2 custom-scrollbar">
                {items.length === 0 ? (
                    <div className="col-span-full text-center py-10 text-slate-500 text-xs">
                        NO ASSETS FOUND IN OUTPUT DIRECTORY
                    </div>
                ) : items.map((item) => (
                    <div key={item.id} className="relative group bg-white/5 border border-white/10 rounded-lg p-3 hover:border-tron-blue transition-colors">
                        <div className="aspect-video bg-black/40 rounded flex items-center justify-center mb-3 group-hover:bg-black/60 transition-colors cursor-pointer">
                            {item.type === 'video' ? <Play className="text-white/50 group-hover:text-tron-blue" /> : <ImageIcon className="text-white/50 group-hover:text-purple-400" />}
                        </div>

                        <div className="flex justify-between items-start">
                            <div className="overflow-hidden">
                                <p className="text-sm font-medium text-slate-200 truncate">{item.name}</p>
                                <p className="text-[10px] text-slate-500">{item.size} • {item.date}</p>
                            </div>

                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1 hover:bg-white/10 rounded text-slate-400 hover:text-white"><Download size={14} /></button>
                                <button className="p-1 hover:bg-red-500/20 rounded text-slate-400 hover:text-red-500"><Trash2 size={14} /></button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 text-center text-[10px] text-slate-600">
                SECURE STORAGE • ENCRYPTED • AUTO-PRUNE ACTIVE
            </div>
        </div>
    );
}
