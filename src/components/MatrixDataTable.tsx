import React, { useState, useEffect } from 'react';
import { Table, Search, Download, ArrowUpDown, ShieldCheck, Activity, Clock, Layers } from 'lucide-react';
import { OperationalDataset, MonthCode, HelicopterCode, MetricType, Scenario } from '../types';
import { ALL_HELICOPTERS } from '../data/fleetData';

interface MatrixDataTableProps {
  dataset: OperationalDataset;
  selectedMonths: MonthCode[];
  selectedHelicopters: HelicopterCode[];
  activeMetric?: MetricType | 'ALL';
  scenario: Scenario;
  onExportCSV: () => void;
}

export const MatrixDataTable: React.FC<MatrixDataTableProps> = ({
  dataset,
  selectedMonths,
  selectedHelicopters,
  activeMetric,
  scenario,
  onExportCSV,
}) => {
  const [metric, setMetric] = useState<MetricType | 'ALL'>('ALL');

  useEffect(() => {
    if (activeMetric) {
      setMetric(activeMetric);
    }
  }, [activeMetric]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortAsc, setSortAsc] = useState(true);

  const visibleHelis = ALL_HELICOPTERS.filter((h) => selectedHelicopters.includes(h));

  // Filter months by search term
  const filteredMonths = selectedMonths.filter((m) =>
    m.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getConditionalClass = (val: number, mType: MetricType) => {
    if (val === 0) return 'text-slate-400 bg-slate-50';

    if (mType === 'FA') {
      if (val >= scenario.targets.faTarget) return 'text-emerald-800 font-semibold bg-emerald-50';
      if (val >= 35) return 'text-amber-800 bg-amber-50';
      return 'text-red-800 font-semibold bg-red-50';
    }

    if (mType === 'FO') {
      if (val >= scenario.targets.foTarget) return 'text-emerald-800 font-semibold bg-emerald-50';
      if (val >= 50) return 'text-amber-800 bg-amber-50';
      return 'text-red-800 font-semibold bg-red-50';
    }

    // FOQ
    if (val >= 15) return 'text-indigo-800 font-bold bg-indigo-50';
    if (val >= 5) return 'text-blue-800 bg-blue-50';
    return 'text-slate-700';
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4 text-slate-800">
      
      {/* Table Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
            <Table className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Matriz Dinâmica de Dados (Estilo Power BI Matrix)
            </h3>
            <p className="text-xs text-slate-500">
              Visualização detalhada por Mês x Aeronave ({scenario.name})
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          
          {/* Search Box */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            <input
              type="text"
              placeholder="Buscar mês..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-white border border-slate-300 text-slate-900 text-xs pl-8 pr-3 py-1.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 w-36"
            />
          </div>

          {/* Metric Selector Buttons */}
          <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-200 text-xs">
            <button
              onClick={() => setMetric('ALL')}
              className={`px-2.5 py-1 rounded font-medium transition-all ${
                metric === 'ALL'
                  ? 'bg-blue-600 text-white font-semibold shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tudo
            </button>
            <button
              onClick={() => setMetric('FA')}
              className={`px-2.5 py-1 rounded font-medium transition-all ${
                metric === 'FA'
                  ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              FA
            </button>
            <button
              onClick={() => setMetric('FO')}
              className={`px-2.5 py-1 rounded font-medium transition-all ${
                metric === 'FO'
                  ? 'bg-amber-600 text-white font-semibold shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              FO
            </button>
            <button
              onClick={() => setMetric('FOQ')}
              className={`px-2.5 py-1 rounded font-medium transition-all ${
                metric === 'FOQ'
                  ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              FOQ
            </button>
          </div>

          {/* Export Button */}
          <button
            onClick={onExportCSV}
            className="bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV</span>
          </button>

        </div>
      </div>

      {/* Main Pivot Grid */}
      <div className="overflow-x-auto border border-slate-200 rounded-lg">
        <table className="w-full text-xs text-left text-slate-700 border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 uppercase text-[10px] font-bold border-b border-slate-200">
              <th className="p-3 font-bold text-slate-800 sticky left-0 bg-slate-50 z-10 shadow-sm">
                Mês
              </th>
              {metric === 'ALL' && <th className="p-3 font-semibold text-blue-700">Métrica</th>}
              {visibleHelis.map((h) => (
                <th key={h} className="p-3 text-center font-bold text-slate-800">
                  {h}
                </th>
              ))}
              <th className="p-3 text-center font-bold text-blue-700 bg-slate-100/60">
                Resumo Frota
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredMonths.map((m) => {
              const metricsToRender: MetricType[] =
                metric === 'ALL' ? ['FA', 'FO', 'FOQ'] : [metric];

              return metricsToRender.map((mType, index) => {
                const row = dataset[mType].find((d) => d.month === m);
                if (!row) return null;

                return (
                  <tr
                    key={`${m}_${mType}`}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      index === 0 ? 'border-t border-slate-200' : ''
                    }`}
                  >
                    {/* Month name only on first metric row */}
                    {index === 0 ? (
                      <td
                        rowSpan={metricsToRender.length}
                        className="p-3 font-bold text-slate-900 bg-slate-50/60 sticky left-0 z-10 border-r border-slate-200"
                      >
                        {m}
                      </td>
                    ) : null}

                    {/* Metric Type Label */}
                    {metric === 'ALL' && (
                      <td className="p-2.5 font-semibold text-xs border-r border-slate-200">
                        {mType === 'FA' ? (
                          <span className="text-emerald-700 flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3" /> FA (%)
                          </span>
                        ) : mType === 'FO' ? (
                          <span className="text-amber-700 flex items-center gap-1">
                            <Activity className="w-3 h-3" /> FO (%)
                          </span>
                        ) : (
                          <span className="text-indigo-700 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> FOQ
                          </span>
                        )}
                      </td>
                    )}

                    {/* Helicopter Values */}
                    {visibleHelis.map((h) => {
                      const val = row[h] || 0;
                      return (
                        <td
                          key={h}
                          className={`p-2.5 text-center transition-colors ${getConditionalClass(
                            val,
                            mType
                          )}`}
                        >
                          {val === 0 ? '-' : `${val}${mType === 'FOQ' ? '' : '%'}`}
                        </td>
                      );
                    })}

                    {/* Fleet Summary Column */}
                    <td className="p-2.5 text-center font-bold text-blue-700 bg-slate-50/60 border-l border-slate-200">
                      {row.mediaFrota}
                      {mType === 'FOQ' ? ' (Total)' : '% (Média)'}
                    </td>
                  </tr>
                );
              });
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
};
