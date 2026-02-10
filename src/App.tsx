
import { useState } from 'react'
import { LayoutDashboard, Zap } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { InputSection } from './components/InputSection';
import { ResultsTable } from './components/ResultsTable';
import { DetailView } from './components/DetailView';
import { useCompanies } from './hooks/useCompanies';
import { Company } from './types';
import { exportToCSV } from './utils/exporter';

function App() {
  const { companies, addCompanies, removeCompany, runAnalysis, isAnalyzing, stats } = useCompanies();
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);

  const handleAnalyze = (id: string) => {
    // In a real app this would trigger single analysis
    runAnalysis();
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
              ProspectAI
            </h1>
          </div>
          <div>
            <button
              onClick={runAnalysis}
              disabled={isAnalyzing || companies.length === 0}
              className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isAnalyzing ? 'Analizando...' : 'Iniciar Auditoría Masiva'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Dashboard stats={stats} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Input */}
          <div className="lg:col-span-1 space-y-6">
            <InputSection onDataLoaded={addCompanies} />

            {/* Filters or Sidebar could go here */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hidden lg:block">
              <h3 className="font-semibold text-gray-800 mb-4">Filtrar por Estado</h3>
              <div className="space-y-2">
                {['Todos', 'Sin Web', 'Oportunidades', 'Auditados'].map(filter => (
                  <label key={filter} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-indigo-600">
                    <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500" />
                    {filter}
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Results */}
          <div className="lg:col-span-2">
            <ResultsTable
              companies={companies}
              onDelete={removeCompany}
              onAnalyze={handleAnalyze}
              onViewReport={setSelectedCompany}
              onExport={() => exportToCSV(companies)}
            />
          </div>
        </div>

        {/* Modal */}
        {selectedCompany && (
          <DetailView
            company={selectedCompany}
            onClose={() => setSelectedCompany(null)}
          />
        )}
      </main>
    </div>
  )
}

export default App
