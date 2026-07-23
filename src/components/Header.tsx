import React from 'react';
import { Sliders, BarChart3, Table, FileText, Download, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react';
import { Scenario } from '../types';

interface HeaderProps {
  scenarios: Scenario[];
  activeScenario: Scenario;
  compareScenario?: Scenario;
  onSelectScenario: (id: string) => void;
  onToggleCompare: (id?: string) => void;
  activeTab: 'overview' | 'scenarios' | 'matrix' | 'report';
  onTabChange: (tab: 'overview' | 'scenarios' | 'matrix' | 'report') => void;
  onResetFilters: () => void;
  onExportCSV: () => void;
  onOpenScenarioModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  scenarios,
  activeScenario,
  compareScenario,
  onSelectScenario,
  onToggleCompare,
  activeTab,
  onTabChange,
  onResetFilters,
  onExportCSV,
  onOpenScenarioModal,
}) => {
  return (
    <header className="bg-white border-b border-slate-200 text-slate-900 sticky top-0 z-30 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between py-3 gap-3">
          
          {/* Logo and App Title */}
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 p-2.5 rounded-xl shadow-sm flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block">
                  Operational BI
                </span>
              </div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-slate-800">
                  Dashboard Operacional de Helicópteros
                </h1>
                <span className="bg-blue-50 text-blue-700 text-[11px] px-2 py-0.5 rounded font-medium border border-blue-200">
                  Flight Analytics
                </span>
              </div>
            </div>
          </div>

          {/* Scenario Selector & Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            
            {/* Active Scenario Dropdown */}
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg p-1">
              <span className="text-xs text-slate-500 px-2 font-medium flex items-center gap-1">
                <Sliders className="w-3.5 h-3.5 text-blue-600" />
                Cenário:
              </span>
              <select
                value={activeScenario.id}
                onChange={(e) => onSelectScenario(e.target.value)}
                className="bg-white text-slate-800 text-xs font-semibold rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 border border-slate-200 cursor-pointer"
              >
                {scenarios.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} {s.isBaseline ? ' (Real)' : ''}
                  </option>
                ))}
              </select>
            </div>

            {/* Compare Scenario Toggle */}
            <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg p-1">
              <span className="text-xs text-slate-500 px-2 font-medium">Comparar:</span>
              <select
                value={compareScenario ? compareScenario.id : ''}
                onChange={(e) => onToggleCompare(e.target.value || undefined)}
                className="bg-white text-slate-800 text-xs font-semibold rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-500 border border-slate-200 cursor-pointer"
              >
                <option value="">Nenhum (Visão Única)</option>
                {scenarios
                  .filter((s) => s.id !== activeScenario.id)
                  .map((s) => (
                    <option key={s.id} value={s.id}>
                      vs {s.name}
                    </option>
                  ))}
              </select>
            </div>

            {/* Custom Scenario Builder Button */}
            <button
              onClick={onOpenScenarioModal}
              className="bg-slate-900 hover:bg-black text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Simulador What-If</span>
            </button>

            {/* Export CSV */}
            <button
              onClick={onExportCSV}
              title="Exportar dados em CSV"
              className="bg-white hover:bg-slate-50 text-slate-700 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-slate-200 transition-colors flex items-center gap-1"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exportar</span>
            </button>

            {/* Reset Filters */}
            <button
              onClick={onResetFilters}
              title="Restaurar filtros originais"
              className="bg-white hover:bg-slate-50 text-slate-600 text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 transition-colors flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>

          </div>
        </div>

        {/* Navigation Tabs (Style Power BI Pages) */}
        <div className="flex items-center space-x-1 border-t border-slate-200 pt-1 overflow-x-auto no-scrollbar">
          <button
            onClick={() => onTabChange('overview')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-t-lg transition-all whitespace-nowrap border-b-2 ${
              activeTab === 'overview'
                ? 'bg-slate-50 text-blue-600 border-blue-600'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 border-transparent'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Painel Executivo & Gráficos</span>
          </button>

          <button
            onClick={() => onTabChange('scenarios')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-t-lg transition-all whitespace-nowrap border-b-2 ${
              activeTab === 'scenarios'
                ? 'bg-slate-50 text-blue-600 border-blue-600'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 border-transparent'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>Simulador & Comparador de Cenários</span>
          </button>

          <button
            onClick={() => onTabChange('matrix')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-t-lg transition-all whitespace-nowrap border-b-2 ${
              activeTab === 'matrix'
                ? 'bg-slate-50 text-blue-600 border-blue-600'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 border-transparent'
            }`}
          >
            <Table className="w-4 h-4" />
            <span>Matriz de Dados (Pivot BI)</span>
          </button>

          <button
            onClick={() => onTabChange('report')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-t-lg transition-all whitespace-nowrap border-b-2 ${
              activeTab === 'report'
                ? 'bg-slate-50 text-blue-600 border-blue-600'
                : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50 border-transparent'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Relatório & Diagnóstico da Frota</span>
          </button>
        </div>

      </div>
    </header>
  );
};
