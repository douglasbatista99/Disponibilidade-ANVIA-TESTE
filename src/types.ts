export type MonthCode = 'Jan' | 'Fev' | 'Mar' | 'Abr' | 'Mai' | 'Jun' | 'Jul' | 'Ago' | 'Set' | 'Out' | 'Nov' | 'Dez';

export type HelicopterCode = 'H1' | 'H2' | 'H3' | 'H4' | 'H5' | 'H6';

export type MetricType = 'FA' | 'FO' | 'FOQ';

export type QuarterCode = 'Q1' | 'Q2' | 'Q3' | 'Q4';
export type SemesterCode = 'S1' | 'S2';

export interface MonthlyHelicopterData {
  month: MonthCode;
  monthNum: number; // 1 to 12
  quarter: QuarterCode;
  semester: SemesterCode;
  H1: number;
  H2: number;
  H3: number;
  H4: number;
  H5: number;
  H6: number;
  mediaFrota: number; // For FA and FO it is average, for FOQ it is total flight hours
}

export interface OperationalDataset {
  FA: MonthlyHelicopterData[];
  FO: MonthlyHelicopterData[];
  FOQ: MonthlyHelicopterData[];
}

export interface HelicopterAdjustment {
  faMultiplier: number; // e.g. 1.1 for +10%
  foMultiplier: number;
  foqMultiplier: number;
  overrideFa?: number; // fixed value override
  overrideFo?: number;
  overrideFoq?: number;
  isActive: boolean;
}

export interface Scenario {
  id: string;
  name: string;
  description: string;
  isBaseline?: boolean;
  adjustments: Record<HelicopterCode, HelicopterAdjustment>;
  globalFaMultiplier: number;
  globalFoMultiplier: number;
  globalFoqMultiplier: number;
  targets: {
    faTarget: number; // default e.g. 50%
    foTarget: number; // default e.g. 75%
    foqTargetTotal: number; // total target flight hours e.g. 45h/mo
  };
}

export interface FilterState {
  selectedMonths: MonthCode[];
  selectedHelicopters: HelicopterCode[];
  activeOnly: boolean;
  activeTab: 'overview' | 'scenarios' | 'matrix' | 'report';
  activeMetric: MetricType | 'ALL';
  activeScenarioId: string;
  compareScenarioId?: string;
  quarterFilter?: QuarterCode | 'ALL';
  semesterFilter?: SemesterCode | 'ALL';
}

export interface KPIResult {
  avgFA: number;
  avgFO: number;
  totalFOQ: number;
  avgFOQPerActiveHeli: number;
  activeHelicoptersCount: number;
  efficiencyRatio: number; // FO / FA
  deltaFA: number; // vs target
  deltaFO: number; // vs target
  deltaFOQ: number; // vs target
}
