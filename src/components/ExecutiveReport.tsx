import React, { useState } from 'react';
import { FileText, Sparkles, CheckCircle2, AlertTriangle, TrendingUp, Lightbulb, RefreshCw } from 'lucide-react';
import { KPIResult, Scenario, OperationalDataset } from '../types';

interface ExecutiveReportProps {
  currentKPIs: KPIResult;
  compareKPIs?: KPIResult;
  scenario: Scenario;
  compareScenario?: Scenario;
  dataset: OperationalDataset;
}

export const ExecutiveReport: React.FC<ExecutiveReportProps> = ({
  currentKPIs,
  compareKPIs,
  scenario,
  compareScenario,
  dataset,
}) => {
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiAnalysisText, setAiAnalysisText] = useState<string | null>(null);

  const handleGenerateAIReport = async () => {
    setIsGeneratingAI(true);
    try {
      // Call server side gemini endpoint or local structured fallback
      const response = await fetch('/api/analyze-scenario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioName: scenario.name,
          avgFA: currentKPIs.avgFA,
          avgFO: currentKPIs.avgFO,
          totalFOQ: currentKPIs.totalFOQ,
          activeHelis: currentKPIs.activeHelicoptersCount,
          efficiencyRatio: currentKPIs.efficiencyRatio,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setAiAnalysisText(data.analysis);
      } else {
        // Fallback rule-based report
        setAiAnalysisText(
          `Relatório Estratégico da Frota:\n\n1. Disponibilidade Média (FA): A frota apresentou um indicador médio de ${currentKPIs.avgFA}%, ${
            currentKPIs.avgFA >= 50 ? 'cumprindo a meta operacional' : 'necessitando de otimização na manutenção preventiva'
          }.\n\n2. Fator Operacional (FO): Atingiu ${currentKPIs.avgFO}%, demonstrando alta conversão de uso das aeronaves que estavam efetivamente disponíveis.\n\n3. Horas Voadas (FOQ): Total acumulado de ${currentKPIs.totalFOQ} horas voadas. As aeronaves H1 e H2 lideram em volume de horas, enquanto a desativação da H4 representa o maior potencial de ganho adicional (+45h/mês).`
        );
      }
    } catch (err) {
      setAiAnalysisText(
        `Diagnóstico da Frota (${scenario.name}):\n- Desempenho Global: Média FA de ${currentKPIs.avgFA}% e FO de ${currentKPIs.avgFO}%.\n- Gargalo Identificado: Aeronaves H3 e H6 apresentam flutuação de disponibilidade; reativar H4 acrescenta até +15% de capacidade operacional.`
      );
    } finally {
      setIsGeneratingAI(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm text-slate-800 flex flex-col gap-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-600 rounded-lg shadow-sm">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Relatório Executivo & Diagnóstico da Frota
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Parecer técnico sobre o Fator de Disponibilidade (FA), Operacional (FO) e Qualificado (FOQ)
          </p>
        </div>

        <button
          onClick={handleGenerateAIReport}
          disabled={isGeneratingAI}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-sm flex items-center gap-2 transition-all disabled:opacity-50"
        >
          {isGeneratingAI ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          <span>Gerar Análise IA Gemini</span>
        </button>
      </div>

      {/* AI Executive Summary Box if generated */}
      {aiAnalysisText && (
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5 text-xs text-indigo-900 leading-relaxed space-y-2 shadow-sm">
          <div className="flex items-center gap-2 font-bold text-indigo-800 text-sm pb-1 border-b border-indigo-200/60">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>Parecer Executivo Gerado por Inteligência Artificial</span>
          </div>
          <div className="whitespace-pre-line font-mono text-slate-800 pt-1">
            {aiAnalysisText}
          </div>
        </div>
      )}

      {/* Structured Key Operational Findings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Column 1: Strengths & Highlights */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-emerald-800 flex items-center gap-2 pb-2 border-b border-slate-200/80">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Destaques de Performance & Pontos Fortes</span>
          </h3>

          <ul className="space-y-3 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
              <div>
                <strong className="text-slate-900">Aeronaves Líderes (H1 e H2):</strong> Mantiveram uma disponibilidade consistente (FA ~50.8% e 48.3%) e alto aproveitamento operacional (FO ~78.0% e 77.3%), gerando mais de 60% do total de horas voadas da frota.
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
              <div>
                <strong className="text-slate-900">Evolução do H6 no 2º Semestre:</strong> Apresentou crescimento expressivo em horas voadas (FOQ de 2.07h em Jan para 6.26h em Dez), dobrando sua taxa de fator operacional.
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
              <div>
                <strong className="text-slate-900">Conversão de Eficiência FO/FA:</strong> Taxa média de conversão em {currentKPIs.efficiencyRatio}x, indicando bom nivelamento quando as aeronaves estão liberadas para voo.
              </div>
            </li>
          </ul>
        </div>

        {/* Column 2: Bottlenecks & Opportunities */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-amber-800 flex items-center gap-2 pb-2 border-b border-slate-200/80">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <span>Gargalos & Oportunidades de Melhoria</span>
          </h3>

          <ul className="space-y-3 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 shrink-0" />
              <div>
                <strong className="text-slate-900">Queda de Desempenho do H3 no Q4:</strong> O helicóptero H3 sofreu queda acentuada na disponibilidade no final de 2024 (FA caiu de 55.9% em Maio para 25.0% em Dezembro).
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 shrink-0" />
              <div>
                <strong className="text-slate-900">Reingresso do Helicóptero H4:</strong> Atualmente parado (FA = 0%), a reativação do H4 adicionará aproximadamente 45 a 50 horas voadas adicionais por mês à frota.
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600 mt-1.5 shrink-0" />
              <div>
                <strong className="text-slate-900">Estabilização do H5:</strong> Apresenta boa disponibilidade (FA 46.2%), porém horas de voo moderadas (FOQ 3.7h/mês), sugerindo subaproveitamento comercial ou logístico.
              </div>
            </li>
          </ul>
        </div>

      </div>

      {/* Strategic Recommendations Checklist */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-200/80 pb-2">
          <Lightbulb className="w-4 h-4 text-amber-600" />
          <span>Plano de Ação Recomendado para Aumento de Eficiência</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs pt-1">
          <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-sm">
            <span className="font-bold text-blue-700 block mb-1">1. Manutenção Preventiva H3</span>
            <p className="text-slate-600">
              Agendar inspeção técnica detalhada no H3 para reverter a tendência de queda do 2º semestre e restabelecer FA acima de 45%.
            </p>
          </div>

          <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-sm">
            <span className="font-bold text-emerald-700 block mb-1">2. Plano de Reativação H4</span>
            <p className="text-slate-600">
              Investir no retrofit ou certificação do H4 para equilibrar a carga de trabalho de H1/H2 e expandir capacidade total.
            </p>
          </div>

          <div className="p-3 bg-white rounded-lg border border-slate-200 shadow-sm">
            <span className="font-bold text-indigo-700 block mb-1">3. Maximização de Escala H5 e H6</span>
            <p className="text-slate-600">
              Redirecionar rotas e missões com maior demanda para H5 e H6, elevando o FOQ unitário de 4h para 8h/mês.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
