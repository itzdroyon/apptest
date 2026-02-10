
import * as Papa from 'papaparse';
import { Company } from '../types';

export const parseCSV = (file: File): Promise<Company[]> => {
    return new Promise((resolve, reject) => {
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                const companies: Company[] = results.data.map((row: any, index) => {
                    // Normalization
                    const name = row['Name'] || row['name'] || row['Nombre'] || row['Empresa'] || '';
                    const category = row['Category'] || row['category'] || row['Categoría'] || row['Sector'] || '';
                    const city = row['City'] || row['city'] || row['Ciudad'] || row['Location'] || '';
                    let url = row['Website'] || row['website'] || row['Web'] || row['URL'] || '';
                    const phone = row['Phone'] || row['phone'] || row['Teléfono'] || '';
                    const email = row['Email'] || row['email'] || row['Correo'] || '';

                    // Clean URL
                    if (url && !url.startsWith('http')) {
                        // Heuristic: if it looks like a domain, add protocol
                        if (url.includes('.')) {
                            // It will be handled by analyzer, but we can store raw
                        }
                    }

                    return {
                        id: crypto.randomUUID(),
                        name,
                        category,
                        city,
                        url: url || null,
                        phone,
                        email,
                        status: 'pending',
                    } as Company;
                }).filter(c => c.name); // Filter out empty rows without name

                resolve(companies);
            },
            error: (error) => {
                reject(error);
            }
        });
    });
};
