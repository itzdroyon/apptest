
import React from 'react';
import { Company } from '../types';
import { ExternalLink, RefreshCw, Mail, FileSearch, LayoutDashboard } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

interface ResultsTableProps {
    companies: Company[];
    onAnalyze: (id: string) => void;
    onDelete: (id: string) => void;
    onViewReport: (company: Company) => void;
    onExport: () => void;
}

export const ResultsTable: React.FC<ResultsTableProps> = ({ companies, onAnalyze, onDelete, onViewReport, onExport }) => {
    return (
        <>
            <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                        <LayoutDashboard className="w-5 h-5 text-gray-500" />
                        Resultados
                    </h2>
                    <span className="text-sm text-gray-500">{companies.length} empresas encontradas</span>
                </div>
                <button
                    onClick={onExport}
                    disabled={companies.length === 0}
                    className="text-indigo-600 hover:text-indigo-800 text-sm font-medium disabled:opacity-50 transition-colors"
                >
                    Exportar CSV
                </button>
            </div>
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4">Empresa</th>
                                <th className="px-6 py-4">Categoría</th>
                                <th className="px-6 py-4">Estado Web</th>
                                <th className="px-6 py-4">Score</th>
                                <th className="px-6 py-4 text-right">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {companies.map((company) => (
                                <motion.tr
                                    key={company.id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="hover:bg-gray-50 transition-colors"
                                >
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900">{company.name}</div>
                                        <div className="text-xs text-gray-500">{company.city}</div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{company.category}</td>
                                    <td className="px-6 py-4">
                                        {company.url ? (
                                            <a href={company.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-indigo-600 hover:underline">
                                                {new URL(company.url).hostname}
                                                <ExternalLink className="w-3 h-3" />
                                            </a>
                                        ) : (
                                            <span className="text-red-500 text-xs font-semibold bg-red-50 px-2 py-1 rounded-full">Sin Web</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        {company.status === 'completed' && company.score !== undefined ? (
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 bg-gray-200 rounded-full h-2 overflow-hidden">
                                                    <div
                                                        className={clsx("h-full rounded-full", {
                                                            'bg-green-500': company.score >= 90,
                                                            'bg-yellow-500': company.score >= 50 && company.score < 90,
                                                            'bg-red-500': company.score < 50
                                                        })}
                                                        style={{ width: `${company.score}%` }}
                                                    />
                                                </div>
                                                <span className="font-semibold text-gray-700">{company.score}</span>
                                            </div>
                                        ) : (
                                            <span className="text-gray-400 text-xs">-</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            {company.status === 'pending' && (
                                                <button onClick={() => onAnalyze(company.id)} className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg" title="Analizar">
                                                    <RefreshCw className="w-4 h-4" />
                                                </button>
                                            )}
                                            {company.status === 'analyzing' && (
                                                <RefreshCw className="w-4 h-4 animate-spin text-indigo-500" />
                                            )}
                                            {company.status === 'completed' && (
                                                <>
                                                    <button onClick={() => onViewReport(company)} className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg" title="Ver Informe">
                                                        <FileSearch className="w-4 h-4" />
                                                    </button>
                                                    <button onClick={() => onViewReport(company)} className="p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg" title="Generar Email">
                                                        <Mail className="w-4 h-4" />
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </motion.tr>
                            ))}
                            {companies.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                                        No hay empresas cargadas. Importa un CSV o añade manualmente.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};
