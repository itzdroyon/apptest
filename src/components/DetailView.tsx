
import React, { useState } from 'react';
import { Company, AuditPoint } from '../types';
import { X, Copy, Check, Mail } from 'lucide-react';

interface DetailViewProps {
    company: Company;
    onClose: () => void;
}

export const DetailView: React.FC<DetailViewProps> = ({ company, onClose }) => {
    const [emailType, setEmailType] = useState<'short' | 'long'>('short');
    const [copied, setCopied] = useState(false);

    const auditPoints = company.analysis ? generateAuditPoints(company) : [];

    const generateEmail = (type: 'short' | 'long') => {
        const subject = `Mejora para ${company.name}`;
        const problems = auditPoints.slice(0, 3).map(p => `- ${p.title}`).join('\n');

        if (type === 'short') {
            return `Hola,\n\nHe visto la web de ${company.name} y detecté algunos puntos que podrían estar afectando a sus ventas:\n\n${problems}\n\nAyudo a negocios locales a mejorar esto. ¿Te interesa ver cómo quedaría una versión optimizada?\n\nSaludos.`;
        } else {
            return `Hola equipo de ${company.name},\n\nEstuve analizando su presencia digital y noté que su sitio web tiene un gran potencial, pero actualmente presenta algunos problemas técnicos que podrían estar costándoles clientes:\n\n${problems}\n\nEn mi agencia nos especializamos en modernizar webs para negocios de ${company.category}. Me gustaría ofrecerles una auditoría gratuita más detallada y una propuesta de rediseño.\n\n¿Tienen 5 minutos esta semana para charlar?\n\nAtentamente,\n[Tu Nombre]`;
        }
    };

    const currentEmail = generateEmail(emailType);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(currentEmail);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row">

                {/* Left: Report */}
                <div className="md:w-1/2 p-6 border-b md:border-b-0 md:border-r border-gray-100">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-900">{company.name}</h2>
                            <a href={company.url || '#'} target="_blank" className="text-indigo-600 text-sm hover:underline">
                                {company.url || 'Sin sitio web'}
                            </a>
                        </div>
                        <div className="text-right">
                            <div className="text-3xl font-bold text-gray-900">{company.score ?? 0}</div>
                            <div className="text-xs text-gray-500 uppercase tracking-wide">Score</div>
                        </div>
                    </div>

                    <div className="space-y-4 mt-6">
                        <h3 className="font-semibold text-gray-800 border-b pb-2">Resultados de Auditoría</h3>
                        {auditPoints.length === 0 ? (
                            <p className="text-gray-500 italic">No se encontraron problemas críticos o no se ha analizado.</p>
                        ) : (
                            <ul className="space-y-3">
                                {auditPoints.map((point, idx) => (
                                    <li key={idx} className="flex gap-3">
                                        <span className={`flex-shrink-0 w-2 h-2 mt-2 rounded-full ${point.severity === 'critical' ? 'bg-red-500' :
                                                point.severity === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
                                            }`} />
                                        <div>
                                            <p className="font-medium text-gray-800 text-sm">{point.title}</p>
                                            <p className="text-xs text-gray-500">{point.description}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    <div className="mt-8">
                        <h3 className="font-semibold text-gray-800 border-b pb-2 mb-3">Datos Técnicos</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <span className="block text-gray-500 text-xs">HTTPS</span>
                                <span className={company.analysis?.isHttps ? "text-green-600" : "text-red-500"}>
                                    {company.analysis?.isHttps ? "Seguro" : "Inseguro"}
                                </span>
                            </div>
                            <div>
                                <span className="block text-gray-500 text-xs">Servidor</span>
                                <span className="text-gray-800">{company.analysis?.generator || "Desconocido"}</span>
                            </div>
                            <div>
                                <span className="block text-gray-500 text-xs">Carga</span>
                                <span className="text-gray-800">{company.analysis?.loadTime ? `${(company.analysis.loadTime / 1000).toFixed(2)}s` : "-"}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Action / Email */}
                <div className="md:w-1/2 p-6 bg-gray-50 flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            Generador de Email
                        </h3>
                        <button onClick={onClose} className="p-1 hover:bg-gray-200 rounded-full text-gray-400 hover:text-gray-600">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex gap-2 mb-4 bg-white p-1 rounded-lg border border-gray-200 w-fit">
                        <button
                            onClick={() => setEmailType('short')}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${emailType === 'short' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            Corto
                        </button>
                        <button
                            onClick={() => setEmailType('long')}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${emailType === 'long' ? 'bg-indigo-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100'
                                }`}
                        >
                            Largo
                        </button>
                    </div>

                    <div className="flex-1 bg-white border border-gray-200 rounded-lg p-4 text-sm text-gray-700 whitespace-pre-wrap font-mono mb-4 overflow-y-auto">
                        {currentEmail}
                    </div>

                    <button
                        onClick={copyToClipboard}
                        className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-lg font-medium transition-colors"
                    >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        {copied ? 'Copiado al portapapeles' : 'Copiar Email'}
                    </button>
                </div>
            </div>
        </div>
    );
};

// Start logic for helper function, ideally this should be shared or imported, for now I duplicate logic or move it to a util
// In a real app, 'auditPoints' should be stored in the Company object on analysis.
// For now, I'll re-implement a light generator here or just trust what is in company.tags/analysis
function generateAuditPoints(company: Company): AuditPoint[] {
    // This logic mimics the analyzer.ts but regenerates the displayable points
    // Ideally, analyzer.ts should have saved these points in company.auditPoints
    // But our Company interface might not have auditPoints. Let's check types/index.ts.
    // I defined 'AuditPoint' in types but didn't add it to Company interface explicitly in the first write?
    // Let's check `types/index.ts` content I wrote.
    // I added "tags" and "analysis". I did NOT add "auditPoints" to Company interface. 
    // So I have to regenerate them.

    const points: AuditPoint[] = [];
    const { analysis, score } = company;

    if (!analysis) return [];

    if (analysis.statusCode && analysis.statusCode >= 400) {
        points.push({ title: 'Sitio Inaccesible', description: `Error ${analysis.statusCode}`, severity: 'critical' });
    }
    if (!analysis.isHttps) {
        points.push({ title: 'No Seguro (Sin HTTPS)', description: 'Muestra advertencia a usuarios', severity: 'critical' });
    }
    if (analysis.loadTime && analysis.loadTime > 2000) {
        points.push({ title: 'Carga Lenta', description: '> 2 segundos', severity: 'warning' });
    }
    if (score && score < 50) {
        points.push({ title: 'Necesita Rediseño', description: 'Puntuación global baja', severity: 'warning' });
    }

    return points;
}
