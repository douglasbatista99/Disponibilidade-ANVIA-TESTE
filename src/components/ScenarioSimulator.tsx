import React, { useState } from 'react';
import { Sliders, Sparkles, Plus, Check, RotateCcw, AlertTriangle, Shield, Clock, Activity, Save } from 'lucide-react';
import { Scenario, HelicopterCode, HelicopterAdjustment } from '../types';
import { ALL_HELICOPTERS, PRESET_SCENARIOS, DEFAULT_ADJUSTMENT } from '../data/fleetData';

interface ScenarioSimulatorProps {
  scenarios: Scenario[];
  activeScenario: Scenario;
  onUpdateScenario: (updated: Scenario) => void;
  onAddScenario: (newScenario: Scenario) => void;
  onSelectPreset: (presetId: string) => void;
}

export const ScenarioSimulator: React.FC<ScenarioSimulatorProps> = ({
  scenarios,
  activeScenario,
  onUpdateScenario,
  onAddScenario,
  onSelectPreset,
}) => {
  const [newScenarioName, setNewScenarioName] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleGlobalChange = (
    key: 'globalFaMultiplier' | 'globalFoMultiplier' | 'globalFoqMultiplier',
    val: number
  ) => {
    onUpdateScenario({
      ...activeScenario,
      [key]: Number(val.toFixed(2)),
    });
  };

  const handleHeliToggle = (h: HelicopterCode, isActive: boolean) => {
    const currentAdj = activeScenario.adjustments[h] || { ...DEFAULT_ADJUSTMENT };
    onUpdateScenario({
      ...activeScenario,
      adjustments: {
        ...activeScenario.adjustments,
        [h]: {
          ...currentAdj,
          isActive,
          // if activating H4 for the first time, set default values
          overrideFa: isActive && h === 'H4' && currentAdj.overrideFa === undefined ? 45.0 : currentAdj.overrideFa,
          overrideFo: isActive && h === 'H4' && currentAdj.overrideFo === undefined ? 70.0 : currentAdj.overrideFo,
          overrideFoq: isActive && h === 'H4' && currentAdj.overrideFoq === undefined ? 4.5 : currentAdj.overrideFoq,
        },
      },
    });
  };

  const handleHeliOverrideChange = (
    h: HelicopterCode,
    field: 'overrideFa' | 'overrideFo' | 'overrideFoq',
    val: number | undefined
  ) => {
    const currentAdj = activeScenario.adjustments[h] || { ...DEFAULT_ADJUSTMENT };
    onUpdateScenario({
      ...activeScenario,
      adjustments: {
        ...activeScenario.adjustments,
        [h]: {
          ...currentAdj,
          [field]: val === undefined || isNaN(val) ? undefined : val,
        },
      },
    });
  };

  const handleHeliMultiplierChange = (
    h: HelicopterCode,
    field: 'faMultiplier' | 'foMultiplier' | 'foqMultiplier',
    val: number
  ) => {
    const currentAdj = activeScenario.adjustments[h] || { ...DEFAULT_ADJUSTMENT };
    onUpdateScenario({
      ...activeScenario,
      adjustments: {
        ...activeScenario.adjustments,
        [h]: {
          ...currentAdj,
          [field]: Number(val.toFixed(2)),
        },
      },
    });
  };

  const handleSaveAsNewScenario = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newScenarioName.trim()) return;

    const newScenario: Scenario = {
      ...activeScenario,
      id: `custom_${Date.now()}`,
      name: newScenarioName.trim(),
      description: `Cenário personalizado criado em ${new Date().toLocaleDateString('pt-BR')}`,
      isBaseline: false,
    };

    onAddScenario(newScenario);
    setNewScenarioName('');
    setIsSaving(false);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 text-slate-800 shadow-sm flex flex-col gap-6">
      
      {/* Title & Presets Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-600 rounded-lg shadow-sm">
              <Sliders className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Simulador What-If & Construtor de Cenários
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Ajuste variáveis globais e individuais por helicóptero para projetar metas de FA, FO e horas de voo FOQ.
          </p>
        </div>

        {/* Quick Presets Loader */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Premissas:</span>
          {PRESET_SCENARIOS.map((p) => (
            <button
              key={p.id}
              onClick={() => onSelectPreset(p.id)}
              className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
                activeScenario.id === p.id
                  ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Global Adjustments Bar */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col gap-4">
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
          <span className="text-xs font-bold text-blue-700 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-blue-600" />
            Multiplicadores Globais de Frota
          </span>
          <span className="text-xs text-slate-500">
            Aplica fator de ajuste percentual em toda a frota simultaneamente
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Global FA Multiplier */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-emerald-700 flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" />
                FA (Disponibilidade Global)
              </span>
              <span className="font-bold text-slate-900">
                {((activeScenario.globalFaMultiplier - 1) * 100).toFixed(0)}%
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.05"
              value={activeScenario.globalFaMultiplier}
              onChange={(e) => handleGlobalChange('globalFaMultiplier', parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>-50%</span>
              <span>Baseline (0%)</span>
              <span>+50%</span>
            </div>
          </div>

          {/* Global FO Multiplier */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-amber-700 flex items-center gap-1">
                <Activity className="w-3.5 h-3.5" />
                FO (Fator Operacional Global)
              </span>
              <span className="font-bold text-slate-900">
                {((activeScenario.globalFoMultiplier - 1) * 100).toFixed(0)}%
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.05"
              value={activeScenario.globalFoMultiplier}
              onChange={(e) => handleGlobalChange('globalFoMultiplier', parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>-50%</span>
              <span>Baseline (0%)</span>
              <span>+50%</span>
            </div>
          </div>

          {/* Global FOQ Multiplier */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-indigo-700 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                FOQ (Horas Voadas Globais)
              </span>
              <span className="font-bold text-slate-900">
                {((activeScenario.globalFoqMultiplier - 1) * 100).toFixed(0)}%
              </span>
            </div>
            <input
              type="range"
              min="0.5"
              max="1.5"
              step="0.05"
              value={activeScenario.globalFoqMultiplier}
              onChange={(e) => handleGlobalChange('globalFoqMultiplier', parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400">
              <span>-50%</span>
              <span>Baseline (0%)</span>
              <span>+50%</span>
            </div>
          </div>

        </div>
      </div>

      {/* Individual Aircraft Controls Matrix */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
          <Sliders className="w-4 h-4 text-blue-600" />
          Ajustes Individuais por Aeronave (H1 - H6)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {ALL_HELICOPTERS.map((h) => {
            const adj = activeScenario.adjustments[h] || { ...DEFAULT_ADJUSTMENT };
            const isH4 = h === 'H4';

            return (
              <div
                key={h}
                className={`bg-slate-50 border rounded-xl p-4 transition-all flex flex-col justify-between gap-3 ${
                  adj.isActive
                    ? 'border-slate-200 hover:border-slate-300 shadow-sm'
                    : 'border-slate-200/60 opacity-60 bg-slate-50/40'
                }`}
              >
                {/* Header */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-200/80">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-base text-slate-900">{h}</span>
                    {isH4 && !adj.isActive && (
                      <span className="text-[10px] bg-amber-100 text-amber-800 border border-amber-200 px-1.5 py-0.5 rounded font-semibold">
                        Inativo no Real
                      </span>
                    )}
                  </div>

                  <label className="flex items-center gap-2 cursor-pointer text-xs">
                    <span className="text-slate-500 font-medium">Ativa:</span>
                    <input
                      type="checkbox"
                      checked={adj.isActive}
                      onChange={(e) => handleHeliToggle(h, e.target.checked)}
                      className="w-4 h-4 accent-blue-600 rounded cursor-pointer"
                    />
                  </label>
                </div>

                {adj.isActive ? (
                  <div className="space-y-3 text-xs">
                    
                    {/* Fixed FA Override vs Multiplier */}
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[11px] text-emerald-700 font-semibold block">
                          FA fixo (%)
                        </label>
                        <input
                          type="number"
                          placeholder="Ex: 50.0"
                          value={adj.overrideFa !== undefined ? adj.overrideFa : ''}
                          onChange={(e) =>
                            handleHeliOverrideChange(
                              h,
                              'overrideFa',
                              e.target.value === '' ? undefined : parseFloat(e.target.value)
                            )
                          }
                          className="w-full bg-white border border-slate-300 text-slate-900 px-2 py-1 rounded text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] text-amber-700 font-semibold block">
                          FO fixo (%)
                        </label>
                        <input
                          type="number"
                          placeholder="Ex: 75.0"
                          value={adj.overrideFo !== undefined ? adj.overrideFo : ''}
                          onChange={(e) =>
                            handleHeliOverrideChange(
                              h,
                              'overrideFo',
                              e.target.value === '' ? undefined : parseFloat(e.target.value)
                            )
                          }
                          className="w-full bg-white border border-slate-300 text-slate-900 px-2 py-1 rounded text-xs focus:ring-1 focus:ring-amber-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* FOQ Override (Horas Voadas/Mês) */}
                    <div>
                      <label className="text-[11px] text-indigo-700 font-semibold block">
                        FOQ (Horas de Voo / Mês) Fixas:
                      </label>
                      <input
                        type="number"
                        placeholder="Ex: 15.0h"
                        value={adj.overrideFoq !== undefined ? adj.overrideFoq : ''}
                        onChange={(e) =>
                          handleHeliOverrideChange(
                            h,
                            'overrideFoq',
                            e.target.value === '' ? undefined : parseFloat(e.target.value)
                          )
                        }
                        className="w-full bg-white border border-slate-300 text-slate-900 px-2 py-1 rounded text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                      />
                    </div>

                    {/* Multiplier Slider if no override */}
                    {adj.overrideFa === undefined && (
                      <div className="pt-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-slate-500">Multiplicador FA individual:</span>
                          <span className="font-semibold text-emerald-700">
                            {((adj.faMultiplier - 1) * 100).toFixed(0)}%
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0.5"
                          max="1.5"
                          step="0.05"
                          value={adj.faMultiplier}
                          onChange={(e) =>
                            handleHeliMultiplierChange(h, 'faMultiplier', parseFloat(e.target.value))
                          }
                          className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                        />
                      </div>
                    )}

                  </div>
                ) : (
                  <div className="py-4 text-center text-slate-400 text-xs italic">
                    Aeronave desativada no modelo deste cenário.
                  </div>
                )}

              </div>
            );
          })}
        </div>
      </div>

      {/* Save Scenario Form */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <Save className="w-4 h-4 text-blue-600" />
            Salvar Modificações como Novo Cenário
          </h4>
          <p className="text-xs text-slate-500">
            Armazene essa configuração para comparativos posteriores no dashboard
          </p>
        </div>

        <form onSubmit={handleSaveAsNewScenario} className="flex items-center gap-2 w-full sm:w-auto">
          <input
            type="text"
            placeholder="Nome do Cenário (ex: Cenário Expansão 2025)"
            value={newScenarioName}
            onChange={(e) => setNewScenarioName(e.target.value)}
            className="bg-white border border-slate-300 text-slate-900 text-xs px-3 py-2 rounded-lg focus:ring-1 focus:ring-blue-500 focus:outline-none w-full sm:w-64"
          />
          <button
            type="submit"
            disabled={!newScenarioName.trim()}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors whitespace-nowrap shadow-sm"
          >
            Salvar
          </button>
        </form>
      </div>

    </div>
  );
};
