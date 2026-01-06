export const GHOST_USER_AGENTS = [
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Safari/537.36",
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:109.0) Gecko/20100101 Firefox/121.0"
];

export class GhostEngine {
    public static getRandomUA(): string {
        return GHOST_USER_AGENTS[Math.floor(Math.random() * GHOST_USER_AGENTS.length)];
    }

    public static getHumanJitter(base = 1000): number {
        // Adds +/- 50% jitter to a base delay
        const multiplier = 0.5 + Math.random();
        return Math.floor(base * multiplier);
    }

    public static getRandomViewport(): { width: number, height: number } {
        const widths = [1366, 1440, 1536, 1920];
        const width = widths[Math.floor(Math.random() * widths.length)];
        const height = Math.floor(width * 0.5625); // 16:9 ratio
        return { width, height };
    }

    public static getGhostInjectionScript(): string {
        return `
      // Mask automation flags
      Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
      
      // Spoof hardware
      Object.defineProperty(navigator, 'deviceMemory', { get: () => 8 });
      Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 8 });
      
      // Add fake plugins
      Object.defineProperty(navigator, 'plugins', { get: () => [1, 2, 3, 4, 5] });
      
      console.log('>>> eCy GHOST INJECTION ACTIVE <<<');
    `;
    }
}
