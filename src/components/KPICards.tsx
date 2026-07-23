import React from 'react';
import { Activity, Clock, ShieldCheck, Percent, Zap, TrendingUp, TrendingDown, HelpCircle } from 'lucide-react';
import { KPIResult, Scenario } from '../types';

interface KPICardsProps {
  currentKPIs: KPIResult;
  compareKPIs?: KPIResult;
  scenario: Scenario;
  compareScenario?: Scenario;
}

export const KPICards: React.FC<KPICardsProps> = ({
  currentKPIs,
  compareKPIs,
  scenario,
  compareScenario,
}) => {
  const { targets } = scenario;

  // Status colors based on targets
  const getFaStatus = (val: number) => {
    if (val >= targets.faTarget) return { label: 'Meta Atingida', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    if (val >= targets.faTarget - 5) return { label: 'Próximo da Meta', color: 'bg-amber-50 text-amber-700 border-amber-200' };
    return { label: 'Abaixo da Meta', color: 'bg-red-50 text-red-700 border-red-200' };
  };

  const getFoStatus = (val: number) => {
    if (val >= targets.foTarget) return { label: 'Excelente', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' };
    if (val >= targets.foTarget - 10) return { label: 'Atenção', color: 'bg-amber-50 text-amber-700 border-amber-200' };
    return { label: 'Baixa Perf.', color: 'bg-red-50 text-red-700 border-red-200' };
  };

  const faStatus = getFaStatus(currentKPIs.avgFA);
  const foStatus = getFoStatus(currentKPIs.avgFO);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      
      {/* KPI 1: FA (Fator de Disponibilidade) */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Disponibilidade (FA)
          </span>
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${faStatus.color}`}>
            {faStatus.label}
          </span>
        </div>

        <div className="my-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              {currentKPIs.avgFA}%
            </span>
            {compareKPIs && (
              <span className={`text-xs font-semibold flex items-center ${
                currentKPIs.avgFA >= compareKPIs.avgFA ? 'text-emerald-600' : 'text-red-500'
              }`}>
                {currentKPIs.avgFA >= compareKPIs.avgFA ? (
                  <TrendingUp className="w-3.5 h-3.5 mr-0.5 inline" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5 mr-0.5 inline" />
                )}
                {(currentKPIs.avgFA - compareKPIs.avgFA).toFixed(2)}%
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-slate-500">Meta: {targets.faTarget}%</span>
            <span className={`text-xs font-semibold ${currentKPIs.deltaFA >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
              ({currentKPIs.deltaFA >= 0 ? `+${currentKPIs.deltaFA}` : currentKPIs.deltaFA}%)
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-emerald-500 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, (currentKPIs.avgFA / 100) * 100)}%` }}
          />
        </div>
      </div>

      {/* KPI 2: FO (Fator Operacional) */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-amber-600" />
            Eficiência Op. (FO)
          </span>
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold border ${foStatus.color}`}>
            {foStatus.label}
          </span>
        </div>

        <div className="my-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              {currentKPIs.avgFO}%
            </span>
            {compareKPIs && (
              <span className={`text-xs font-semibold flex items-center ${
                currentKPIs.avgFO >= compareKPIs.avgFO ? 'text-emerald-600' : 'text-red-500'
              }`}>
                {currentKPIs.avgFO >= compareKPIs.avgFO ? (
                  <TrendingUp className="w-3.5 h-3.5 mr-0.5 inline" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5 mr-0.5 inline" />
                )}
                {(currentKPIs.avgFO - compareKPIs.avgFO).toFixed(2)}%
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-slate-500">Meta: {targets.foTarget}%</span>
            <span className={`text-xs font-semibold ${currentKPIs.deltaFO >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
              ({currentKPIs.deltaFO >= 0 ? `+${currentKPIs.deltaFO}` : currentKPIs.deltaFO}%)
            </span>
          </div>
        </div>

        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-amber-500 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, (currentKPIs.avgFO / 100) * 100)}%` }}
          />
        </div>
      </div>

      {/* KPI 3: FOQ */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-indigo-600" />
            FOQ (Volume)
          </span>
          <span className="text-[10px] bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded-full font-bold">
            Acumulado
          </span>
        </div>

        <div className="my-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              {currentKPIs.totalFOQ}
            </span>
            {compareKPIs && (
              <span className={`text-xs font-semibold flex items-center ${
                currentKPIs.totalFOQ >= compareKPIs.totalFOQ ? 'text-emerald-600' : 'text-red-500'
              }`}>
                {currentKPIs.totalFOQ >= compareKPIs.totalFOQ ? '+' : ''}
                {(currentKPIs.totalFOQ - compareKPIs.totalFOQ).toFixed(1)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-slate-500">
              Média: {currentKPIs.avgFOQPerActiveHeli} / heli ativo
            </span>
          </div>
        </div>

        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-indigo-600 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, (currentKPIs.totalFOQ / 500) * 100)}%` }}
          />
        </div>
      </div>

      {/* KPI 4: Razão de Eficiência FO/FA */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-blue-600" />
            Conversão FO / FA
          </span>
          <span className="text-[10px] bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-full font-bold">
            Índice Op.
          </span>
        </div>

        <div className="my-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              {currentKPIs.efficiencyRatio}x
            </span>
            <span className="text-xs text-blue-600 font-semibold">
              ({(currentKPIs.efficiencyRatio * 100).toFixed(0)}%)
            </span>
          </div>

          <p className="text-xs text-slate-500 mt-1">
            Conversão de frota disponível em operação efetiva
          </p>
        </div>

        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-blue-600 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, currentKPIs.efficiencyRatio * 50)}%` }}
          />
        </div>
      </div>

      {/* KPI 5: Frota Ativa Operacional */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Percent className="w-4 h-4 text-purple-600" />
            Aeronaves Ativas
          </span>
          <span className="text-[10px] bg-purple-50 text-purple-700 border border-purple-200 px-2 py-0.5 rounded-full font-bold">
            {currentKPIs.activeHelicoptersCount} de 6
          </span>
        </div>

        <div className="my-3">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900 tracking-tight">
              {currentKPIs.activeHelicoptersCount}
            </span>
            <span className="text-xs text-slate-500">
              ({((currentKPIs.activeHelicoptersCount / 6) * 100).toFixed(0)}% da Frota)
            </span>
          </div>

          <p className="text-xs text-slate-500 mt-1">
            {currentKPIs.activeHelicoptersCount < 6
              ? 'Inatividade detectada em aeronaves (ex: H4)'
              : '100% da frota operacional ativa'}
          </p>
        </div>

        <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-purple-600 h-1.5 rounded-full transition-all duration-500"
            style={{ width: `${(currentKPIs.activeHelicoptersCount / 6) * 100}%` }}
          />
        </div>
      </div>

    </div>
  );
};
