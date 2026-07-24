import React, { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { FilterSlicers } from './components/FilterSlicers';
import { KPICards } from './components/KPICards';
import { TrendChart } from './components/charts/TrendChart';
import { HelicopterComparisonChart } from './components/charts/HelicopterComparisonChart';
import { HeatmapMatrix } from './components/charts/HeatmapMatrix';
import { EfficiencyScatterChart } from './components/charts/EfficiencyScatterChart';
import { WaterfallEfficiency } from './components/charts/WaterfallEfficiency';
import { ScenarioSimulator } from './components/ScenarioSimulator';
import { MatrixDataTable } from './components/MatrixDataTable';
import { ExecutiveReport } from './components/ExecutiveReport';

import {
  FilterState,
  Scenario,
  MonthCode,
  HelicopterCode,
  MetricType,
} from './types';
import {
  ALL_MONTHS,
  ALL_HELICOPTERS,
  PRESET_SCENARIOS,
  getTransformedDataset,
  computeKPIs,
} from './data/fleetData';

export default function App() {
  // Scenarios State
  const [scenarios, setScenarios] = useState<Scenario[]>(PRESET_SCENARIOS);
  const [activeScenarioId, setActiveScenarioId] = useState<string>('baseline');
  const [compareScenarioId, setCompareScenarioId] = useState<string | undefined>(undefined);

  // Filter Slicers State
  const [filterState, setFilterState] = useState<FilterState>({
    selectedMonths: [...ALL_MONTHS],
    selectedHelicopters: [...ALL_HELICOPTERS],
    activeOnly: false,
    activeTab: 'overview',
    activeMetric: 'ALL',
    activeScenarioId: 'baseline',
  });

  // Active Scenario Object
  const activeScenario = useMemo(() => {
    return scenarios.find((s) => s.id === activeScenarioId) || scenarios[0];
  }, [scenarios, activeScenarioId]);

  // Comparison Scenario Object
  const compareScenario = useMemo(() => {
    if (!compareScenarioId) return undefined;
    return scenarios.find((s) => s.id === compareScenarioId);
  }, [scenarios, compareScenarioId]);

  // Derived Transformed Datasets
  const currentDataset = useMemo(() => {
    return getTransformedDataset(activeScenario);
  }, [activeScenario]);

  const compareDataset = useMemo(() => {
    if (!compareScenario) return undefined;
    return getTransformedDataset(compareScenario);
  }, [compareScenario]);

  // Derived KPIs
  const currentKPIs = useMemo(() => {
    return computeKPIs(
      currentDataset,
      filterState.selectedMonths,
      filterState.selectedHelicopters,
      activeScenario.targets
    );
  }, [currentDataset, filterState.selectedMonths, filterState.selectedHelicopters, activeScenario]);

  const compareKPIs = useMemo(() => {
    if (!compareDataset || !compareScenario) return undefined;
    return computeKPIs(
      compareDataset,
      filterState.selectedMonths,
      filterState.selectedHelicopters,
      compareScenario.targets
    );
  }, [compareDataset, filterState.selectedMonths, filterState.selectedHelicopters, compareScenario]);

  // Filter Updates
  const handleFilterChange = (newFilters: Partial<FilterState>) => {
    setFilterState((prev) => ({ ...prev, ...newFilters }));
  };

  const handleResetFilters = () => {
    setFilterState({
      selectedMonths: [...ALL_MONTHS],
      selectedHelicopters: [...ALL_HELICOPTERS],
      activeOnly: false,
      activeTab: filterState.activeTab,
      activeMetric: 'ALL',
      activeScenarioId,
      compareScenarioId,
    });
  };

  // Scenario Updates
  const handleUpdateActiveScenario = (updated: Scenario) => {
    setScenarios((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
  };

  const handleAddScenario = (newScenario: Scenario) => {
    setScenarios((prev) => [...prev, newScenario]);
    setActiveScenarioId(newScenario.id);
  };

  const handleSelectPreset = (presetId: string) => {
    setActiveScenarioId(presetId);
  };

  // Export CSV
  const handleExportCSV = () => {
    let csvContent = 'data:text/csv;charset=utf-8,';
    csvContent += 'Métrica,Mês,H1,H2,H3,H4,H5,H6,Resumo_Frota\n';

    ['FA', 'FO', 'FOQ'].forEach((mType) => {
      const rows = currentDataset[mType as MetricType];
      rows.forEach((r) => {
        csvContent += `${mType},${r.month},${r.H1},${r.H2},${r.H3},${r.H4},${r.H5},${r.H6},${r.mediaFrota}\n`;
      });
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `relatorio_frota_helicopteros_${activeScenario.id}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Top Header */}
      <Header
        scenarios={scenarios}
        activeScenario={activeScenario}
        compareScenario={compareScenario}
        onSelectScenario={(id) => setActiveScenarioId(id)}
        onToggleCompare={(id) => setCompareScenarioId(id)}
        activeTab={filterState.activeTab}
        onTabChange={(tab) => setFilterState((prev) => ({ ...prev, activeTab: tab }))}
        onResetFilters={handleResetFilters}
        onExportCSV={handleExportCSV}
        onOpenScenarioModal={() => setFilterState((prev) => ({ ...prev, activeTab: 'scenarios' }))}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* KPI Cards Section */}
        <KPICards
          currentKPIs={currentKPIs}
          compareKPIs={compareKPIs}
          scenario={activeScenario}
          compareScenario={compareScenario}
        />

        {/* Content Layout with Slicer Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          
          {/* Left Column: Slicer Sidebar */}
          <div className="lg:col-span-1">
            <FilterSlicers
              filterState={filterState}
              onFilterChange={handleFilterChange}
              onResetFilters={handleResetFilters}
            />
          </div>

          {/* Right Column: Main Analytics Views */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Tab 1: Overview & Analytics */}
            {filterState.activeTab === 'overview' && (
              <div className="space-y-6">
                
                {/* Temporal Trend Chart */}
                <TrendChart
                  dataset={currentDataset}
                  compareDataset={compareDataset}
                  selectedMonths={filterState.selectedMonths}
                  selectedHelicopters={filterState.selectedHelicopters}
                  activeMetric={filterState.activeMetric}
                  scenario={activeScenario}
                  compareScenario={compareScenario}
                />

                {/* Helicopter Comparison & Heatmap Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <HelicopterComparisonChart
                    dataset={currentDataset}
                    compareDataset={compareDataset}
                    selectedMonths={filterState.selectedMonths}
                    selectedHelicopters={filterState.selectedHelicopters}
                    activeMetric={filterState.activeMetric}
                    scenario={activeScenario}
                    compareScenario={compareScenario}
                  />

                  <HeatmapMatrix
                    dataset={currentDataset}
                    selectedMonths={filterState.selectedMonths}
                    selectedHelicopters={filterState.selectedHelicopters}
                    activeMetric={filterState.activeMetric}
                  />
                </div>

                {/* Scatter Matrix & Funnel Conversion */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <EfficiencyScatterChart
                    dataset={currentDataset}
                    selectedMonths={filterState.selectedMonths}
                    selectedHelicopters={filterState.selectedHelicopters}
                    scenario={activeScenario}
                  />

                  <WaterfallEfficiency kpis={currentKPIs} />
                </div>

              </div>
            )}

            {/* Tab 2: Scenario Simulator & What-If Analysis */}
            {filterState.activeTab === 'scenarios' && (
              <ScenarioSimulator
                scenarios={scenarios}
                activeScenario={activeScenario}
                onUpdateScenario={handleUpdateActiveScenario}
                onAddScenario={handleAddScenario}
                onSelectPreset={handleSelectPreset}
              />
            )}

            {/* Tab 3: Dynamic Matrix Data Table (Pivot BI) */}
            {filterState.activeTab === 'matrix' && (
              <MatrixDataTable
                dataset={currentDataset}
                selectedMonths={filterState.selectedMonths}
                selectedHelicopters={filterState.selectedHelicopters}
                activeMetric={filterState.activeMetric}
                scenario={activeScenario}
                onExportCSV={handleExportCSV}
              />
            )}

            {/* Tab 4: Executive Report & Diagnostic */}
            {filterState.activeTab === 'report' && (
              <ExecutiveReport
                currentKPIs={currentKPIs}
                compareKPIs={compareKPIs}
                scenario={activeScenario}
                compareScenario={compareScenario}
                dataset={currentDataset}
              />
            )}

          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 text-slate-500 py-4 text-center text-xs mt-auto">
        <p>
          Dashboard Operacional de Helicópteros 2024 • Modelo BI Interativo FA/FO/FOQ • Desenvolvido para Simulação de Cenários e Inteligência de Frota
        </p>
      </footer>

    </div>
  );
}
