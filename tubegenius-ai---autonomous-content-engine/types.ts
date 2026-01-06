
export interface TrendItem {
  id: string;
  title: string;
  views: string;
  growth: number;
  category: string;
  thumbnail: string;
}

export interface AutomationLog {
  id: string;
  timestamp: string;
  status: 'info' | 'success' | 'warning' | 'error';
  message: string;
  step: 'SCAN' | 'DOWNLOAD' | 'EDIT' | 'SEO' | 'UPLOAD';
}

export interface Strategy {
  id: number;
  name: string;
  description: string;
  prompt: string;
  niche: string;
  viralPotential?: number;
}

export interface VideoDraft {
  title: string;
  description: string;
  tags: string[];
  scheduledTime: string;
  status: 'draft' | 'queued' | 'processing' | 'published';
}
