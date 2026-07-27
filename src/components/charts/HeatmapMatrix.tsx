import React, { useState, useEffect } from 'react';
import { OperationalDataset, MonthCode, HelicopterCode, MetricType } from '../../types';
import { ALL_HELICOPTERS } from '../../data/fleetData';

interface HeatmapMatrixProps {
  dataset: OperationalDataset;
  selectedMonths: MonthCode[];
  selectedHelicopters: HelicopterCode[];
  activeMetric?: MetricType | 'ALL';
}

export const HeatmapMatrix: React.FC<HeatmapMatrixProps> = ({
  dataset,
  selectedMonths,
  selectedHelicopters,
  activeMetric,
}) => {
  const [metric, setMetric] = useState<MetricType>('FA');

  useEffect(() => {
    if (activeMetric && activeMetric !== 'ALL') {
      setMetric(activeMetric);
    }
  }, [activeMetric]);

  const visibleHelis = ALL_HELICOPTERS.filter((h) => selectedHelicopters.includes(h));
  const rows = dataset[metric].filter((m) => selectedMonths.includes(m.month));

  const getCellColor = (val: number) => {
    if (val === 0) return 'bg-slate-100 text-slate-400 border-slate-200'; // inactive

    if (metric === 'FA') {
      if (val >= 50) return 'bg-emerald-50 text-emerald-800 border-emerald-200 font-semibold';
      if (val >= 40) return 'bg-blue-50 text-blue-800 border-blue-200';
      if (val >= 30) return 'bg-amber-50 text-amber-800 border-amber-200';
      return 'bg-red-50 text-red-800 border-red-200 font-semibold';
    }

    if (metric === 'FO') {
      if (val >= 75) return 'bg-emerald-50 text-emerald-800 border-emerald-200 font-semibold';
      if (val >= 60) return 'bg-blue-50 text-blue-800 border-blue-200';
      if (val >= 40) return 'bg-amber-50 text-amber-800 border-amber-200';
      return 'bg-red-50 text-red-800 border-red-200 font-semibold';
    }

    // FOQ
    if (val >= 15) return 'bg-indigo-50 text-indigo-800 border-indigo-200 font-bold';
    if (val >= 5) return 'bg-blue-50 text-blue-800 border-blue-200';
    if (val >= 2) return 'bg-slate-100 text-slate-700 border-slate-200';
    return 'bg-amber-50 text-amber-800 border-amber-200';
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <span>Matriz de Heatmap Operacional (Mês x Aeronave)</span>
          </h3>
          <p className="text-xs text-slate-500">
            Mapeamento térmico de desempenho para identificação rápida de gargalos
          </p>
        </div>

        {/* Metric Selector */}
        <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-200 text-xs">
          <button
            onClick={() => setMetric('FA')}
            className={`px-3 py-1 rounded font-medium transition-all ${
              metric === 'FA'
                ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            FA (Disponib.)
          </button>
          <button
            onClick={() => setMetric('FO')}
            className={`px-3 py-1 rounded font-medium transition-all ${
              metric === 'FO'
                ? 'bg-amber-600 text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            FO (Orgânica)
          </button>
          <button
            onClick={() => setMetric('FOQ')}
            className={`px-3 py-1 rounded font-medium transition-all ${
              metric === 'FOQ'
                ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            FOQ
          </button>
        </div>
      </div>

      {/* Grid Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left text-slate-700 border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-200">
              <th className="p-2.5 font-bold text-slate-800">Mês</th>
              {visibleHelis.map((h) => (
                <th key={h} className="p-2.5 text-center font-bold text-slate-800">
                  {h}
                </th>
              ))}
              <th className="p-2.5 text-center font-bold text-blue-600 bg-slate-100/60">
                {metric === 'FOQ' ? 'Total Frota' : 'Média Frota'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row) => (
              <tr key={row.month} className="hover:bg-slate-50/80 transition-colors">
                <td className="p-2.5 font-bold text-slate-900 bg-slate-50/50">{row.month}</td>
                {visibleHelis.map((h) => {
                  const val = row[h] || 0;
                  return (
                    <td key={h} className="p-1 text-center">
                      <div
                        className={`py-1.5 px-2 rounded border text-center transition-all ${getCellColor(
                          val
                        )}`}
                      >
                        {val === 0 ? '-' : `${val}${metric === 'FOQ' ? '' : '%'}`}
                      </div>
                    </td>
                  );
                })}
                <td className="p-2 text-center font-bold text-blue-600 bg-slate-50/50">
                  {row.mediaFrota}
                  {metric === 'FOQ' ? '' : '%'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Heatmap Legend */}
      <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100 gap-2">
        <span className="font-semibold text-slate-700">Legenda de Cores:</span>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-emerald-100 border border-emerald-300" />
            <span>Alta Perf.</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-blue-100 border border-blue-300" />
            <span>Esperado</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-amber-100 border border-amber-300" />
            <span>Atenção</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-red-100 border border-red-300" />
            <span>Abaixo Meta</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded bg-slate-100 border border-slate-200" />
            <span>Inativo</span>
          </div>
        </div>
      </div>

    </div>
  );
};
