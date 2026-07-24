import React, { useState, useEffect } from 'react';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  LabelList,
} from 'recharts';
import { OperationalDataset, MonthCode, HelicopterCode, Scenario, MetricType } from '../../types';
import { ALL_HELICOPTERS } from '../../data/fleetData';

interface TrendChartProps {
  dataset: OperationalDataset;
  compareDataset?: OperationalDataset;
  selectedMonths: MonthCode[];
  selectedHelicopters: HelicopterCode[];
  activeMetric?: MetricType | 'ALL';
  scenario: Scenario;
  compareScenario?: Scenario;
}

export const TrendChart: React.FC<TrendChartProps> = ({
  dataset,
  compareDataset,
  selectedMonths,
  selectedHelicopters,
  activeMetric,
  scenario,
  compareScenario,
}) => {
  const [metricMode, setMetricMode] = useState<'COMBINED' | 'FA' | 'FO' | 'FOQ'>('COMBINED');

  useEffect(() => {
    if (activeMetric) {
      setMetricMode(activeMetric === 'ALL' ? 'COMBINED' : activeMetric);
    }
  }, [activeMetric]);

  const activeHelis = selectedHelicopters.length > 0 ? selectedHelicopters : ALL_HELICOPTERS;

  // Prepare recharts data array
  const chartData = selectedMonths.map((m) => {
    const faRow = dataset.FA.find((d) => d.month === m);
    const foRow = dataset.FO.find((d) => d.month === m);
    const foqRow = dataset.FOQ.find((d) => d.month === m);

    const compFaRow = compareDataset?.FA.find((d) => d.month === m);
    const compFoRow = compareDataset?.FO.find((d) => d.month === m);
    const compFoqRow = compareDataset?.FOQ.find((d) => d.month === m);

    let faVal = 0;
    let foVal = 0;
    let foqVal = 0;

    if (faRow && foRow && foqRow) {
      let sumFA = 0;
      let sumFO = 0;
      let sumFOQ = 0;
      activeHelis.forEach((h) => {
        sumFA += faRow[h] || 0;
        sumFO += foRow[h] || 0;
        sumFOQ += foqRow[h] || 0;
      });
      faVal = Number((sumFA / activeHelis.length).toFixed(2));
      foVal = Number((sumFO / activeHelis.length).toFixed(2));
      foqVal = Number(sumFOQ.toFixed(2));
    }

    let compFA: number | undefined = undefined;
    let compFO: number | undefined = undefined;
    let compFOQ: number | undefined = undefined;

    if (compFaRow && compFoRow && compFoqRow) {
      let sumFA = 0;
      let sumFO = 0;
      let sumFOQ = 0;
      activeHelis.forEach((h) => {
        sumFA += compFaRow[h] || 0;
        sumFO += compFoRow[h] || 0;
        sumFOQ += compFoqRow[h] || 0;
      });
      compFA = Number((sumFA / activeHelis.length).toFixed(2));
      compFO = Number((sumFO / activeHelis.length).toFixed(2));
      compFOQ = Number(sumFOQ.toFixed(2));
    }

    return {
      month: m,
      FA: faVal,
      FO: foVal,
      FOQ: foqVal,
      compFA,
      compFO,
      compFOQ,
    };
  });

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4">
      
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <span>Evolução Temporal do Desempenho Operacional</span>
            {compareScenario && (
              <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                vs {compareScenario.name}
              </span>
            )}
          </h3>
          <p className="text-xs text-slate-500">
            Acompanhamento mensal por seleção de frota ({selectedHelicopters.length === 6 ? 'Toda a Frota' : selectedHelicopters.join(', ')}) — FA, FO e FOQ
          </p>
        </div>

        {/* View Mode Toggle */}
        <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-200 text-xs">
          <button
            onClick={() => setMetricMode('COMBINED')}
            className={`px-2.5 py-1 rounded font-medium transition-all ${
              metricMode === 'COMBINED'
                ? 'bg-slate-900 text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Visão Geral
          </button>
          <button
            onClick={() => setMetricMode('FA')}
            className={`px-2.5 py-1 rounded font-medium transition-all ${
              metricMode === 'FA'
                ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            FA (%)
          </button>
          <button
            onClick={() => setMetricMode('FO')}
            className={`px-2.5 py-1 rounded font-medium transition-all ${
              metricMode === 'FO'
                ? 'bg-amber-600 text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            FO (%)
          </button>
          <button
            onClick={() => setMetricMode('FOQ')}
            className={`px-2.5 py-1 rounded font-medium transition-all ${
              metricMode === 'FOQ'
                ? 'bg-indigo-600 text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            FOQ
          </button>
        </div>
      </div>

      {/* Chart Container */}
      <div className="h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.8} />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} tickLine={false} />
            
            {/* Left Y Axis for Percentages (%) */}
            <YAxis
              yAxisId="left"
              stroke="#64748b"
              fontSize={12}
              unit="%"
              domain={[0, 100]}
              tickLine={false}
            />

            {/* Right Y Axis for Normal Number (FOQ) */}
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke="#4f46e5"
              fontSize={12}
              domain={[0, 95]}
              tickLine={false}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                borderColor: '#cbd5e1',
                borderRadius: '0.5rem',
                color: '#0f172a',
                fontSize: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
              }}
              formatter={(value: any, name: any) => {
                if (typeof value === 'number') {
                  const nameStr = String(name || '');
                  const isPercentage = nameStr.startsWith('FA') || nameStr.startsWith('FO ') || nameStr === 'FO';
                  return [
                    `${value}${isPercentage ? '%' : ''}`,
                    name
                  ];
                }
                return [value, name];
              }}
            />
            <Legend
              wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }}
              iconType="circle"
            />

            {/* Target lines */}
            <ReferenceLine
              yAxisId="left"
              y={scenario.targets.faTarget}
              stroke="#059669"
              strokeDasharray="4 4"
              label={{ value: `Meta FA (${scenario.targets.faTarget}%)`, fill: '#059669', fontSize: 10 }}
            />
            <ReferenceLine
              yAxisId="left"
              y={scenario.targets.foTarget}
              stroke="#d97706"
              strokeDasharray="4 4"
              label={{ value: `Meta FO (${scenario.targets.foTarget}%)`, fill: '#d97706', fontSize: 10 }}
            />

            {/* Render lines and bars depending on selected metricMode */}
            {(metricMode === 'COMBINED' || metricMode === 'FA') && (
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="FA"
                name={`FA - Disponibilidade (${scenario.name})`}
                stroke="#059669"
                strokeWidth={3}
                dot={{ r: 4, fill: '#059669' }}
                activeDot={{ r: 6 }}
              />
            )}

            {(metricMode === 'COMBINED' || metricMode === 'FO') && (
              <Bar
                yAxisId="left"
                dataKey="FO"
                name={`FO - Fator Operacional (${scenario.name})`}
                fill="#d97706"
                radius={[4, 4, 0, 0]}
                barSize={18}
                opacity={0.85}
              >
                <LabelList
                  dataKey="FO"
                  position="top"
                  formatter={(v: any) => (v !== undefined && v !== null && v !== '' ? `${v}%` : '')}
                  style={{ fontSize: '10px', fill: '#b45309', fontWeight: 'bold' }}
                />
              </Bar>
            )}

            {(metricMode === 'COMBINED' || metricMode === 'FOQ') && (
              <Bar
                yAxisId="right"
                dataKey="FOQ"
                name={`FOQ (${scenario.name})`}
                fill="#4f46e5"
                radius={[4, 4, 0, 0]}
                barSize={18}
                opacity={0.85}
              >
                <LabelList
                  dataKey="FOQ"
                  position="top"
                  formatter={(v: any) => (v !== undefined && v !== null && v !== '' ? `${v}` : '')}
                  style={{ fontSize: '10px', fill: '#4338ca', fontWeight: 'bold' }}
                />
              </Bar>
            )}

            {/* Comparison Scenario Overlays */}
            {compareScenario && compareDataset && (
              <>
                {(metricMode === 'COMBINED' || metricMode === 'FA') && (
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="compFA"
                    name={`FA - ${compareScenario.name}`}
                    stroke="#10b981"
                    strokeDasharray="5 5"
                    strokeWidth={2}
                    dot={{ r: 3 }}
                  />
                )}
                {(metricMode === 'COMBINED' || metricMode === 'FO') && (
                  <Bar
                    yAxisId="left"
                    dataKey="compFO"
                    name={`FO - ${compareScenario.name}`}
                    fill="#f59e0b"
                    opacity={0.5}
                    radius={[4, 4, 0, 0]}
                    barSize={12}
                  />
                )}
                {(metricMode === 'COMBINED' || metricMode === 'FOQ') && (
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="compFOQ"
                    name={`FOQ - ${compareScenario.name}`}
                    stroke="#818cf8"
                    strokeDasharray="3 3"
                    strokeWidth={2}
                  />
                )}
              </>
            )}

          </ComposedChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};
