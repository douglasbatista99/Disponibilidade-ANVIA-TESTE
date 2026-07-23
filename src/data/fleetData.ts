import { OperationalDataset, MonthCode, HelicopterCode, Scenario, HelicopterAdjustment } from '../types';

export const ALL_MONTHS: MonthCode[] = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
export const ALL_HELICOPTERS: HelicopterCode[] = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6'];

export const RAW_DATASET: OperationalDataset = {
  FA: [
    { month: 'Jan', monthNum: 1, quarter: 'Q1', semester: 'S1', H1: 46.92, H2: 44.77, H3: 49.46, H4: 0, H5: 33.47, H6: 14.75, mediaFrota: 40.09 },
    { month: 'Fev', monthNum: 2, quarter: 'Q1', semester: 'S1', H1: 45.56, H2: 43.57, H3: 45.98, H4: 0, H5: 40.95, H6: 20.20, mediaFrota: 40.55 },
    { month: 'Mar', monthNum: 3, quarter: 'Q1', semester: 'S1', H1: 49.90, H2: 49.90, H3: 32.29, H4: 0, H5: 41.57, H6: 18.97, mediaFrota: 43.74 },
    { month: 'Abr', monthNum: 4, quarter: 'Q2', semester: 'S1', H1: 47.88, H2: 50.63, H3: 53.33, H4: 0, H5: 48.33, H6: 28.10, mediaFrota: 46.00 },
    { month: 'Mai', monthNum: 5, quarter: 'Q2', semester: 'S1', H1: 47.21, H2: 52.72, H3: 55.91, H4: 0, H5: 52.02, H6: 43.55, mediaFrota: 49.32 },
    { month: 'Jun', monthNum: 6, quarter: 'Q2', semester: 'S1', H1: 51.21, H2: 52.92, H3: 52.22, H4: 0, H5: 40.00, H6: 39.05, mediaFrota: 48.96 },
    { month: 'Jul', monthNum: 7, quarter: 'Q3', semester: 'S2', H1: 54.25, H2: 45.16, H3: 52.46, H4: 0, H5: 55.65, H6: 41.48, mediaFrota: 49.13 },
    { month: 'Ago', monthNum: 8, quarter: 'Q3', semester: 'S2', H1: 52.98, H2: 41.23, H3: 50.81, H4: 0, H5: 52.42, H6: 43.55, mediaFrota: 47.25 },
    { month: 'Set', monthNum: 9, quarter: 'Q3', semester: 'S2', H1: 48.59, H2: 40.31, H3: 37.50, H4: 0, H5: 49.17, H6: 32.38, mediaFrota: 42.75 },
    { month: 'Out', monthNum: 10, quarter: 'Q4', semester: 'S2', H1: 57.19, H2: 46.17, H3: 38.71, H4: 0, H5: 48.39, H6: 32.26, mediaFrota: 47.89 },
    { month: 'Nov', monthNum: 11, quarter: 'Q4', semester: 'S2', H1: 54.55, H2: 55.21, H3: 28.33, H4: 0, H5: 45.42, H6: 31.43, mediaFrota: 49.27 },
    { month: 'Dez', monthNum: 12, quarter: 'Q4', semester: 'S2', H1: 53.86, H2: 57.66, H3: 25.00, H4: 0, H5: 47.58, H6: 44.70, mediaFrota: 51.97 },
  ],
  FO: [
    { month: 'Jan', monthNum: 1, quarter: 'Q1', semester: 'S1', H1: 70.59, H2: 73.40, H3: 49.46, H4: 0, H5: 47.16, H6: 18.77, mediaFrota: 59.09 },
    { month: 'Fev', monthNum: 2, quarter: 'Q1', semester: 'S1', H1: 71.59, H2: 72.40, H3: 45.98, H4: 0, H5: 65.52, H6: 27.61, mediaFrota: 62.43 },
    { month: 'Mar', monthNum: 3, quarter: 'Q1', semester: 'S1', H1: 82.18, H2: 83.63, H3: 32.29, H4: 0, H5: 66.25, H6: 26.56, mediaFrota: 68.86 },
    { month: 'Abr', monthNum: 4, quarter: 'Q2', semester: 'S1', H1: 74.18, H2: 85.26, H3: 53.33, H4: 0, H5: 78.91, H6: 38.07, mediaFrota: 70.73 },
    { month: 'Mai', monthNum: 5, quarter: 'Q2', semester: 'S1', H1: 74.08, H2: 84.63, H3: 55.91, H4: 0, H5: 83.23, H6: 58.15, mediaFrota: 74.66 },
    { month: 'Jun', monthNum: 6, quarter: 'Q2', semester: 'S1', H1: 76.36, H2: 88.19, H3: 52.22, H4: 0, H5: 64.00, H6: 51.25, mediaFrota: 73.44 },
    { month: 'Jul', monthNum: 7, quarter: 'Q3', semester: 'S2', H1: 81.26, H2: 75.29, H3: 52.46, H4: 0, H5: 89.03, H6: 59.80, mediaFrota: 74.62 },
    { month: 'Ago', monthNum: 8, quarter: 'Q3', semester: 'S2', H1: 79.94, H2: 65.97, H3: 50.81, H4: 0, H5: 83.33, H6: 66.78, mediaFrota: 71.63 },
    { month: 'Set', monthNum: 9, quarter: 'Q3', semester: 'S2', H1: 74.11, H2: 65.26, H3: 37.50, H4: 0, H5: 78.67, H6: 50.37, mediaFrota: 65.49 },
    { month: 'Out', monthNum: 10, quarter: 'Q4', semester: 'S2', H1: 88.50, H2: 73.87, H3: 38.71, H4: 0, H5: 85.71, H6: 50.18, mediaFrota: 74.07 },
    { month: 'Nov', monthNum: 11, quarter: 'Q4', semester: 'S2', H1: 84.51, H2: 83.86, H3: 28.33, H4: 0, H5: 78.42, H6: 45.99, mediaFrota: 74.02 },
    { month: 'Dez', monthNum: 12, quarter: 'Q4', semester: 'S2', H1: 79.05, H2: 76.99, H3: 25.00, H4: 0, H5: 76.13, H6: 67.36, mediaFrota: 73.04 },
  ],
  FOQ: [
    { month: 'Jan', monthNum: 1, quarter: 'Q1', semester: 'S1', H1: 15.48, H2: 14.77, H3: 1.48, H4: 0, H5: 2.68, H6: 2.07, mediaFrota: 36.48 },
    { month: 'Fev', monthNum: 2, quarter: 'Q1', semester: 'S1', H1: 15.03, H2: 14.38, H3: 1.38, H4: 0, H5: 3.28, H6: 2.83, mediaFrota: 36.90 },
    { month: 'Mar', monthNum: 3, quarter: 'Q1', semester: 'S1', H1: 16.81, H2: 16.48, H3: 1.00, H4: 0, H5: 3.42, H6: 2.74, mediaFrota: 40.45 },
    { month: 'Abr', monthNum: 4, quarter: 'Q2', semester: 'S1', H1: 15.80, H2: 16.20, H3: 1.60, H4: 0, H5: 3.87, H6: 3.93, mediaFrota: 41.40 },
    { month: 'Mai', monthNum: 5, quarter: 'Q2', semester: 'S1', H1: 15.58, H2: 16.87, H3: 1.68, H4: 0, H5: 4.16, H6: 6.10, mediaFrota: 44.39 },
    { month: 'Jun', monthNum: 6, quarter: 'Q2', semester: 'S1', H1: 16.90, H2: 16.93, H3: 1.57, H4: 0, H5: 3.20, H6: 5.47, mediaFrota: 44.07 },
    { month: 'Jul', monthNum: 7, quarter: 'Q3', semester: 'S2', H1: 17.90, H2: 14.45, H3: 2.07, H4: 0, H5: 4.45, H6: 5.81, mediaFrota: 44.68 },
    { month: 'Ago', monthNum: 8, quarter: 'Q3', semester: 'S2', H1: 17.48, H2: 13.19, H3: 2.03, H4: 0, H5: 4.19, H6: 6.10, mediaFrota: 43.00 },
    { month: 'Set', monthNum: 9, quarter: 'Q3', semester: 'S2', H1: 16.03, H2: 12.90, H3: 1.50, H4: 0, H5: 3.93, H6: 4.53, mediaFrota: 38.90 },
    { month: 'Out', monthNum: 10, quarter: 'Q4', semester: 'S2', H1: 18.87, H2: 14.77, H3: 1.55, H4: 0, H5: 3.87, H6: 4.52, mediaFrota: 43.58 },
    { month: 'Nov', monthNum: 11, quarter: 'Q4', semester: 'S2', H1: 18.00, H2: 17.67, H3: 1.13, H4: 0, H5: 3.63, H6: 4.40, mediaFrota: 44.83 },
    { month: 'Dez', monthNum: 12, quarter: 'Q4', semester: 'S2', H1: 17.77, H2: 18.45, H3: 1.00, H4: 0, H5: 3.81, H6: 6.26, mediaFrota: 47.29 },
  ]
};

