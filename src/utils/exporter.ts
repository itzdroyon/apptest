
import * as Papa from 'papaparse';
import { Company } from '../types';

export const exportToCSV = (companies: Company[]) => {
    const data = companies.map(c => ({
        Name: c.name,
        Category: c.category,
        City: c.city,
        Website: c.url || '',
        Phone: c.phone || '',
        Email: c.email || '',
        Score: c.score || 0,
        Status: c.status,
        Tags: c.tags?.join(', ') || '',
        "Audit Summary": c.analysis ? `HTTPS: ${c.analysis.isHttps}, Load: ${c.analysis.loadTime}ms` : ''
    }));

    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `prospect_audit_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};
