import React from 'react';
import { Filter, Calendar, Plane, Layers, CheckSquare, Square, Eye, RefreshCw } from 'lucide-react';
import { MonthCode, HelicopterCode, MetricType, FilterState, QuarterCode, SemesterCode } from '../types';
import { ALL_MONTHS, ALL_HELICOPTERS } from '../data/fleetData';

interface FilterSlicersProps {
  filterState: FilterState;
  onFilterChange: (newFilters: Partial<FilterState>) => void;
  onResetFilters: () => void;
}

export const FilterSlicers: React.FC<FilterSlicersProps> = ({
  filterState,
  onFilterChange,
  onResetFilters,
}) => {
  const toggleMonth = (m: MonthCode) => {
    let updated: MonthCode[];
    if (filterState.selectedMonths.includes(m)) {
      if (filterState.selectedMonths.length === 1) return; // keep at least 1
      updated = filterState.selectedMonths.filter((item) => item !== m);
    } else {
      updated = [...filterState.selectedMonths, m];
    }
    onFilterChange({ selectedMonths: updated, quarterFilter: undefined, semesterFilter: undefined });
  };

  const toggleHelicopter = (h: HelicopterCode) => {
    let updated: HelicopterCode[];
    if (filterState.selectedHelicopters.includes(h)) {
      if (filterState.selectedHelicopters.length === 1) return;
      updated = filterState.selectedHelicopters.filter((item) => item !== h);
    } else {
      updated = [...filterState.selectedHelicopters, h];
    }
    onFilterChange({ selectedHelicopters: updated });
  };

  const selectQuarter = (q: QuarterCode | 'ALL') => {
    if (q === 'ALL') {
      onFilterChange({ selectedMonths: [...ALL_MONTHS], quarterFilter: 'ALL', semesterFilter: undefined });
      return;
    }
    let months: MonthCode[] = [];
    if (q === 'Q1') months = ['Jan', 'Fev', 'Mar'];
    if (q === 'Q2') months = ['Abr', 'Mai', 'Jun'];
    if (q === 'Q3') months = ['Jul', 'Ago', 'Set'];
    if (q === 'Q4') months = ['Out', 'Nov', 'Dez'];
    onFilterChange({ selectedMonths: months, quarterFilter: q, semesterFilter: undefined });
  };

  const selectSemester = (s: SemesterCode) => {
    let months: MonthCode[] = [];
    if (s === 'S1') months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'];
    if (s === 'S2') months = ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    onFilterChange({ selectedMonths: months, semesterFilter: s, quarterFilter: undefined });
  };

  const selectAllHelicopters = () => {
    onFilterChange({ selectedHelicopters: [...ALL_HELICOPTERS] });
  };

  const selectActiveHelicoptersOnly = () => {
    // H4 is inactive in baseline, so filter H1, H2, H3, H5, H6
    onFilterChange({ selectedHelicopters: ['H1', 'H2', 'H3', 'H5', 'H6'] });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 text-slate-800 shadow-sm flex flex-col gap-5">
      
      {/* Slicer Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2 text-slate-800 font-semibold text-sm">
          <Filter className="w-4 h-4 text-blue-600" />
          <span>Filtros Globais</span>
        </div>
        <button
          onClick={onResetFilters}
          className="text-xs text-slate-400 hover:text-blue-600 transition-colors flex items-center gap-1"
          title="Limpar todos os filtros"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Limpar</span>
        </button>
      </div>

      {/* Metric Selector Slicer */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-blue-600" />
          Métrica (FA/FO/FOQ)
        </label>
        <div className="grid grid-cols-2 gap-1.5 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
          <button
            onClick={() => onFilterChange({ activeMetric: 'ALL' })}
            className={`text-xs py-1.5 px-2 rounded font-medium transition-all ${
              filterState.activeMetric === 'ALL'
                ? 'bg-slate-900 text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Todas (FA, FO, FOQ)
          </button>
          <button
            onClick={() => onFilterChange({ activeMetric: 'FA' })}
            className={`text-xs py-1.5 px-2 rounded font-medium transition-all ${
              filterState.activeMetric === 'FA'
                ? 'bg-blue-600 text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            FA (Disponib.)
          </button>
          <button
            onClick={() => onFilterChange({ activeMetric: 'FO' })}
            className={`text-xs py-1.5 px-2 rounded font-medium transition-all ${
              filterState.activeMetric === 'FO'
                ? 'bg-amber-600 text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            FO (Orgânica)
          </button>
          <button
            onClick={() => onFilterChange({ activeMetric: 'FOQ' })}
            className={`text-xs py-1.5 px-2 rounded font-medium transition-all ${
              filterState.activeMetric === 'FOQ'
                ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            FOQ (Quantidade)
          </button>
        </div>
      </div>

      {/* Period / Periodicity Presets Slicer */}
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-blue-600" />
          Período (Meses)
        </label>
        
        {/* Quick Presets */}
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => selectQuarter('ALL')}
            className={`text-[11px] px-2 py-1 rounded border transition-colors ${
              filterState.selectedMonths.length === 12
                ? 'bg-blue-600 text-white border-blue-600 font-semibold'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            Ano 2024
          </button>
          <button
            onClick={() => selectSemester('S1')}
            className={`text-[11px] px-2 py-1 rounded border transition-colors ${
              filterState.semesterFilter === 'S1'
                ? 'bg-blue-600 text-white border-blue-600 font-semibold'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            S1 (Jan-Jun)
          </button>
          <button
            onClick={() => selectSemester('S2')}
            className={`text-[11px] px-2 py-1 rounded border transition-colors ${
              filterState.semesterFilter === 'S2'
                ? 'bg-blue-600 text-white border-blue-600 font-semibold'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            S2 (Jul-Dez)
          </button>
        </div>

        <div className="grid grid-cols-4 gap-1 pt-1">
          {(['Q1', 'Q2', 'Q3', 'Q4'] as QuarterCode[]).map((q) => (
            <button
              key={q}
              onClick={() => selectQuarter(q)}
              className={`text-[11px] py-1 rounded font-medium border text-center transition-all ${
                filterState.quarterFilter === q
                  ? 'bg-blue-600 text-white border-blue-600 font-semibold'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {q}
            </button>
          ))}
        </div>

        {/* Month Chips */}
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-1 pt-2 border-t border-slate-100">
          {ALL_MONTHS.map((m) => {
            const isSelected = filterState.selectedMonths.includes(m);
            return (
              <button
                key={m}
                onClick={() => toggleMonth(m)}
                className={`text-[10px] py-1 rounded font-medium transition-all border ${
                  isSelected
                    ? 'bg-blue-600 text-white border-blue-600 font-semibold'
                    : 'bg-slate-50 text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {m}
              </button>
            );
          })}
        </div>
      </div>

      {/* Helicopters Slicer */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Plane className="w-3.5 h-3.5 text-blue-600" />
            Helicópteros ({filterState.selectedHelicopters.length}/6)
          </label>
          <div className="flex gap-2 text-[10px]">
            <button
              onClick={selectAllHelicopters}
              className="text-blue-600 font-medium hover:underline"
            >
              Todos
            </button>
            <span className="text-slate-300">|</span>
            <button
              onClick={selectActiveHelicoptersOnly}
              className="text-blue-600 font-medium hover:underline"
            >
              Sem H4
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {ALL_HELICOPTERS.map((h) => {
            const isSelected = filterState.selectedHelicopters.includes(h);
            return (
              <button
                key={h}
                onClick={() => toggleHelicopter(h)}
                className={`flex items-center justify-between p-2 rounded-md border text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      h === 'H1'
                        ? 'bg-blue-500'
                        : h === 'H2'
                        ? 'bg-emerald-500'
                        : h === 'H3'
                        ? 'bg-amber-500'
                        : h === 'H4'
                        ? 'bg-slate-400'
                        : h === 'H5'
                        ? 'bg-purple-500'
                        : 'bg-cyan-500'
                    }`}
                  />
                  <span>{h}</span>
                </div>
                {isSelected ? (
                  <CheckSquare className="w-3.5 h-3.5 text-blue-400" />
                ) : (
                  <Square className="w-3.5 h-3.5 text-slate-300" />
                )}
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};
