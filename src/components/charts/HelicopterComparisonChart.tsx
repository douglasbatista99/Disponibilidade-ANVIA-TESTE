import React, { useState, useEffect } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
  ReferenceLine,
  LabelList,
} from 'recharts';
import { OperationalDataset, MonthCode, HelicopterCode, Scenario, MetricType } from '../../types';
import { ALL_HELICOPTERS } from '../../data/fleetData';

interface HelicopterComparisonChartProps {
  dataset: OperationalDataset;
  compareDataset?: OperationalDataset;
  selectedMonths: MonthCode[];
  selectedHelicopters: HelicopterCode[];
  activeMetric?: MetricType | 'ALL';
  scenario: Scenario;
  compareScenario?: Scenario;
}

export const HelicopterComparisonChart: React.FC<HelicopterComparisonChartProps> = ({
  dataset,
  compareDataset,
  selectedMonths,
  selectedHelicopters,
  activeMetric,
  scenario,
  compareScenario,
}) => {
  const [metric, setMetric] = useState<'FA' | 'FO' | 'FOQ'>('FA');

  useEffect(() => {
    if (activeMetric && activeMetric !== 'ALL') {
      setMetric(activeMetric);
    }
  }, [activeMetric]);

  // Compute average metric per helicopter over selected months
  const chartData = ALL_HELICOPTERS.filter((h) => selectedHelicopters.includes(h)).map((h) => {
    const metricRows = dataset[metric].filter((m) => selectedMonths.includes(m.month));
    const compRows = compareDataset
      ? compareDataset[metric].filter((m) => selectedMonths.includes(m.month))
      : [];

    let sum = 0;
    metricRows.forEach((r) => {
      sum += r[h] || 0;
    });
    const avg = metricRows.length > 0 ? Number((sum / metricRows.length).toFixed(2)) : 0;

    let compAvg = undefined;
    if (compRows.length > 0) {
      let compSum = 0;
      compRows.forEach((r) => {
        compSum += r[h] || 0;
      });
      compAvg = Number((compSum / compRows.length).toFixed(2));
    }

    return {
      helicopter: h,
      val: avg,
      compVal: compAvg,
    };
  });

  const getBarColor = (heli: string, val: number) => {
    if (val === 0) return '#64748b'; // Slate gray for inactive
    if (metric === 'FA') {
      if (val >= scenario.targets.faTarget) return '#10b981';
      if (val >= 35) return '#f59e0b';
      return '#ef4444';
    }
    if (metric === 'FO') {
      if (val >= scenario.targets.foTarget) return '#3b82f6';
      if (val >= 50) return '#f59e0b';
      return '#ef4444';
    }
    // FOQ
    if (val >= 15) return '#8b5cf6';
    if (val >= 3) return '#6366f1';
    return '#38bdf8';
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4">
      
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <span>Ranking & Comparativo por Aeronave</span>
            <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
              Média do Período
            </span>
          </h3>
          <p className="text-xs text-slate-500">
            Comparação direta do desempenho operacional entre aeronaves H1 a H6
          </p>
        </div>

        {/* Metric Selector Toggle */}
        <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-200 text-xs">
          <button
            onClick={() => setMetric('FA')}
            className={`px-3 py-1 rounded font-medium transition-all ${
              metric === 'FA'
                ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            FA (%)
          </button>
          <button
            onClick={() => setMetric('FO')}
            className={`px-3 py-1 rounded font-medium transition-all ${
              metric === 'FO'
                ? 'bg-amber-600 text-white font-semibold shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            FO (%)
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

      {/* Chart Canvas */}
      <div className="h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.8} />
            <XAxis dataKey="helicopter" stroke="#64748b" fontSize={12} tickLine={false} />
            <YAxis
              stroke="#64748b"
              fontSize={12}
              unit={metric === 'FOQ' ? '' : '%'}
              domain={metric === 'FOQ' ? [0, 95] : [0, 100]}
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
              formatter={(value: any) => [
                `${value}${metric === 'FOQ' ? '' : '%'}`,
                metric === 'FA' ? 'FA (Disponibilidade)' : metric === 'FO' ? 'FO (Operacional)' : 'FOQ',
              ]}
            />
            <Legend wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} />

            {/* Target Line */}
            {metric === 'FA' && (
              <ReferenceLine
                y={scenario.targets.faTarget}
                stroke="#059669"
                strokeDasharray="4 4"
                label={{ value: `Meta FA (${scenario.targets.faTarget}%)`, fill: '#059669', fontSize: 11 }}
              />
            )}
            {metric === 'FO' && (
              <ReferenceLine
                y={scenario.targets.foTarget}
                stroke="#d97706"
                strokeDasharray="4 4"
                label={{ value: `Meta FO (${scenario.targets.foTarget}%)`, fill: '#d97706', fontSize: 11 }}
              />
            )}

            <Bar
              dataKey="val"
              name={`${scenario.name} (${metric})`}
              radius={[6, 6, 0, 0]}
              barSize={32}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getBarColor(entry.helicopter, entry.val)} />
              ))}
              <LabelList
                dataKey="val"
                position="top"
                formatter={(v: any) => (v !== undefined && v !== null && v !== '' ? `${v}${metric === 'FOQ' ? '' : '%'}` : '')}
                style={{ fontSize: '11px', fill: '#334155', fontWeight: 'bold' }}
              />
            </Bar>

            {/* Comparison Scenario Bar */}
            {compareScenario && (
              <Bar
                dataKey="compVal"
                name={`${compareScenario.name} (${metric})`}
                fill="#94a3b8"
                opacity={0.6}
                radius={[6, 6, 0, 0]}
                barSize={20}
              />
            )}
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};