// Default baseline adjustments
export const DEFAULT_ADJUSTMENT: HelicopterAdjustment = {
  faMultiplier: 1,
  foMultiplier: 1,
  foqMultiplier: 1,
  isActive: true,
};

export const PRESET_SCENARIOS: Scenario[] = [
  {
    id: 'baseline',
    name: 'Cenário Real (2024)',
    description: 'Dados reais históricos de disponibilidade (FA), fator operacional (FO) e horas de voo (FOQ).',
    isBaseline: true,
    globalFaMultiplier: 1,
    globalFoMultiplier: 1,
    globalFoqMultiplier: 1,
    targets: { faTarget: 50, foTarget: 75, foqTargetTotal: 45 },
    adjustments: {
      H1: { ...DEFAULT_ADJUSTMENT },
      H2: { ...DEFAULT_ADJUSTMENT },
      H3: { ...DEFAULT_ADJUSTMENT },
      H4: { ...DEFAULT_ADJUSTMENT, isActive: false },
      H5: { ...DEFAULT_ADJUSTMENT },
      H6: { ...DEFAULT_ADJUSTMENT },
    },
  },
  {
    id: 'h4_activation',
    name: 'Ativação do Helicóptero H4',
    description: 'Simula o reingresso da aeronave H4 com disponibilidade (FA 45%) e horas médias equivalentes à frota.',
    globalFaMultiplier: 1,
    globalFoMultiplier: 1,
    globalFoqMultiplier: 1,
    targets: { faTarget: 50, foTarget: 75, foqTargetTotal: 50 },
    adjustments: {
      H1: { ...DEFAULT_ADJUSTMENT },
      H2: { ...DEFAULT_ADJUSTMENT },
      H3: { ...DEFAULT_ADJUSTMENT },
      H4: {
        faMultiplier: 1,
        foMultiplier: 1,
        foqMultiplier: 1,
        overrideFa: 45.0,
        overrideFo: 70.0,
        overrideFoq: 4.5,
        isActive: true,
      },
      H5: { ...DEFAULT_ADJUSTMENT },
      H6: { ...DEFAULT_ADJUSTMENT },
    },
  },
  {
    id: 'optimized_fleet',
    name: 'Cenário de Alta Eficiência (+15% FA / +10% Horas)',
    description: 'Elevação geral da disponibilidade e fator operacional da frota através de melhoria na manutenção.',
    globalFaMultiplier: 1.15,
    globalFoMultiplier: 1.10,
    globalFoqMultiplier: 1.15,
    targets: { faTarget: 55, foTarget: 80, foqTargetTotal: 50 },
    adjustments: {
      H1: { faMultiplier: 1.1, foMultiplier: 1.05, foqMultiplier: 1.1, isActive: true },
      H2: { faMultiplier: 1.1, foMultiplier: 1.05, foqMultiplier: 1.1, isActive: true },
      H3: { faMultiplier: 1.25, foMultiplier: 1.3, foqMultiplier: 1.5, isActive: true }, // Revamp H3
      H4: {
        faMultiplier: 1,
        foMultiplier: 1,
        foqMultiplier: 1,
        overrideFa: 48.0,
        overrideFo: 75.0,
        overrideFoq: 5.0,
        isActive: true,
      },
      H5: { faMultiplier: 1.15, foMultiplier: 1.1, foqMultiplier: 1.15, isActive: true },
      H6: { faMultiplier: 1.3, foMultiplier: 1.25, foqMultiplier: 1.3, isActive: true }, // Upgrade H6
    },
  },
  {
    id: 'maintenance_downtime',
    name: 'Parada Programada H1 e H2 (Check de Manutenção)',
    description: 'Simula redução temporária de -25% em H1 e H2 para grandes revisões estruturais.',
    globalFaMultiplier: 1,
    globalFoMultiplier: 1,
    globalFoqMultiplier: 1,
    targets: { faTarget: 50, foTarget: 75, foqTargetTotal: 40 },
    adjustments: {
      H1: { faMultiplier: 0.75, foMultiplier: 0.8, foqMultiplier: 0.75, isActive: true },
      H2: { faMultiplier: 0.75, foMultiplier: 0.8, foqMultiplier: 0.75, isActive: true },
      H3: { ...DEFAULT_ADJUSTMENT },
      H4: { ...DEFAULT_ADJUSTMENT, isActive: false },
      H5: { faMultiplier: 1.1, foMultiplier: 1.05, foqMultiplier: 1.1, isActive: true }, // Compensation
      H6: { faMultiplier: 1.1, foMultiplier: 1.05, foqMultiplier: 1.1, isActive: true },
    },
  },
];

