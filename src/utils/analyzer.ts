
import axios from 'axios';
import { Company, AnalysisResult, AuditPoint } from '../types';

const PROXY_URL = 'http://localhost:3001/api/analyze';

export const analyzeCompany = async (company: Company): Promise<Company> => {
    if (!company.url) {
        return {
            ...company,
            status: 'completed',
            score: 0,
            tags: ['No Web'],
            analysis: { isHttps: false }
        };
    }

    try {
        const response = await axios.get(`${PROXY_URL}?url=${encodeURIComponent(company.url)}`);
        const data = response.data;

        // Basic Analysis
        const analysis: AnalysisResult = {
            statusCode: data.status,
            isHttps: data.isHttps,
            loadTime: data.duration,
            title: data.content.title,
            description: data.content.description,
            generator: data.content.generator,
            bodySample: data.content.bodySample,
        };

        // Scoring Logic
        let score = 100;
        const tags: string[] = [];
        const auditPoints: AuditPoint[] = [];

        // 1. Connection / Status
        if (analysis.statusCode && analysis.statusCode >= 400) {
            score = 0;
            tags.push('Broken Link');
            auditPoints.push({
                title: 'Website inaccesible',
                description: `El sitio web devolvió un error ${analysis.statusCode}.`,
                severity: 'critical'
            });
            return { ...company, status: 'completed', score, tags, analysis };
        }

        // 2. HTTPS
        if (!analysis.isHttps) {
            score -= 20;
            tags.push('Insecure');
            auditPoints.push({
                title: 'Sitio No Seguro',
                description: 'La web no utiliza HTTPS, lo que penaliza el SEO y la confianza.',
                severity: 'critical'
            });
        }

        // 3. Performance (Latency)
        if (analysis.loadTime && analysis.loadTime > 2000) {
            score -= 15;
            tags.push('Slow');
            auditPoints.push({
                title: 'Velocidad de carga lenta',
                description: `El tiempo de respuesta del servidor fue de ${(analysis.loadTime / 1000).toFixed(2)}s, lo ideal es < 0.5s.`,
                severity: 'warning'
            });
        }

        // 4. Content / SEO
        if (!analysis.title || analysis.title.length < 10) {
            score -= 10;
            tags.push('Poor SEO');
            auditPoints.push({
                title: 'Título de página ausente o corto',
                description: 'El título es fundamental para el posicionamiento en Google.',
                severity: 'warning'
            });
        }

        if (!analysis.description) {
            score -= 10;
            auditPoints.push({
                title: 'Sin Meta Descripción',
                description: 'Falta la descripción que aparece en los resultados de búsqueda.',
                severity: 'info'
            });
        }

        // 5. Obsolescence signals
        const copyrightYear = (analysis.bodySample?.match(/20\d{2}/g) || []).map(Number).sort().pop();
        const currentYear = new Date().getFullYear();
        if (copyrightYear && copyrightYear < currentYear - 2) {
            score -= 15;
            tags.push('Obsolete Content');
            auditPoints.push({
                title: 'Contenido desactualizado',
                description: `Se detectó fecha ${copyrightYear} en el pie de página.`,
                severity: 'warning'
            });
        }

        // Final Score Floor
        score = Math.max(0, score);

        // Auto-tagging
        if (score < 50) tags.push('Needs Redesign');
        if (score >= 90) tags.push('Good Condition');

        return {
            ...company,
            status: 'completed',
            score,
            tags,
            analysis
        };

    } catch (error) {
        console.error("Analysis failed for", company.url, error);
        return {
            ...company,
            status: 'error',
            tags: ['Error'],
            score: 0
        };
    }
};
