
export const INSPECTION_MODULES = [
  "Perimeter",
  "Illumination",
  "Access Control",
  "Surveillance",
  "Intrusion Detection",
  "Environmental",
  "Operational Procedures"
] as const;

export type InspectionModule = typeof INSPECTION_MODULES[number];

export const STATUS_LEVELS = ["OK", "Deficient", "Critical"] as const;
export type StatusLevel = typeof STATUS_LEVELS[number];

export const RISK_LEVELS = ["Bajo", "Medio Bajo", "Medio Alto", "Alto"] as const;
export type RiskLevel = typeof RISK_LEVELS[number];
