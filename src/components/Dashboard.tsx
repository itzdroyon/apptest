
import React from 'react';
import { Company } from '../types';
import { TrendingUp, AlertCircle, CheckCircle, Globe } from 'lucide-react';

interface DashboardProps {
    stats: {
        total: number;
        analyzed: number;
        avgScore: number;
        opportunities: number;
    };
}

export const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <StatCard
                label="Total Empresas"
                value={stats.total}
                icon={<Globe className="w-5 h-5 text-blue-600" />}
                color="bg-blue-50"
            />
            <StatCard
                label="Analizadas"
                value={stats.analyzed}
                icon={<CheckCircle className="w-5 h-5 text-indigo-600" />}
                color="bg-indigo-50"
            />
            <StatCard
                label="Puntuación Media"
                value={stats.avgScore.toFixed(0)}
                icon={<TrendingUp className="w-5 h-5 text-green-600" />}
                color="bg-green-50"
            />
            <StatCard
                label="Oportunidades"
                value={stats.opportunities}
                icon={<AlertCircle className="w-5 h-5 text-orange-600" />}
                color="bg-orange-50"
            />
        </div>
    );
};

const StatCard = ({ label, value, icon, color }: any) => (
    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
        <div>
            <p className="text-sm text-gray-500 font-medium mb-1">{label}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
            {icon}
        </div>
    </div>
);
