
import React, { useRef, useState } from 'react';
import { Upload, FileText, Search, Plus } from 'lucide-react';
import { parseCSV } from '../utils/csvParser';
import { Company } from '../types';

interface InputSectionProps {
    onDataLoaded: (companies: Company[]) => void;
}

export const InputSection: React.FC<InputSectionProps> = ({ onDataLoaded }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [loading, setLoading] = useState(false);
    const [textInput, setTextInput] = useState('');

    const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setLoading(true);
        try {
            const data = await parseCSV(file);
            onDataLoaded(data);
        } catch (error) {
            console.error("Error parsing CSV", error);
            alert("Error al leer el archivo CSV. Asegúrate de que el formato sea correcto.");
        } finally {
            setLoading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const handlePaste = () => {
        // Basic parser for pasted text (assumes Name, Category, City... format or similar)
        const lines = textInput.split('\n').filter(l => l.trim());
        const companies: Company[] = lines.map(line => ({
            id: crypto.randomUUID(),
            name: line.trim(),
            category: 'Unknown', // Placeholder
            city: 'Unknown',
            url: null,
            status: 'pending'
        }));
        onDataLoaded(companies);
        setTextInput('');
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-600" />
                Importar Datos
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* CSV Upload */}
                <div
                    className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer
                ${isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 hover:border-indigo-400'}`}
                    onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        // Handle drop logic here if needed
                    }}
                    onClick={() => fileInputRef.current?.click()}
                >
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept=".csv"
                        onChange={handleFileUpload}
                    />
                    <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                    <p className="text-sm text-gray-600 font-medium">Click o arrastra un archivo CSV</p>
                    <p className="text-xs text-gray-400 mt-1">Columnas detectar: Name, Category, City, Website</p>
                </div>

                {/* Manual Input */}
                <div className="flex flex-col">
                    <textarea
                        className="w-full flex-1 border border-gray-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                        placeholder="Pegar lista de empresas (una por línea)..."
                        value={textInput}
                        onChange={(e) => setTextInput(e.target.value)}
                    />
                    <button
                        onClick={handlePaste}
                        disabled={!textInput.trim()}
                        className="mt-3 bg-indigo-600 text-white py-2 px-4 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        Procesar Texto
                    </button>
                </div>
            </div>
        </div>
    );
};
