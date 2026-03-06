
export const INSPECTION_MODULES = [
  "Perímetro",
  "Iluminación",
  "Control de Acceso",
  "Vigilancia",
  "Detección de Intrusos",
  "Ambiental",
  "Procedimientos Operativos"
] as const;

export type InspectionModule = typeof INSPECTION_MODULES[number];

export const STATUS_LEVELS = ["OK", "Deficiente", "Crítico"] as const;
export type StatusLevel = typeof STATUS_LEVELS[number];

export const RISK_LEVELS = ["Bajo", "Medio Bajo", "Medio Alto", "Alto"] as const;
export type RiskLevel = typeof RISK_LEVELS[number];