// Calculation engine to transform raw dataset based on scenario adjustments
export function getTransformedDataset(scenario: Scenario): OperationalDataset {
  const transformRow = (row: any, metricKey: 'fa' | 'fo' | 'foq') => {
    const newRow = { ...row };
    const helicopters: HelicopterCode[] = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6'];

    let sumActiveValues = 0;
    let activeHelisCount = 0;

    helicopters.forEach((h) => {
      const adj = scenario.adjustments[h] || DEFAULT_ADJUSTMENT;
      if (!adj.isActive) {
        newRow[h] = 0;
        return;
      }

      let val = row[h];
      const globalMult =
        metricKey === 'fa'
          ? scenario.globalFaMultiplier
          : metricKey === 'fo'
          ? scenario.globalFoMultiplier
          : scenario.globalFoqMultiplier;

      const localMult =
        metricKey === 'fa'
          ? adj.faMultiplier
          : metricKey === 'fo'
          ? adj.foMultiplier
          : adj.foqMultiplier;

      const override =
        metricKey === 'fa'
          ? adj.overrideFa
          : metricKey === 'fo'
          ? adj.overrideFo
          : adj.overrideFoq;

      if (override !== undefined) {
        val = override;
      } else {
        val = val * localMult * globalMult;
      }

      // Max clamp for percentages
      if (metricKey !== 'foq') {
        val = Math.min(100, Math.max(0, val));
      } else {
        val = Math.max(0, val);
      }

      val = Number(val.toFixed(2));
      newRow[h] = val;

      if (val > 0 || (override !== undefined && override > 0)) {
        sumActiveValues += val;
        activeHelisCount++;
      }
    });

    if (metricKey === 'foq') {
      // FOQ mediaFrota represents total monthly flight hours across fleet
      newRow.mediaFrota = Number(sumActiveValues.toFixed(2));
    } else {
      // FA and FO mediaFrota represents average percentage across active fleet (or 6 helicopters)
      const fleetDivisor = activeHelisCount > 0 ? activeHelisCount : 6;
      newRow.mediaFrota = Number((sumActiveValues / fleetDivisor).toFixed(2));
    }

    return newRow;
  };

  return {
    FA: RAW_DATASET.FA.map((row) => transformRow(row, 'fa')),
    FO: RAW_DATASET.FO.map((row) => transformRow(row, 'fo')),
    FOQ: RAW_DATASET.FOQ.map((row) => transformRow(row, 'foq')),
  };
}

