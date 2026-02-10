
import { useState, useCallback } from 'react';
import { Company } from '../types';
import { analyzeCompany } from '../utils/analyzer';

export const useCompanies = () => {
    const [companies, setCompanies] = useState<Company[]>([]);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const addCompanies = useCallback((newCompanies: Company[]) => {
        setCompanies(prev => [...prev, ...newCompanies]);
    }, []);

    const removeCompany = useCallback((id: string) => {
        setCompanies(prev => prev.filter(c => c.id !== id));
    }, []);

    const updateCompany = useCallback((id: string, updates: Partial<Company>) => {
        setCompanies(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
    }, []);

    const runAnalysis = useCallback(async () => {
        setIsAnalyzing(true);

        const pending = companies.filter(c => c.status === 'pending');

        // Process in batches/parallel
        // For simplicity, we process one by one to see progress, or small batches
        // Let's do a simple loop for the PoC
        for (const company of pending) {
            updateCompany(company.id, { status: 'analyzing' });
            const result = await analyzeCompany(company);
            updateCompany(company.id, result);
        }

        setIsAnalyzing(false);
    }, [companies, updateCompany]);

    // Statistics
    const stats = {
        total: companies.length,
        analyzed: companies.filter(c => c.status === 'completed' || c.status === 'error').length,
        avgScore: companies.reduce((acc, c) => acc + (c.score || 0), 0) / (companies.filter(c => c.score !== undefined).length || 1),
        opportunities: companies.filter(c => (c.score || 0) < 50).length
    };

    return {
        companies,
        addCompanies,
        removeCompany,
        updateCompany,
        runAnalysis,
        isAnalyzing,
        stats
    };
};
