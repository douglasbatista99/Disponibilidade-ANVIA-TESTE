import React from 'react';
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts';
import { OperationalDataset, MonthCode, HelicopterCode, Scenario } from '../../types';
import { ALL_HELICOPTERS } from '../../data/fleetData';

interface EfficiencyScatterChartProps {
  dataset: OperationalDataset;
  selectedMonths: MonthCode[];
  selectedHelicopters: HelicopterCode[];
  scenario: Scenario;
}

export const EfficiencyScatterChart: React.FC<EfficiencyScatterChartProps> = ({
  dataset,
  selectedMonths,
  selectedHelicopters,
  scenario,
}) => {
  // Aggregate FA, FO, FOQ for each helicopter across selected months
  const scatterData = ALL_HELICOPTERS.filter((h) => selectedHelicopters.includes(h)).map((h) => {
    const faRows = dataset.FA.filter((m) => selectedMonths.includes(m.month));
    const foRows = dataset.FO.filter((m) => selectedMonths.includes(m.month));
    const foqRows = dataset.FOQ.filter((m) => selectedMonths.includes(m.month));

    const avgFA = faRows.length > 0 ? faRows.reduce((a, b) => a + (b[h] || 0), 0) / faRows.length : 0;
    const avgFO = foRows.length > 0 ? foRows.reduce((a, b) => a + (b[h] || 0), 0) / foRows.length : 0;
    const totalFOQ = foqRows.reduce((a, b) => a + (b[h] || 0), 0);

    return {
      helicopter: h,
      fa: Number(avgFA.toFixed(2)),
      fo: Number(avgFO.toFixed(2)),
      foq: Number(totalFOQ.toFixed(2)),
      ratio: avgFA > 0 ? Number((avgFO / avgFA).toFixed(2)) : 0,
    };
  });

  const getHeliColor = (h: string) => {
    switch (h) {
      case 'H1': return '#3b82f6';
      case 'H2': return '#10b981';
      case 'H3': return '#f59e0b';
      case 'H4': return '#64748b';
      case 'H5': return '#a855f7';
      case 'H6': return '#06b6d4';
      default: return '#3b82f6';
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4">
      <div className="pb-3 border-b border-slate-100">
        <h3 className="text-sm font-bold text-slate-800">
          Matriz de Eficiência Operacional (FA % vs FO %)
        </h3>
        <p className="text-xs text-slate-500">
          Quadrante de Correlação: Relação entre Disponibilidade (Eixo X) e Fator Operacional (Eixo Y). Tamanho da bolha = FOQ.
        </p>
      </div>

      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 10, right: 20, left: -10, bottom: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.8} />
            <XAxis
              type="number"
              dataKey="fa"
              name="FA (Disponibilidade)"
              unit="%"
              stroke="#64748b"
              fontSize={12}
              domain={[0, 100]}
              label={{ value: 'FA (%) Disponibilidade', position: 'insideBottom', offset: -5, fill: '#64748b', fontSize: 11 }}
            />
            <YAxis
              type="number"
              dataKey="fo"
              name="FO (Fator Operacional)"
              unit="%"
              stroke="#64748b"
              fontSize={12}
              domain={[0, 100]}
              label={{ value: 'FO (%) Operacional', angle: -90, position: 'insideLeft', offset: 15, fill: '#64748b', fontSize: 11 }}
            />
            <ZAxis type="number" dataKey="foq" range={[100, 800]} name="FOQ" />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{
                backgroundColor: '#ffffff',
                borderColor: '#cbd5e1',
                borderRadius: '0.5rem',
                color: '#0f172a',
                fontSize: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
              }}
              formatter={(val: any, name: any) => [val, name]}
            />
            <Scatter name="Helicópteros" data={scatterData} fill="#3b82f6">
              {scatterData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getHeliColor(entry.helicopter)} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Legend Badges */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs border-t border-slate-100">
        {scatterData.map((d) => (
          <div key={d.helicopter} className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded border border-slate-200">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: getHeliColor(d.helicopter) }}
            />
            <span className="font-bold text-slate-800">{d.helicopter}:</span>
            <span className="text-slate-600">FA {d.fa}% | FO {d.fo}% | FOQ: {d.foq}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