export function computeKPIs(
  dataset: OperationalDataset,
  selectedMonths: MonthCode[],
  selectedHelicopters: HelicopterCode[],
  targets = { faTarget: 50, foTarget: 75, foqTargetTotal: 45 }
) {
  const filteredFA = dataset.FA.filter((m) => selectedMonths.includes(m.month));
  const filteredFO = dataset.FO.filter((m) => selectedMonths.includes(m.month));
  const filteredFOQ = dataset.FOQ.filter((m) => selectedMonths.includes(m.month));

  let sampleCount = filteredFA.length;

  if (sampleCount === 0) {
    return {
      avgFA: 0,
      avgFO: 0,
      totalFOQ: 0,
      avgFOQPerActiveHeli: 0,
      activeHelicoptersCount: 0,
      efficiencyRatio: 0,
      deltaFA: 0,
      deltaFO: 0,
      deltaFOQ: 0,
    };
  }

  // Calculate averages across selected helicopters
  let totalFAValues = 0;
  let totalFOValues = 0;
  let totalFOQValues = 0;
  let totalHeliSamples = 0;

  selectedMonths.forEach((month) => {
    const faRow = dataset.FA.find((d) => d.month === month);
    const foRow = dataset.FO.find((d) => d.month === month);
    const foqRow = dataset.FOQ.find((d) => d.month === month);

    if (faRow && foRow && foqRow) {
      selectedHelicopters.forEach((h) => {
        totalFAValues += faRow[h] || 0;
        totalFOValues += foRow[h] || 0;
        totalFOQValues += foqRow[h] || 0;
        totalHeliSamples++;
      });
    }
  });

  const avgFA = totalHeliSamples > 0 ? Number((totalFAValues / totalHeliSamples).toFixed(2)) : 0;
  const avgFO = totalHeliSamples > 0 ? Number((totalFOValues / totalHeliSamples).toFixed(2)) : 0;
  const totalFOQ = Number(totalFOQValues.toFixed(2));

  // Count active helicopters (having FA > 0 in dataset)
  let activeHelisSet = new Set<HelicopterCode>();
  selectedHelicopters.forEach((h) => {
    const hasActivity = dataset.FA.some((m) => selectedMonths.includes(m.month) && m[h] > 0);
    if (hasActivity) activeHelisSet.add(h);
  });

  const activeCount = activeHelisSet.size;
  const avgFOQPerMonth = sampleCount > 0 ? totalFOQ / sampleCount : 0;
  const avgFOQPerActiveHeli = activeCount > 0 ? Number((avgFOQPerMonth / activeCount).toFixed(2)) : 0;
  const efficiencyRatio = avgFA > 0 ? Number((avgFO / avgFA).toFixed(2)) : 0;

  return {
    avgFA,
    avgFO,
    totalFOQ,
    avgFOQPerActiveHeli,
    activeHelicoptersCount: activeCount,
    efficiencyRatio,
    deltaFA: Number((avgFA - targets.faTarget).toFixed(2)),
    deltaFO: Number((avgFO - targets.foTarget).toFixed(2)),
    deltaFOQ: Number((avgFOQPerMonth - targets.foqTargetTotal).toFixed(2)),
  };
}
