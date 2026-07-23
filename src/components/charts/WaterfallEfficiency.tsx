import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell, CartesianGrid } from 'recharts';
import { KPIResult } from '../../types';

interface WaterfallEfficiencyProps {
  kpis: KPIResult;
}

export const WaterfallEfficiency: React.FC<WaterfallEfficiencyProps> = ({ kpis }) => {
  // Compute conversion metrics
  const totalFleetCapacity = 100; // 100% capacity
  const faVal = kpis.avgFA;
  const foVal = kpis.avgFO;
  const conversionLossFA = Math.max(0, 100 - faVal);
  const conversionLossFO = Math.max(0, faVal - (foVal * (faVal / 100)));

  const chartData = [
    { name: 'Capacidade Total', value: 100, fill: '#3b82f6', desc: '100% Potencial Teórico' },
    { name: 'Perda Manutenção/Disp.', value: Number(conversionLossFA.toFixed(1)), fill: '#ef4444', desc: 'Indisponibilidade Técnica' },
    { name: 'FA Disponível', value: faVal, fill: '#10b981', desc: 'Frota Efetivamente Pronta' },
    { name: 'FO Ativo', value: foVal, fill: '#f59e0b', desc: 'Operação Programada' },
    { name: 'FOQ Total', value: kpis.totalFOQ, fill: '#6366f1', desc: 'Volume FOQ Efetivo', unit: '' },
  ];

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col gap-4">
      <div className="pb-3 border-b border-slate-100">
        <h3 className="text-sm font-bold text-slate-800">
          Funil de Conversão e Gargalo Operacional
        </h3>
        <p className="text-xs text-slate-500">
          Transformação do potencial da frota em disponibilidade técnica (FA), operação (FO) e produto final (FOQ)
        </p>
      </div>

      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.8} />
            <XAxis dataKey="name" stroke="#64748b" fontSize={11} tickLine={false} />
            <YAxis stroke="#64748b" fontSize={12} tickLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                borderColor: '#cbd5e1',
                borderRadius: '0.5rem',
                color: '#0f172a',
                fontSize: '12px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
              }}
              formatter={(val: any, name: any, props: any) => [
                `${val}${props.payload.unit || '%'}`,
                props.payload.desc,
              ]}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={36}>
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
