
export interface Company {
    id: string;
    name: string;
    category: string;
    city: string;
    url: string | null; // Can be null if missing
    phone?: string;
    email?: string;
    address?: string;
    socials?: string; // Comma separated or JSON string
    status: 'pending' | 'analyzing' | 'completed' | 'error';
    score?: number;
    tags?: string[]; // "No Web", "Slow", "Obsolete", "Good"
    analysis?: AnalysisResult;
}

export interface AnalysisResult {
    statusCode?: number;
    isHttps: boolean;
    loadTime?: number; // ms
    title?: string;
    description?: string;
    generator?: string; // WordPress, Wix, etc.
    bodySample?: string;
    // Computed fields
    isResponsive?: boolean; // Inferred from meta viewport if possible (requires more complex analysis, for now placeholder)
    lastCopyrightYear?: number;
}

export interface AuditPoint {
    title: string;
    description: string;
    severity: 'critical' | 'warning' | 'info';
}
